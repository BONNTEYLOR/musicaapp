// ==================== Playlists Module ====================

class PlaylistManager {
    constructor() {
        this.playlists = [];
        this.initEventListeners();
    }

    initEventListeners() {
        document.getElementById('createPlaylistBtn').addEventListener('click', () => {
            this.showCreatePlaylistModal();
        });

        document.getElementById('playlistForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.createPlaylist();
        });

        document.getElementById('playlistModalClose').addEventListener('click', () => {
            document.getElementById('playlistModal').classList.remove('active');
            document.getElementById('playlistForm').reset();
        });
    }

    showCreatePlaylistModal() {
        const modal = document.getElementById('playlistModal');
        modal.classList.add('active');
        document.getElementById('playlistName').focus();
    }

    async createPlaylist() {
        const name = document.getElementById('playlistName').value.trim();
        const description = document.getElementById('playlistDescription').value.trim();

        if (!name) {
            showToast('El nombre de la playlist es requerido', 'error');
            return;
        }

        try {
            const user = authManager.getCurrentUser();
            const playlist = {
                id: generateId(),
                userId: user.id,
                name: name,
                description: description,
                createdAt: new Date().toISOString()
            };

            await Database.add('playlists', playlist);
            
            showToast('Playlist creada correctamente', 'success');
            
            document.getElementById('playlistModal').classList.remove('active');
            document.getElementById('playlistForm').reset();
            
            this.loadPlaylists();
        } catch (error) {
            console.error('Error creating playlist:', error);
            showToast('Error al crear la playlist', 'error');
        }
    }

    async loadPlaylists() {
        try {
            const user = authManager.getCurrentUser();
            if (!user) return;

            this.playlists = await Database.getByIndex('playlists', 'userId', user.id);
            this.render();
        } catch (error) {
            console.error('Error loading playlists:', error);
            showToast('Error al cargar playlists', 'error');
        }
    }

    async render() {
        const grid = document.getElementById('playlistsGrid');
        const emptyState = document.getElementById('playlistsEmptyState');

        grid.innerHTML = '';

        if (this.playlists.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        for (let playlist of this.playlists) {
            const card = await this.createPlaylistCard(playlist);
            grid.appendChild(card);
        }
    }

    async createPlaylistCard(playlist) {
        const card = document.createElement('div');
        card.className = 'playlist-card';

        // Obtener canciones de la playlist
        const playlistSongs = await Database.getAll('playlistSongs');
        const songIds = playlistSongs
            .filter(ps => ps.playlistId === playlist.id)
            .map(ps => ps.songId);

        const songCount = songIds.length;

        let coverHTML = `<i class="fas fa-list"></i>`;
        if (songCount > 0) {
            // Mostrar 4 canciones en el cover
            const songs = [];
            for (let i = 0; i < Math.min(4, songIds.length); i++) {
                songs.push(await Database.get('songs', songIds[i]));
            }
            
            if (songs.length === 1) {
                coverHTML = '<i class="fas fa-music"></i>';
            } else if (songs.length > 1) {
                coverHTML = '<div class="playlist-cover-item"></div>'.repeat(Math.min(4, songs.length));
            }
        }

        const isDeletable = playlist.isDeletable !== false;
        const isDefault = playlist.isDefault === true;

        card.innerHTML = `
            <div class="playlist-cover ${songCount > 0 ? 'has-songs' : ''}">
                ${coverHTML}
                ${isDefault ? '<i class="fas fa-star" style="position: absolute; top: 5px; right: 5px; color: #1db954; font-size: 16px;"></i>' : ''}
            </div>
            <div class="playlist-name">${playlist.name}</div>
            <div class="playlist-info">${songCount} canción${songCount !== 1 ? 'es' : ''}</div>
            <div class="song-card-actions" style="display: none;">
                <button class="action-icon edit-icon" title="Editar" ${!isDeletable ? 'disabled' : ''}>
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-icon delete-icon" title="${isDeletable ? 'Eliminar' : 'No se puede eliminar'}" ${!isDeletable ? 'disabled' : ''}>
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;

        const editBtn = card.querySelector('.edit-icon');
        const deleteBtn = card.querySelector('.delete-icon');

        editBtn.addEventListener('click', () => {
            if (isDeletable) {
                this.editPlaylist(playlist);
            } else {
                showToast('Esta playlist no puede ser editada', 'info');
            }
        });

        deleteBtn.addEventListener('click', () => {
            if (isDeletable) {
                this.deletePlaylist(playlist.id);
            } else {
                showToast('Esta playlist no puede ser eliminada', 'error');
            }
        });

        card.addEventListener('click', (e) => {
            if (!e.target.closest('.song-card-actions')) {
                this.openPlaylist(playlist);
            }
        });

        return card;
    }

    editPlaylist(playlist) {
        const newName = prompt('Nuevo nombre de la playlist:', playlist.name);
        if (newName && newName.trim()) {
            playlist.name = newName.trim();
            Database.update('playlists', playlist);
            this.render();
            showToast('Playlist actualizada', 'success');
        }
    }

    async deletePlaylist(playlistId) {
        if (!confirm('¿Estás seguro de que deseas eliminar esta playlist?')) {
            return;
        }

        try {
            await Database.delete('playlists', playlistId);
            
            // Eliminar todas las canciones de la playlist
            const playlistSongs = await Database.getAll('playlistSongs');
            for (const ps of playlistSongs) {
                if (ps.playlistId === playlistId) {
                    await Database.delete('playlistSongs', [playlistId, ps.songId]);
                }
            }

            this.playlists = this.playlists.filter(p => p.id !== playlistId);
            this.render();
            
            showToast('Playlist eliminada', 'success');
        } catch (error) {
            console.error('Error deleting playlist:', error);
            showToast('Error al eliminar la playlist', 'error');
        }
    }

    async openPlaylist(playlist) {
        // Crear una página temporal para mostrar las canciones de la playlist
        const songs = await this.getPlaylistSongs(playlist.id);
        
        if (songs.length === 0) {
            showToast('Esta playlist está vacía', 'info');
            return;
        }

        // Crear una cola con las canciones de la playlist
        musicPlayer.setQueue(songs, 0);
        musicPlayer.play();
    }

    async getPlaylistSongs(playlistId) {
        try {
            const playlistSongs = await Database.getAll('playlistSongs');
            const songIds = playlistSongs
                .filter(ps => ps.playlistId === playlistId)
                .map(ps => ps.songId);

            const songs = [];
            for (let songId of songIds) {
                const song = await Database.get('songs', songId);
                if (song) {
                    songs.push(song);
                }
            }

            return songs;
        } catch (error) {
            console.error('Error getting playlist songs:', error);
            return [];
        }
    }
}

// Instanciar el gestor de playlists
let playlistManager;

document.addEventListener('DOMContentLoaded', () => {
    playlistManager = new PlaylistManager();
});
