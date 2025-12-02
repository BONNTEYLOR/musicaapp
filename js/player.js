// ==================== Player Module ====================

class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audioPlayer');
        this.currentSong = null;
        this.queue = [];
        this.currentIndex = -1;
        this.isPlaying = false;
        this.repeatMode = 'none'; // none, one, all
        this.volume = 0.7;
        this.isMuted = false;
        
        this.initEventListeners();
        this.loadPlayerState();
    }

    initEventListeners() {
        // Controles de reproducción
        document.getElementById('playBtn').addEventListener('click', () => this.togglePlay());
        document.getElementById('prevBtn').addEventListener('click', () => this.previous());
        document.getElementById('nextBtn').addEventListener('click', () => this.next());
        document.getElementById('repeatBtn').addEventListener('click', () => this.toggleRepeat());
        
        // Barra de progreso
        document.getElementById('progressBar').addEventListener('input', (e) => {
            const percent = e.target.value;
            if (this.audio.duration) {
                this.audio.currentTime = (percent / 100) * this.audio.duration;
            }
        });

        // Volumen
        document.getElementById('volumeSlider').addEventListener('input', (e) => {
            this.setVolume(e.target.value / 100);
        });

        document.getElementById('volumeBtn').addEventListener('click', () => this.toggleMute());

        // Eventos del audio
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('loadedmetadata', () => this.updateDuration());
        this.audio.addEventListener('ended', () => this.onAudioEnd());
        this.audio.addEventListener('error', () => this.onAudioError());

        // Botones de acción
        document.getElementById('downloadBtn').addEventListener('click', () => this.download());
        document.getElementById('shareBtn').addEventListener('click', () => this.share());
        document.getElementById('playlistAddBtn').addEventListener('click', () => this.showAddToPlaylistModal());
        document.getElementById('queueBtn').addEventListener('click', () => this.showQueueModal());

        // Cerrar modales
        document.getElementById('addToPlaylistClose').addEventListener('click', () => {
            document.getElementById('addToPlaylistModal').classList.remove('active');
        });

        document.getElementById('queueModalClose').addEventListener('click', () => {
            document.getElementById('queueModal').classList.remove('active');
        });

        document.getElementById('songDetailsClose').addEventListener('click', () => {
            document.getElementById('songDetailsModal').classList.remove('active');
        });
    }

    async loadSong(song) {
        if (!song) return;

        try {
            this.currentSong = song;
            
            // Cargar el archivo desde la URL o desde IndexedDB
            let audioUrl = song.url;
            
            if (!audioUrl.startsWith('http') && song.audioData) {
                // Crear un blob URL desde los datos guardados
                const blob = new Blob([song.audioData], { type: 'audio/mpeg' });
                audioUrl = URL.createObjectURL(blob);
            }

            this.audio.src = audioUrl;
            
            // Actualizar UI
            this.updatePlayerUI();
            
            // Reproducir automáticamente si estaba reproduciendo antes
            if (this.isPlaying) {
                this.play();
            }
        } catch (error) {
            console.error('Error loading song:', error);
            showToast('Error al cargar la canción', 'error');
        }
    }

    updatePlayerUI() {
        if (!this.currentSong) return;

        document.getElementById('playerTitle').textContent = this.currentSong.title || 'Desconocido';
        document.getElementById('playerArtist').textContent = this.currentSong.artist || 'Desconocido';
    }

    play() {
        if (!this.currentSong) return;
        
        this.audio.play().catch(error => {
            console.error('Play error:', error);
            showToast('Error al reproducir la canción', 'error');
        });
        
        this.isPlaying = true;
        this.updatePlayButton();
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.updatePlayButton();
    }

    togglePlay() {
        if (!this.currentSong) {
            showToast('Selecciona una canción primero', 'info');
            return;
        }

        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    next() {
        if (this.queue.length === 0) return;

        this.currentIndex = (this.currentIndex + 1) % this.queue.length;
        this.loadSong(this.queue[this.currentIndex]);
        this.play();
    }

    previous() {
        if (this.queue.length === 0) return;

        this.currentIndex = (this.currentIndex - 1 + this.queue.length) % this.queue.length;
        this.loadSong(this.queue[this.currentIndex]);
        this.play();
    }

    toggleRepeat() {
        const modes = ['none', 'all', 'one'];
        const currentMode = modes.indexOf(this.repeatMode);
        this.repeatMode = modes[(currentMode + 1) % modes.length];

        const btn = document.getElementById('repeatBtn');
        btn.classList.remove('repeat-none', 'repeat-all', 'repeat-one');
        
        if (this.repeatMode === 'all') {
            btn.classList.add('repeat-all');
            btn.style.color = 'var(--primary-dark)';
        } else if (this.repeatMode === 'one') {
            btn.classList.add('repeat-one');
            btn.style.color = 'var(--primary-dark)';
        } else {
            btn.style.color = 'var(--text-secondary)';
        }

        saveToLocalStorage('repeatMode', this.repeatMode);
    }

    onAudioEnd() {
        if (this.repeatMode === 'one') {
            this.audio.currentTime = 0;
            this.play();
        } else {
            this.next();
        }
    }

    onAudioError() {
        console.error('Audio error:', this.audio.error);
        showToast('Error al reproducir la canción', 'error');
        this.next();
    }

    updateProgress() {
        if (!this.audio.duration) return;

        const progress = (this.audio.currentTime / this.audio.duration) * 100;
        document.getElementById('progressBar').value = progress;
        document.getElementById('currentTime').textContent = formatTime(this.audio.currentTime);
    }

    updateDuration() {
        document.getElementById('duration').textContent = formatTime(this.audio.duration);
    }

    setVolume(value) {
        this.volume = Math.max(0, Math.min(1, value));
        this.audio.volume = this.volume;
        document.getElementById('volumeSlider').value = this.volume * 100;
        
        saveToLocalStorage('volume', this.volume);
    }

    toggleMute() {
        const btn = document.getElementById('volumeBtn');
        
        if (this.isMuted) {
            this.audio.volume = this.volume;
            btn.innerHTML = '<i class="fas fa-volume-up"></i>';
            this.isMuted = false;
        } else {
            this.audio.volume = 0;
            btn.innerHTML = '<i class="fas fa-volume-mute"></i>';
            this.isMuted = true;
        }
    }

    updatePlayButton() {
        const btn = document.getElementById('playBtn');
        if (this.isPlaying) {
            btn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            btn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }

    setQueue(songs, startIndex = 0) {
        this.queue = songs;
        this.currentIndex = startIndex;
        if (songs.length > 0) {
            this.loadSong(songs[startIndex]);
        }
        this.updateQueueCount();
    }

    addToQueue(song) {
        this.queue.push(song);
        this.updateQueueCount();
    }

    removeFromQueue(index) {
        if (index >= 0 && index < this.queue.length) {
            this.queue.splice(index, 1);
            this.updateQueueCount();
        }
    }

    clearQueue() {
        this.queue = [];
        this.currentIndex = -1;
        this.updateQueueCount();
    }

    updateQueueCount() {
        document.getElementById('queueCount').textContent = this.queue.length;
    }

    async download() {
        if (!this.currentSong) {
            showToast('Selecciona una canción para descargar', 'info');
            return;
        }

        try {
            let audioUrl = this.currentSong.url;
            
            if (!audioUrl.startsWith('http') && this.currentSong.audioData) {
                const blob = new Blob([this.currentSong.audioData], { type: 'audio/mpeg' });
                audioUrl = URL.createObjectURL(blob);
            }

            downloadFile(audioUrl, `${this.currentSong.title}.mp3`);
            showToast('Descarga iniciada', 'success');
        } catch (error) {
            console.error('Download error:', error);
            showToast('Error al descargar', 'error');
        }
    }

    async share() {
        if (!this.currentSong) {
            showToast('Selecciona una canción para compartir', 'info');
            return;
        }

        const text = `Escucha "${this.currentSong.title}" en MusicaApp`;
        
        if (navigator.share) {
            try {
                await navigator.share({
                    title: 'MusicaApp',
                    text: text,
                    url: window.location.href
                });
            } catch (error) {
                console.error('Share error:', error);
            }
        } else {
            copyToClipboard(text);
        }
    }

    showAddToPlaylistModal() {
        if (!this.currentSong) {
            showToast('Selecciona una canción', 'info');
            return;
        }

        const modal = document.getElementById('addToPlaylistModal');
        modal.classList.add('active');

        // Cargar las playlists
        this.loadPlaylistsForAdd();
    }

    async loadPlaylistsForAdd() {
        const container = document.getElementById('playlistsForAdd');
        container.innerHTML = '';

        try {
            const user = authManager.getCurrentUser();
            const playlists = await Database.getByIndex('playlists', 'userId', user.id);

            if (playlists.length === 0) {
                container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">No hay playlists. Crea una nueva.</p>';
                return;
            }

            playlists.forEach(playlist => {
                const option = document.createElement('button');
                option.className = 'playlist-option';
                option.textContent = playlist.name;
                option.addEventListener('click', async () => {
                    await this.addSongToPlaylist(playlist.id, this.currentSong.id);
                    document.getElementById('addToPlaylistModal').classList.remove('active');
                });
                container.appendChild(option);
            });
        } catch (error) {
            console.error('Error loading playlists:', error);
            showToast('Error al cargar playlists', 'error');
        }
    }

    async addSongToPlaylist(playlistId, songId) {
        try {
            await Database.add('playlistSongs', { playlistId, songId });
            showToast('Canción añadida a la playlist', 'success');
        } catch (error) {
            console.error('Error adding song to playlist:', error);
            showToast('Error al añadir a la playlist', 'error');
        }
    }

    showQueueModal() {
        const modal = document.getElementById('queueModal');
        modal.classList.add('active');
        this.updateQueueModal();
    }

    updateQueueModal() {
        const container = document.getElementById('queueList');
        container.innerHTML = '';

        if (this.queue.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">La cola está vacía</p>';
            return;
        }

        this.queue.forEach((song, index) => {
            const item = document.createElement('div');
            item.className = `queue-item ${index === this.currentIndex ? 'playing' : ''}`;
            
            item.innerHTML = `
                <div class="queue-item-title">
                    <div style="font-weight: bold; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${song.title || 'Desconocido'}
                    </div>
                    <div style="font-size: 12px; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                        ${song.artist || 'Desconocido'}
                    </div>
                </div>
                <div class="queue-item-actions">
                    <button class="action-icon" title="Reproducir">
                        <i class="fas fa-play"></i>
                    </button>
                    <button class="action-icon" title="Eliminar">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;

            // Event listeners
            const playBtn = item.querySelector('button:nth-child(1)');
            const deleteBtn = item.querySelector('button:nth-child(2)');

            playBtn.addEventListener('click', () => {
                this.currentIndex = index;
                this.loadSong(this.queue[index]);
                this.play();
                this.updateQueueModal();
            });

            deleteBtn.addEventListener('click', () => {
                this.removeFromQueue(index);
                this.updateQueueModal();
            });

            container.appendChild(item);
        });
    }

    loadPlayerState() {
        const savedVolume = loadFromLocalStorage('volume', 0.7);
        const savedRepeatMode = loadFromLocalStorage('repeatMode', 'none');
        
        this.setVolume(savedVolume);
        this.repeatMode = savedRepeatMode;
    }

    getSongDetails(song) {
        return {
            title: song.title || 'Desconocido',
            artist: song.artist || 'Desconocido',
            album: song.album || 'Sin álbum',
            duration: formatTime(song.duration || 0),
            size: formatFileSize(song.size || 0),
            uploadedAt: new Date(song.createdAt).toLocaleDateString('es-ES'),
            plays: song.plays || 0
        };
    }
}

// Instanciar el reproductor
let musicPlayer;

document.addEventListener('DOMContentLoaded', () => {
    musicPlayer = new MusicPlayer();
});
