# music/views.py
from django.shortcuts import render, redirect
from django.conf import settings  # <-- IMPORT SETTINGS HERE
from .models import Song
from .forms import SongForm

def music_player(request):
    """Displays the music player and playlist."""
    songs = Song.objects.all()
    
    # PASS MEDIA_URL in the context
    context = {
        'songs': songs,
        'MEDIA_URL': settings.MEDIA_URL,  # <-- SOLUTION LINE
    }
    
    return render(request, 'music/player.html', context)

def add_song(request):
    """Handles song upload via a form."""
    if request.method == 'POST':
        # request.FILES is required for file uploads
        form = SongForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect('music_player') # Redirect back to the player page
    else:
        form = SongForm()

    return render(request, 'music/add_song.html', {'form': form})