from django.urls import path
from . import views

urlpatterns = [
    path('submit/', views.submit_complaint, name='submit_complaint'),
    path('all/', views.all_complaints, name='all_complaints'),
    path('my/', views.my_complaints, name='my_complaints'),
    path('<str:ticket_id>/', views.complaint_detail, name='complaint_detail'),
    path('<int:pk>/upvote/', views.upvote_complaint, name='upvote_complaint'),
    path('<int:pk>/update-status/', views.update_complaint_status, name='update_complaint_status'),
]