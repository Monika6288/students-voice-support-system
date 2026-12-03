from django.contrib import admin
from .models import Feedback

@admin.register(Feedback)
class FeedbackAdmin(admin.ModelAdmin):
    list_display = ['subject','feedback_type','rating','status','created_at']
    list_filter  = ['feedback_type','status','rating']
