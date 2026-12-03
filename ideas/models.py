from django.db import models
from django.contrib.auth.models import User


class Suggestion(models.Model):
    student     = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='suggestions')
    is_anonymous = models.BooleanField(default=False)
    title       = models.CharField(max_length=200)
    description = models.TextField()
    category    = models.CharField(max_length=100, blank=True)
    upvotes     = models.ManyToManyField(User, related_name='upvoted_suggestions', blank=True)
    is_public   = models.BooleanField(default=True)
    is_implemented = models.BooleanField(default=False)
    admin_response = models.TextField(blank=True)
    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.title

    @property
    def upvote_count(self):
        return self.upvotes.count()
