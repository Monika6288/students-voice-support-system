from django.shortcuts import render, redirect
from django.contrib.auth import login, logout
from django.contrib.auth.forms import AuthenticationForm
from django.contrib.auth.models import User
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.core.mail import send_mail
from django.conf import settings
from django import forms
from django.db.models import Count
from django.contrib.admin.models import LogEntry, ADDITION
from django.contrib.contenttypes.models import ContentType
import uuid


class RegisterForm(forms.Form):
    first_name = forms.CharField(max_length=30, widget=forms.TextInput(attrs={'class':'form-input','placeholder':'First Name'}))
    last_name  = forms.CharField(max_length=30, widget=forms.TextInput(attrs={'class':'form-input','placeholder':'Last Name'}))
    student_id = forms.CharField(max_length=20, widget=forms.TextInput(attrs={'class':'form-input','placeholder':'Student ID / Roll No.'}))
    email      = forms.EmailField(widget=forms.EmailInput(attrs={'class':'form-input','placeholder':'College Email'}))
    username   = forms.CharField(max_length=150, widget=forms.TextInput(attrs={'class':'form-input','placeholder':'Username'}))
    password   = forms.CharField(widget=forms.PasswordInput(attrs={'class':'form-input','placeholder':'Password (min 8 chars)'}))
    password2  = forms.CharField(label='Confirm Password', widget=forms.PasswordInput(attrs={'class':'form-input','placeholder':'Confirm Password'}))

    def clean_username(self):
        u = self.cleaned_data.get('username','').strip()
        if User.objects.filter(username=u).exists():
            raise forms.ValidationError('This username is already taken.')
        return u

    def clean_email(self):
        e = self.cleaned_data.get('email','').strip().lower()
        if User.objects.filter(email=e).exists():
            raise forms.ValidationError('An account with this email already exists.')
        return e

    def clean_password(self):
        p = self.cleaned_data.get('password','')
        if len(p) < 8:
            raise forms.ValidationError('Password must be at least 8 characters.')
        return p

    def clean(self):
        cleaned = super().clean()
        if cleaned.get('password') and cleaned.get('password2') and cleaned['password'] != cleaned['password2']:
            self.add_error('password2','Passwords do not match.')
        return cleaned


def send_welcome_email(user):
    if not user.email:
        return
    try:
        send_mail(
            subject='Welcome to StudentVoice!',
            message=f"Hi {user.first_name or user.username},\n\nYour StudentVoice account is ready.\nUsername: {user.username}\n\n— The StudentVoice Team",
            from_email=getattr(settings,'DEFAULT_FROM_EMAIL','noreply@studentvoice.com'),
            recipient_list=[user.email],
            fail_silently=True,
        )
    except Exception:
        pass


@login_required
def home(request):
    from complaints.models import Complaint
    from ideas.models import Suggestion
    stats = {
        'total':       Complaint.objects.count(),
        'resolved':    Complaint.objects.filter(status='resolved').count(),
        'in_progress': Complaint.objects.filter(status='in_progress').count(),
        'pending':     Complaint.objects.filter(status='pending').count(),
    }
    top_suggestions = Suggestion.objects.annotate(vote_count=Count('upvotes')).order_by('-vote_count')[:4]
    return render(request, 'core/home.html', {'stats': stats, 'top_suggestions': top_suggestions})


@login_required
def dashboard(request):
    from complaints.models import Complaint
    from feedback.models import Feedback
    user = request.user
    if user.is_staff or user.is_superuser:
        complaints = Complaint.objects.all().order_by('-created_at')
        feedbacks  = Feedback.objects.all().order_by('-created_at')[:10]
        stats = {
            'total':       complaints.count(),
            'pending':     complaints.filter(status='pending').count(),
            'reviewing':   complaints.filter(status='reviewing').count(),
            'in_progress': complaints.filter(status='in_progress').count(),
            'resolved':    complaints.filter(status='resolved').count(),
        }
        return render(request, 'core/dashboard_admin.html', {
            'complaints':    complaints[:20],
            'feedbacks':     feedbacks,
            'stats':         stats,
            'category_data': list(complaints.values('category').annotate(count=Count('id'))),
        })
    else:
        return render(request, 'core/dashboard_student.html', {
            'complaints': Complaint.objects.filter(student=user).order_by('-created_at'),
            'feedbacks':  Feedback.objects.filter(student=user).order_by('-created_at'),
        })


