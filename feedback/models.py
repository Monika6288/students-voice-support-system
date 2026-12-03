from django.db import models
from django.contrib.auth.models import User

RATING_CHOICES = [(i, str(i)) for i in range(1, 6)]

FEEDBACK_TYPE_CHOICES = [
    ('general',    '\U0001f4ac General Feedback'),
    ('academic',   '\U0001f4da Academic Quality'),
    ('facilities', '\U0001f3e2 Campus Facilities'),
    ('events',     '\U0001f389 Events & Activities'),
    ('staff',      '\U0001f465 Staff & Faculty'),
    ('digital',    '\U0001f4bb Digital Services'),
]

STATUS_CHOICES = [
    ('new',          'New'),
    ('acknowledged', 'Acknowledged'),
    ('actioned',     'Actioned'),
]


class Feedback(models.Model):
    student      = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='feedbacks')
    is_anonymous = models.BooleanField(default=False)
    feedback_type = models.CharField(max_length=50, choices=FEEDBACK_TYPE_CHOICES, default='general')
    subject      = models.CharField(max_length=200)
    message      = models.TextField()
    rating       = models.IntegerField(choices=RATING_CHOICES, null=True, blank=True)
    status       = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    admin_note   = models.TextField(blank=True)
    created_at   = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"Feedback: {self.subject} ({self.feedback_type})"

    @property
    def stars(self):
        return '\u2605' * (self.rating or 0) + '\u2606' * (5 - (self.rating or 0))
