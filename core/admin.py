from django.contrib import admin
from django.contrib.admin.models import LogEntry

@admin.register(LogEntry)
class LogEntryAdmin(admin.ModelAdmin):
    list_display  = ['action_time','user','content_type','object_repr','get_action','change_message']
    list_filter   = ['action_flag','content_type','action_time']
    search_fields = ['user__username','object_repr','change_message']
    date_hierarchy = 'action_time'
    readonly_fields = [f.name for f in LogEntry._meta.get_fields() if hasattr(f,'name')]

    @admin.display(description='Action')
    def get_action(self, obj):
        return {1:'➕ Added',2:'✏️ Changed',3:'🗑️ Deleted'}.get(obj.action_flag, obj.action_flag)

    def has_add_permission(self, request): return False
    def has_change_permission(self, request, obj=None): return False
    def has_delete_permission(self, request, obj=None): return False