def register_view(request):
    if request.user.is_authenticated:
        return redirect('dashboard')
    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            try:
                user = User.objects.create_user(
                    username=form.cleaned_data['username'].strip(),
                    email=form.cleaned_data['email'].strip().lower(),
                    password=form.cleaned_data['password'],
                    first_name=form.cleaned_data['first_name'].strip(),
                    last_name=form.cleaned_data['last_name'].strip(),
                )
                user.save()
                LogEntry.objects.log_action(
                    user_id=user.pk,
                    content_type_id=ContentType.objects.get_for_model(User).pk,
                    object_id=user.pk, object_repr=str(user), action_flag=ADDITION,
                    change_message=f"New student registered — {user.username}",
                )
                send_welcome_email(user)
                messages.success(request, f'Welcome, {user.first_name or user.username}! Account created.')
                return redirect('login')
            except Exception as e:
                messages.error(request, f'Registration failed: {e}')
        else:
            messages.error(request, 'Please fix the errors highlighted below.')
    else:
        form = RegisterForm()
    return render(request, 'core/register.html', {'form': form})


def login_view(request):
    if request.user.is_authenticated:
        return redirect('dashboard')
    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            login(request, form.get_user())
            return redirect(request.GET.get('next','dashboard'))
        messages.error(request, 'Invalid username or password.')
    else:
        form = AuthenticationForm()
    form.fields['username'].widget.attrs.update({'class':'form-input','placeholder':'Username'})
    form.fields['password'].widget.attrs.update({'class':'form-input','placeholder':'Password'})
    return render(request, 'core/login.html', {'form': form})


def logout_view(request):
    logout(request)
    messages.success(request, 'You have been logged out successfully.')
    return redirect('login')


# ── In-memory token store (use DB model in production) ──
_reset_tokens = {}

def forgot_password_view(request):
    if request.method == 'POST':
        username = request.POST.get('username', '').strip()
        try:
            user = User.objects.get(username=username)
            token = str(uuid.uuid4())
            _reset_tokens[token] = user.username
            reset_url = request.build_absolute_uri(f'/accounts/reset-password/{token}/')
            try:
                send_mail(
                    subject='StudentVoice — Password Reset',
                    message=f'Hi {user.first_name or user.username},\n\nClick the link to reset your password:\n{reset_url}\n\nThis link is valid for this session only.\n\n— The StudentVoice Team',
                    from_email=getattr(settings, 'DEFAULT_FROM_EMAIL', 'noreply@studentvoice.com'),
                    recipient_list=[user.email],
                    fail_silently=True,
                )
            except Exception:
                pass
            return render(request, 'core/forgot_password.html', {
                'sent': True,
                'reset_url': reset_url,
                'has_email': bool(user.email),
            })
        except User.DoesNotExist:
            messages.error(request, 'No account found with that username.')
    return render(request, 'core/forgot_password.html', {'sent': False})


def reset_password_view(request, token):
    username = _reset_tokens.get(token)
    if not username:
        messages.error(request, 'This reset link is invalid or has already been used.')
        return redirect('forgot_password')
    if request.method == 'POST':
        new_password     = request.POST.get('new_password', '')
        confirm_password = request.POST.get('confirm_password', '')
        if len(new_password) < 8:
            messages.error(request, 'Password must be at least 8 characters.')
        elif new_password != confirm_password:
            messages.error(request, 'Passwords do not match.')
        else:
            try:
                user = User.objects.get(username=username)
                user.set_password(new_password)
                user.save()
                del _reset_tokens[token]
                messages.success(request, 'Password reset successfully. Please log in.')
                return redirect('login')
            except User.DoesNotExist:
                messages.error(request, 'User not found.')
    return render(request, 'core/reset_password.html', {'token': token})
