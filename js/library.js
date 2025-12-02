// ==================== Library Module ====================

class MusicLibrary {
    constructor() {
        this.songs = [];
        this.filteredSongs = [];
        this.currentFilter = 'all';
        this.initEventListeners();
    }

    initEventListeners() {
        document.getElementById('filterSelect').addEventListener('change', (e) => {
            this.currentFilter = e.target.value;
            this.filterSongs();
        });

        const searchInput = document.getElementById('searchInput');
        searchInput.addEventListener('input', debounce(() => {
            this.search(searchInput.value);
        }, 300));
    }

    async loadSongs() {
        try {
            const user = authManager.getCurrentUser();
            if (!user) return;

            this.songs = await Database.getByIndex('songs', 'userId', user.id);
            this.filterSongs();
            this.render();
        } catch (error) {
            console.error('Error loading songs:', error);
            showToast('Error al cargar las canciones', 'error');
        }
    }

    filterSongs() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();

        let filtered = this.songs.filter(song => {
            const matchesSearch = !searchTerm || 
                (song.title && song.title.toLowerCase().includes(searchTerm)) ||
                (song.artist && song.artist.toLowerCase().includes(searchTerm));
            
            return matchesSearch;
        });

        // Aplicar filtro adicional
        switch (this.currentFilter) {
            case 'recent':
                filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'alphabetical':
                filtered.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
                break;
            case 'most-played':
                filtered.sort((a, b) => (b.plays || 0) - (a.plays || 0));
                break;
            default:
                filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }

        this.filteredSongs = filtered;
        this.render();
    }

    search(query) {
        document.getElementById('searchInput').value = query;
        this.filterSongs();
    }

    render() {
        const grid = document.getElementById('songsGrid');
        const emptyState = document.getElementById('emptyState');

        grid.innerHTML = '';

        if (this.filteredSongs.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        this.filteredSongs.forEach(song => {
            const card = this.createSongCard(song);
            grid.appendChild(card);
        });

        // Actualizar stats del perfil
        this.updateProfileStats();
    }

    createSongCard(song) {
        const card = document.createElement('div');
        card.className = 'song-card';

        card.innerHTML = `
            <div class="song-cover">
                <i class="fas fa-music"></i>
            </div>
            <div class="song-title">${song.title || 'Desconocido'}</div>
            <div class="song-artist">${song.artist || 'Desconocido'}</div>
            <div class="song-duration">${formatTime(song.duration || 0)}</div>
            <div class="song-card-actions">
                <button class="action-icon play-icon" title="Reproducir">
                    <i class="fas fa-play"></i>
                </button>
                <button class="action-icon info-icon" title="Información">
                    <i class="fas fa-info-circle"></i>
                </button>
                <button class="action-icon delete-icon" title="Eliminar">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        // Event listeners
        const playBtn = card.querySelector('.play-icon');
        const infoBtn = card.querySelector('.info-icon');
        const deleteBtn = card.querySelector('.delete-icon');

        playBtn.addEventListener('click', () => {
            this.playSong(song);
        });

        infoBtn.addEventListener('click', () => {
            this.showSongDetails(song);
        });

        deleteBtn.addEventListener('click', () => {
            this.deleteSong(song.id);
        });

        // Click en la tarjeta para reproducir
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.song-card-actions')) {
                this.playSong(song);
            }
        });

        return card;
    }

    playSong(song) {
        // Crear una cola con todas las canciones comenzando por esta
        const startIndex = this.filteredSongs.findIndex(s => s.id === song.id);
        musicPlayer.setQueue(this.filteredSongs, startIndex);
        musicPlayer.play();
        showToast(`Reproduciendo: ${song.title}`, 'success');
    }

    async showSongDetails(song) {
        const modal = document.getElementById('songDetailsModal');
        const content = document.getElementById('songDetailsContent');

        const details = musicPlayer.getSongDetails(song);

        content.innerHTML = `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                <div>
                    <label style="color: var(--text-secondary); font-size: 12px;">Título</label>
                    <p style="margin-top: 4px;">${details.title}</p>
                </div>
                <div>
                    <label style="color: var(--text-secondary); font-size: 12px;">Artista</label>
                    <p style="margin-top: 4px;">${details.artist}</p>
                </div>
                <div>
                    <label style="color: var(--text-secondary); font-size: 12px;">Álbum</label>
                    <p style="margin-top: 4px;">${details.album}</p>
                </div>
                <div>
                    <label style="color: var(--text-secondary); font-size: 12px;">Duración</label>
                    <p style="margin-top: 4px;">${details.duration}</p>
                </div>
                <div>
                    <label style="color: var(--text-secondary); font-size: 12px;">Tamaño</label>
                    <p style="margin-top: 4px;">${details.size}</p>
                </div>
                <div>
                    <label style="color: var(--text-secondary); font-size: 12px;">Reproducciones</label>
                    <p style="margin-top: 4px;">${details.plays}</p>
                </div>
                <div style="grid-column: 1 / -1;">
                    <label style="color: var(--text-secondary); font-size: 12px;">Subida</label>
                    <p style="margin-top: 4px;">${details.uploadedAt}</p>
                </div>
            </div>
        `;

        modal.classList.add('active');
    }

    async deleteSong(songId) {
        if (!confirm('¿Estás seguro de que deseas eliminar esta canción?')) {
            return;
        }

        try {
            await Database.delete('songs', songId);
            
            // Eliminar de todas las playlists
            const playlistSongs = await Database.getAll('playlistSongs');
            for (const ps of playlistSongs) {
                if (ps.songId === songId) {
                    await Database.delete('playlistSongs', [ps.playlistId, ps.songId]);
                }
            }

            this.songs = this.songs.filter(s => s.id !== songId);
            this.filterSongs();
            
            showToast('Canción eliminada', 'success');
        } catch (error) {
            console.error('Error deleting song:', error);
            showToast('Error al eliminar la canción', 'error');
        }
    }

    async updateProfileStats() {
        try {
            const user = authManager.getCurrentUser();
            if (!user) return;

            // Contar canciones
            const songs = await Database.getByIndex('songs', 'userId', user.id);
            document.getElementById('totalSongs').textContent = songs.length;

            // Contar playlists
            const playlists = await Database.getByIndex('playlists', 'userId', user.id);
            document.getElementById('totalPlaylists').textContent = playlists.length;

            // Calcular almacenamiento
            const totalSize = songs.reduce((sum, song) => sum + (song.size || 0), 0);
            document.getElementById('totalStorage').textContent = formatFileSize(totalSize);
        } catch (error) {
            console.error('Error updating stats:', error);
        }
    }

    async recordPlay(songId) {
        try {
            const song = await Database.get('songs', songId);
            if (song) {
                song.plays = (song.plays || 0) + 1;
                await Database.update('songs', song);
            }
        } catch (error) {
            console.error('Error recording play:', error);
        }
    }
}

// Instanciar la librería
let library;

document.addEventListener('DOMContentLoaded', () => {
    library = new MusicLibrary();
});
