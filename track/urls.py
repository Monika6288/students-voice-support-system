from django.urls import path
from . import views

urlpatterns = [
    path('', views.track_complaint, name='track_complaint'),
]
