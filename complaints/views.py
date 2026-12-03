from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.http import JsonResponse
from django.utils import timezone
from django.contrib.admin.models import LogEntry, ADDITION
from django.contrib.contenttypes.models import ContentType
from django.db.models import Q
from .models import Complaint, ComplaintComment
from .forms import ComplaintForm, ComplaintSearchForm, CommentForm


@login_required
def all_complaints(request):
    """Public board — all non-anonymous complaints visible to every logged-in student."""
    qs = Complaint.objects.filter(is_anonymous=False).order_by('-created_at')

    # Optional filters
    category = request.GET.get('category', '')
    status   = request.GET.get('status', '')
    search   = request.GET.get('q', '').strip()

    if category:
        qs = qs.filter(category=category)
    if status:
        qs = qs.filter(status=status)
    if search:
        qs = qs.filter(Q(title__icontains=search) | Q(description__icontains=search))

    from .models import CATEGORY_CHOICES, STATUS_CHOICES
    return render(request, 'complaints/all_complaints.html', {
        'complaints':      qs,
        'category_choices': CATEGORY_CHOICES,
        'status_choices':   STATUS_CHOICES,
        'selected_category': category,
        'selected_status':   status,
        'search_query':      search,
    })


@login_required
def submit_complaint(request):
    if request.method == 'POST':
        form = ComplaintForm(request.POST, request.FILES)
        if form.is_valid():
            title    = form.cleaned_data['title'].strip()
            category = form.cleaned_data['category']

            # ── Duplicate check ──────────────────────────────────────────
            # Block if the same student already has an open (non-resolved/closed)
            # complaint with the same title AND category.
            duplicate = Complaint.objects.filter(
                student=request.user,
                title__iexact=title,
                category=category,
            ).exclude(status__in=['resolved', 'closed']).first()

            if duplicate:
                messages.error(
                    request,
                    f'⚠️ You already raised this complaint '
                    f'(Ticket: <strong>{duplicate.ticket_id}</strong>). '
                    f'Please track or update your existing complaint instead of submitting a duplicate.'
                )
                return render(request, 'complaints/submit.html', {'form': form})
            # ────────────────────────────────────────────────────────────

            complaint = form.save(commit=False)
            complaint.student = request.user
            complaint.save()
            LogEntry.objects.log_action(
                user_id=request.user.pk,
                content_type_id=ContentType.objects.get_for_model(Complaint).pk,
                object_id=complaint.pk, object_repr=str(complaint), action_flag=ADDITION,
                change_message=f"Complaint raised — Ticket: {complaint.ticket_id}, Category: {complaint.get_category_display()}, Priority: {complaint.priority.upper()}",
            )
            messages.success(request, f'\u2705 Complaint submitted! Your Ticket ID is <strong>{complaint.ticket_id}</strong>. Save it to track your complaint.')
            return redirect('complaint_detail', ticket_id=complaint.ticket_id)
    else:
        form = ComplaintForm()
    return render(request, 'complaints/submit.html', {'form': form})


@login_required
def complaint_detail(request, ticket_id):
    complaint    = get_object_or_404(Complaint, ticket_id=ticket_id)
    comment_form = CommentForm()
    if request.method == 'POST' and request.user.is_authenticated:
        comment_form = CommentForm(request.POST)
        if comment_form.is_valid():
            comment = comment_form.save(commit=False)
            comment.complaint    = complaint
            comment.author       = request.user
            comment.is_admin_reply = request.user.is_staff
            comment.save()
            messages.success(request, 'Comment added.')
            return redirect('complaint_detail', ticket_id=ticket_id)
    return render(request, 'complaints/detail.html', {'complaint': complaint, 'comment_form': comment_form})


@login_required
def my_complaints(request):
    complaints = Complaint.objects.filter(student=request.user).order_by('-created_at')
    return render(request, 'complaints/my_list.html', {'complaints': complaints})


@login_required
def upvote_complaint(request, pk):
    complaint = get_object_or_404(Complaint, pk=pk)
    if request.user in complaint.upvotes.all():
        complaint.upvotes.remove(request.user)
        upvoted = False
    else:
        complaint.upvotes.add(request.user)
        upvoted = True
    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return JsonResponse({'upvoted': upvoted, 'count': complaint.upvote_count})
    return redirect('complaint_detail', ticket_id=complaint.ticket_id)


@login_required
def update_complaint_status(request, pk):
    if not request.user.is_staff:
        messages.error(request, 'Unauthorized.')
        return redirect('dashboard')
    complaint = get_object_or_404(Complaint, pk=pk)
    if request.method == 'POST':
        complaint.status         = request.POST.get('status')
        complaint.admin_response = request.POST.get('admin_response','')
        if complaint.status == 'resolved':
            complaint.resolved_at = timezone.now()
        complaint.save()
        messages.success(request, f'Complaint {complaint.ticket_id} updated.')
    return redirect('dashboard')