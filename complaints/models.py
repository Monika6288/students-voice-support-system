from django.db import models
from django.contrib.auth.models import User
import uuid


CATEGORY_CHOICES = [
    ('academic', '📚 Academic'),
    ('hostel', '🏠 Hostel / Accommodation'),
    ('infrastructure', '🏗️ Infrastructure'),
    ('administrative', '📋 Administrative'),
    ('faculty', '👨‍🏫 Faculty / Teaching'),
    ('sports', '⚽ Sports & Recreation'),
    ('library', '📖 Library'),
    ('canteen', '🍽️ Canteen / Food'),
    ('transport', '🚌 Transport'),
    ('other', '💬 Other'),
]

PRIORITY_CHOICES = [
    ('low', 'Low'),
    ('medium', 'Medium'),
    ('high', 'High'),
    ('urgent', 'Urgent'),
]

STATUS_CHOICES = [
    ('pending', 'Pending'),
    ('reviewing', 'Under Review'),
    ('in_progress', 'In Progress'),
    ('resolved', 'Resolved'),
    ('closed', 'Closed'),
]


class Complaint(models.Model):
    ticket_id = models.CharField(max_length=12, unique=True, editable=False)
    student = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='complaints')
    is_anonymous = models.BooleanField(default=False)

    title = models.CharField(max_length=200)
    description = models.TextField()
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='medium')
    status = models.CharField(max_length=30, choices=STATUS_CHOICES, default='pending')

    attachment = models.FileField(upload_to='complaint_attachments/', blank=True, null=True)
    location = models.CharField(max_length=200, blank=True)

    upvotes = models.ManyToManyField(User, related_name='upvoted_complaints', blank=True)

    admin_response = models.TextField(blank=True)
    assigned_to = models.ForeignKey(
        User, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='assigned_complaints', limit_choices_to={'is_staff': True}
    )

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    resolved_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        ordering = ['-created_at']

    def save(self, *args, **kwargs):
        if not self.ticket_id:
            self.ticket_id = 'SV-' + str(uuid.uuid4()).upper()[:8]
        super().save(*args, **kwargs)

    def __str__(self):
        return f"[{self.ticket_id}] {self.title}"

    @property
    def upvote_count(self):
        return self.upvotes.count()

    @property
    def status_color(self):
        colors = {
            'pending': 'gray',
            'reviewing': 'amber',
            'in_progress': 'blue',
            'resolved': 'green',
            'closed': 'slate',
        }
        return colors.get(self.status, 'gray')


class ComplaintComment(models.Model):
    complaint = models.ForeignKey(Complaint, on_delete=models.CASCADE, related_name='comments')
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    message = models.TextField()
    is_admin_reply = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['created_at']

    def __str__(self):
        return f"Comment by {self.author} on {self.complaint.ticket_id}"
