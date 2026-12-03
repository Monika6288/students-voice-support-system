from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from complaints.models import Complaint
from complaints.forms import ComplaintSearchForm


@login_required
def track_complaint(request):
    complaint = None
    error = None
    if request.method == 'POST':
        form = ComplaintSearchForm(request.POST)
        if form.is_valid():
            tid = form.cleaned_data['ticket_id'].upper()
            try:
                complaint = Complaint.objects.get(ticket_id=tid)
            except Complaint.DoesNotExist:
                error = f'No complaint found with Ticket ID "{tid}". Please check and try again.'
    else:
        form = ComplaintSearchForm()
    return render(request, 'track/track.html', {'form': form, 'complaint': complaint, 'error': error})
