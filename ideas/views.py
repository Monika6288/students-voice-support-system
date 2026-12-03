from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.http import JsonResponse
from django.db.models import Count
from django import forms
from .models import Suggestion


class SuggestionForm(forms.ModelForm):
    class Meta:
        model  = Suggestion
        fields = ['title','description','category','is_anonymous','is_public']
        widgets = {
            'title':        forms.TextInput(attrs={'class':'form-input','placeholder':'Your suggestion title...'}),
            'description':  forms.Textarea(attrs={'class':'form-input','rows':5,'placeholder':'Describe your suggestion in detail...'}),
            'category':     forms.TextInput(attrs={'class':'form-input','placeholder':'e.g. Library, Sports, Canteen...'}),
            'is_anonymous': forms.CheckboxInput(attrs={'class':'form-checkbox'}),
            'is_public':    forms.CheckboxInput(attrs={'class':'form-checkbox'}),
        }


@login_required
def suggestion_board(request):
    suggestions = Suggestion.objects.filter(is_public=True).annotate(
        vote_count=Count('upvotes')
    ).order_by('-vote_count', '-created_at')
    return render(request, 'ideas/suggestion_board.html', {'suggestions': suggestions})


@login_required
def submit_suggestion(request):
    if request.method == 'POST':
        form = SuggestionForm(request.POST)
        if form.is_valid():
            suggestion = form.save(commit=False)
            suggestion.student = request.user
            suggestion.save()
            messages.success(request, '✅ Suggestion submitted! The community can now vote on it.')
            return redirect('suggestion_board')
    else:
        form = SuggestionForm()
    return render(request, 'ideas/submit_suggestion.html', {'form': form})


@login_required
def upvote_suggestion(request, pk):
    suggestion = get_object_or_404(Suggestion, pk=pk)
    if request.user in suggestion.upvotes.all():
        suggestion.upvotes.remove(request.user)
        upvoted = False
    else:
        suggestion.upvotes.add(request.user)
        upvoted = True
    if request.headers.get('x-requested-with') == 'XMLHttpRequest':
        return JsonResponse({'upvoted': upvoted, 'count': suggestion.upvote_count})
    return redirect('suggestion_board')
