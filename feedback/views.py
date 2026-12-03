from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django import forms
from .models import Feedback


class FeedbackForm(forms.ModelForm):
    class Meta:
        model  = Feedback
        fields = ['feedback_type','subject','message','rating','is_anonymous']
        widgets = {
            'feedback_type': forms.Select(attrs={'class':'form-input'}),
            'subject':       forms.TextInput(attrs={'class':'form-input','placeholder':'Subject...'}),
            'message':       forms.Textarea(attrs={'class':'form-input','rows':5,'placeholder':'Share your feedback...'}),
            'rating':        forms.Select(attrs={'class':'form-input'}),
            'is_anonymous':  forms.CheckboxInput(attrs={'class':'form-checkbox'}),
        }


@login_required
def submit_feedback(request):
    if request.method == 'POST':
        form = FeedbackForm(request.POST)
        if form.is_valid():
            fb = form.save(commit=False)
            fb.student = request.user
            fb.save()
            messages.success(request, '\u2705 Thank you for your feedback!')
            return redirect('feedback_success')
    else:
        form = FeedbackForm()
    return render(request, 'feedback/submit_feedback.html', {'form': form})


@login_required
def feedback_success(request):
    return render(request, 'feedback/success.html')
