// music/static/js/player.js

document.addEventListener('DOMContentLoaded', (event) => {
    // --- 1. Get DOM Elements ---
    const audioPlayer = document.getElementById('audio-player');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress-bar');
    const currentTimeDisplay = document.getElementById('current-time');
    const durationDisplay = document.getElementById('duration');
    const currentTitle = document.getElementById('current-title');
    const currentArtist = document.getElementById('current-artist');
    const currentAlbumArt = document.getElementById('current-album-art');
    const playlistItems = document.querySelectorAll('.playlist-item');

    // --- 2. Initialize Variables & Playlist Data ---
    let currentTrackIndex = 0;
    let isPlaying = false;
    
    // Extract song data from the list items' data attributes
    const playlist = Array.from(playlistItems).map(item => ({
        title: item.dataset.title,
        artist: item.dataset.artist,
        url: item.dataset.url,
        image: item.dataset.image,
    }));

    if (playlist.length === 0) {
        currentTitle.textContent = "No Songs Available";
        currentArtist.textContent = "Please upload music via the button above.";
        // Disable controls if no songs exist
        playPauseBtn.disabled = true;
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        return; 
    }

    // --- 3. Helper Functions ---
    const formatTime = (time) => {
        const minutes = Math.floor(time / 60);
        const seconds = Math.floor(time % 60).toString().padStart(2, '0');
        return `${minutes}:${seconds}`;
    };

    const updatePlayPauseButton = () => {
        if (isPlaying) {
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }

    const loadTrack = (index) => {
        // Wrap around the playlist
        if (index < 0) {
            index = playlist.length - 1;
        } else if (index >= playlist.length) {
            index = 0;
        }
        
        currentTrackIndex = index;
        const track = playlist[currentTrackIndex];

        // Update Player Info
        audioPlayer.src = track.url;
        currentTitle.textContent = track.title;
        currentArtist.textContent = track.artist;
        currentAlbumArt.src = track.image;
        
        // Reset time and progress bar
        currentTimeDisplay.textContent = '0:00';
        durationDisplay.textContent = '0:00';
        progressBar.value = 0;

        // Update playlist active state
        playlistItems.forEach(item => item.classList.remove('active'));
        playlistItems[currentTrackIndex].classList.add('active');
    };

    const playTrack = () => {
        if (audioPlayer.paused && audioPlayer.readyState >= 2) {
            audioPlayer.play().then(() => {
                isPlaying = true;
                updatePlayPauseButton();
            }).catch(error => {
                // Autoplay was prevented. User needs to initiate first play.
                console.error("Playback failed. User interaction required.", error);
                isPlaying = false;
                updatePlayPauseButton();
            });
        } else {
            audioPlayer.pause();
            isPlaying = false;
            updatePlayPauseButton();
        }
    };
    
    // --- 4. Event Listeners ---

    // Initial load of the first track
    loadTrack(0);

    // Play/Pause button toggle
    playPauseBtn.addEventListener('click', playTrack);

    // Next button
    nextBtn.addEventListener('click', () => {
        loadTrack(currentTrackIndex + 1);
        // Automatically play the next song if one was playing or just start playing
        if(isPlaying || audioPlayer.paused) { 
            audioPlayer.play();
            isPlaying = true;
            updatePlayPauseButton();
        }
    });

    // Previous button
    prevBtn.addEventListener('click', () => {
        loadTrack(currentTrackIndex - 1);
        if(isPlaying || audioPlayer.paused) { 
            audioPlayer.play();
            isPlaying = true;
            updatePlayPauseButton();
        }
    });

    // Playlist item click
    playlistItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Only load if it's a different track
            if (index !== currentTrackIndex) {
                loadTrack(index);
                // Start playing the new track immediately
                audioPlayer.play();
                isPlaying = true;
                updatePlayPauseButton();
            } else {
                // If it's the same track, just toggle play/pause
                playTrack();
            }
        });
    });

    // Time and Progress Updates
    audioPlayer.addEventListener('loadedmetadata', () => {
        // Only set duration once the file is ready
        durationDisplay.textContent = formatTime(audioPlayer.duration);
        progressBar.max = audioPlayer.duration;
    });

    audioPlayer.addEventListener('timeupdate', () => {
        // Update current time display and progress bar position
        currentTimeDisplay.textContent = formatTime(audioPlayer.currentTime);
        progressBar.value = audioPlayer.currentTime;
    });

    // Seek functionality (user interacts with the progress bar)
    progressBar.addEventListener('input', () => {
        audioPlayer.currentTime = progressBar.value;
    });

    // Auto-play next track when the current one ends
    audioPlayer.addEventListener('ended', () => {
        loadTrack(currentTrackIndex + 1);
        // Wait for the new song to load metadata, then play
        audioPlayer.addEventListener('loadedmetadata', function playNewTrack() {
            audioPlayer.play();
            isPlaying = true;
            updatePlayPauseButton();
            audioPlayer.removeEventListener('loadedmetadata', playNewTrack);
        });
    });
});