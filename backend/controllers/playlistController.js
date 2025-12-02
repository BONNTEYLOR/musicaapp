const Playlist = require('../models/Playlist');
const Song = require('../models/Song');

// Obtener todas mis playlists
exports.getPlaylists = async (req, res) => {
    try {
        const userId = req.userId;

        const playlists = await Playlist.find({ userId })
            .populate('songs')
            .sort({ createdAt: -1 });

        res.json(playlists);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener playlists' });
    }
};

// Obtener una playlist específica
exports.getPlaylistById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const playlist = await Playlist.findOne({ _id: id, userId })
            .populate('songs');

        if (!playlist) {
            return res.status(404).json({ message: 'Playlist no encontrada' });
        }

        res.json(playlist);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener la playlist' });
    }
};

// Crear playlist
exports.createPlaylist = async (req, res) => {
    try {
        const userId = req.userId;
        const { name, description } = req.body;

        // Validar datos
        if (!name || name.trim().length === 0) {
            return res.status(400).json({ message: 'El nombre es requerido' });
        }

        const playlist = new Playlist({
            name: name.trim(),
            description: description ? description.trim() : '',
            userId,
            songs: []
        });

        await playlist.save();

        res.status(201).json({
            message: 'Playlist creada correctamente',
            playlist
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al crear la playlist' });
    }
};

// Actualizar playlist
exports.updatePlaylist = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const { name, description } = req.body;

        let playlist = await Playlist.findOne({ _id: id, userId });
        if (!playlist) {
            return res.status(404).json({ message: 'Playlist no encontrada' });
        }

        if (name) playlist.name = name.trim();
        if (description !== undefined) playlist.description = description.trim();

        playlist.updatedAt = new Date();
        await playlist.save();

        res.json({
            message: 'Playlist actualizada',
            playlist
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar la playlist' });
    }
};

// Eliminar playlist
exports.deletePlaylist = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const playlist = await Playlist.findOne({ _id: id, userId });
        if (!playlist) {
            return res.status(404).json({ message: 'Playlist no encontrada' });
        }

        // Verificar si la playlist es eliminable
        if (!playlist.isDeletable) {
            return res.status(403).json({ message: 'Esta playlist no puede ser eliminada' });
        }

        await Playlist.findByIdAndDelete(id);

        res.json({ message: 'Playlist eliminada' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar la playlist' });
    }
};

// Añadir canción a playlist
exports.addSongToPlaylist = async (req, res) => {
    try {
        const { id, songId } = req.params;
        const userId = req.userId;

        // Verificar que la playlist existe y pertenece al usuario
        const playlist = await Playlist.findOne({ _id: id, userId });
        if (!playlist) {
            return res.status(404).json({ message: 'Playlist no encontrada' });
        }

        // Verificar que la canción existe y pertenece al usuario
        const song = await Song.findOne({ _id: songId, userId });
        if (!song) {
            return res.status(404).json({ message: 'Canción no encontrada' });
        }

        // Evitar duplicados
        if (playlist.songs.includes(songId)) {
            return res.status(400).json({ message: 'La canción ya está en la playlist' });
        }

        playlist.songs.push(songId);
        playlist.updatedAt = new Date();
        await playlist.save();

        res.json({
            message: 'Canción añadida a la playlist',
            playlist
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al añadir canción a la playlist' });
    }
};

// Eliminar canción de playlist
exports.removeSongFromPlaylist = async (req, res) => {
    try {
        const { id, songId } = req.params;
        const userId = req.userId;

        const playlist = await Playlist.findOne({ _id: id, userId });
        if (!playlist) {
            return res.status(404).json({ message: 'Playlist no encontrada' });
        }

        playlist.songs = playlist.songs.filter(s => s.toString() !== songId);
        playlist.updatedAt = new Date();
        await playlist.save();

        res.json({
            message: 'Canción eliminada de la playlist',
            playlist
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar canción de la playlist' });
    }
};
