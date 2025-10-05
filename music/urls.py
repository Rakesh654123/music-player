# music/urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('', views.music_player, name='music_player'),
    path('add/', views.add_song, name='add_song'),
]