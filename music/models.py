# music/models.py
from django.db import models

class Song(models.Model):
    title = models.CharField(max_length=200)
    artist = models.CharField(max_length=200)
    # FileField for the audio file
    audio_file = models.FileField(upload_to='songs/')
    # ImageField for album art (optional, but good for display)
    album_art = models.ImageField(upload_to='album_art/', null=True, blank=True)

    def __str__(self):
        return f"{self.title} by {self.artist}"