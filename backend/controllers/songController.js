const Song = require('../models/Song');
const User = require('../models/User');
const fs = require('fs').promises;
const path = require('path');

// Obtener todas mis canciones
exports.getSongs = async (req, res) => {
    try {
        const userId = req.userId;

        const songs = await Song.find({ userId }).sort({ createdAt: -1 });

        res.json(songs);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener canciones' });
    }
};

// Obtener una canción específica
exports.getSongById = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const song = await Song.findOne({ _id: id, userId });
        if (!song) {
            return res.status(404).json({ message: 'Canción no encontrada' });
        }

        res.json(song);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al obtener la canción' });
    }
};

// Subir canción
exports.uploadSong = async (req, res) => {
    try {
        const userId = req.userId;

        if (!req.file) {
            return res.status(400).json({ message: 'No se proporcionó archivo' });
        }

        const { title, artist, album } = req.body;

        // Validar datos
        if (!title || !artist) {
            await fs.unlink(req.file.path);
            return res.status(400).json({ message: 'Título y artista son requeridos' });
        }

        // Crear documento de canción
        const song = new Song({
            title: title.trim(),
            artist: artist.trim(),
            album: album ? album.trim() : 'Sin álbum',
            userId,
            filename: req.file.filename,
            filepath: req.file.path,
            filesize: req.file.size,
            mimetype: req.file.mimetype
        });

        await song.save();

        // Actualizar almacenamiento del usuario
        const user = await User.findById(userId);
        user.totalStorage += req.file.size;
        await user.save();

        // Agregar canción a playlist Destacadas de TODOS los usuarios
        const Playlist = require('../models/Playlist');
        await Playlist.updateMany(
            { isDefault: true, name: 'Destacadas' },
            { $addToSet: { songs: song._id } }
        );

        res.status(201).json({
            message: 'Canción subida correctamente',
            song
        });
    } catch (error) {
        console.error(error);
        if (req.file) {
            await fs.unlink(req.file.path).catch(console.error);
        }
        res.status(500).json({ message: 'Error al subir la canción' });
    }
};

// Actualizar canción (metadatos)
exports.updateSong = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;
        const { title, artist, album } = req.body;

        let song = await Song.findOne({ _id: id, userId });
        if (!song) {
            return res.status(404).json({ message: 'Canción no encontrada' });
        }

        if (title) song.title = title.trim();
        if (artist) song.artist = artist.trim();
        if (album) song.album = album.trim();

        song.updatedAt = new Date();
        await song.save();

        res.json({
            message: 'Canción actualizada',
            song
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al actualizar la canción' });
    }
};

// Eliminar canción
exports.deleteSong = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const song = await Song.findOne({ _id: id, userId });
        if (!song) {
            return res.status(404).json({ message: 'Canción no encontrada' });
        }

        // Eliminar archivo
        try {
            await fs.unlink(song.filepath);
        } catch (error) {
            console.error('Error deleting file:', error);
        }

        // Actualizar almacenamiento del usuario
        const user = await User.findById(userId);
        user.totalStorage -= song.filesize;
        await user.save();

        // Eliminar de playlists
        const Playlist = require('../models/Playlist');
        await Playlist.updateMany(
            { userId },
            { $pull: { songs: id } }
        );

        // Eliminar canción
        await Song.findByIdAndDelete(id);

        res.json({ message: 'Canción eliminada' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar la canción' });
    }
};

// Descargar canción
exports.downloadSong = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const song = await Song.findOne({ _id: id, userId });
        if (!song) {
            return res.status(404).json({ message: 'Canción no encontrada' });
        }

        // Actualizar contador de descargas
        song.downloads += 1;
        await song.save();

        // Enviar archivo
        res.download(song.filepath, song.filename);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al descargar la canción' });
    }
};

// Transmitir canción (streaming)
exports.streamSong = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        const song = await Song.findOne({ _id: id, userId });
        if (!song) {
            return res.status(404).json({ message: 'Canción no encontrada' });
        }

        // Actualizar contador de reproducciones
        song.plays += 1;
        await song.save();

        // Enviar archivo en streaming
        const fs = require('fs');
        const stat = fs.statSync(song.filepath);
        const fileSize = stat.size;

        const range = req.headers.range;
        if (range) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;

            res.writeHead(206, {
                'Content-Range': `bytes ${start}-${end}/${fileSize}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': end - start + 1,
                'Content-Type': 'audio/mpeg'
            });

            fs.createReadStream(song.filepath, { start, end }).pipe(res);
        } else {
            res.writeHead(200, {
                'Content-Length': fileSize,
                'Content-Type': 'audio/mpeg'
            });

            fs.createReadStream(song.filepath).pipe(res);
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al transmitir la canción' });
    }
};
