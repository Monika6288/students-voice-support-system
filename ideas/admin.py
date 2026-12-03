from django.contrib import admin
from .models import Suggestion

@admin.register(Suggestion)
class SuggestionAdmin(admin.ModelAdmin):
    list_display = ['title','category','is_public','is_implemented','created_at']
    list_filter  = ['is_public','is_implemented']
