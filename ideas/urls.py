from django.urls import path
from . import views

urlpatterns = [
    path('', views.suggestion_board, name='suggestion_board'),
    path('submit/', views.submit_suggestion, name='submit_suggestion'),
    path('<int:pk>/upvote/', views.upvote_suggestion, name='upvote_suggestion'),
]
