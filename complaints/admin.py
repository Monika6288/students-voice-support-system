from django.contrib import admin
from .models import Complaint, ComplaintComment


@admin.register(Complaint)
class ComplaintAdmin(admin.ModelAdmin):
    list_display   = ['ticket_id','title','student_name','category','priority','status','created_at']
    list_filter    = ['status','category','priority','created_at']
    search_fields  = ['ticket_id','title','description','student__username','student__first_name','student__last_name']
    readonly_fields = ['ticket_id','created_at','updated_at']
    date_hierarchy = 'created_at'

    @admin.display(description='Raised By')
    def student_name(self, obj):
        if obj.is_anonymous:
            return '\U0001f512 Anonymous'
        if obj.student:
            full = obj.student.get_full_name()
            return f"{full} (@{obj.student.username})" if full else f"@{obj.student.username}"
        return '\u2014'


@admin.register(ComplaintComment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ['complaint','author','is_admin_reply','created_at']
