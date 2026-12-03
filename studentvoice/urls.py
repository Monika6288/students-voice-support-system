from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.views.generic import RedirectView

urlpatterns = [
    path('admin/', admin.site.urls),

    # Redirect bare root to login
    path('', RedirectView.as_view(url='/accounts/login/'), name='root'),

    # Core: home, dashboard, login, register, logout
    path('', include('core.urls')),

    # Complaints: submit, detail, my list, upvote, update-status
    path('complaints/', include('complaints.urls')),

    # Track: enter ticket ID and view status
    path('track/', include('track.urls')),

    # Feedback: submit feedback form
    path('feedback/', include('feedback.urls')),

    # Ideas Board: suggestion board, submit, upvote
    path('ideas/', include('ideas.urls')),

] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
