const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const playlistController = require('../controllers/playlistController');
const verifyToken = require('../middleware/auth');

// Obtener todas las playlists del usuario
router.get('/', verifyToken, playlistController.getPlaylists);

// Obtener una playlist específica
router.get('/:id', verifyToken, playlistController.getPlaylistById);

// Crear playlist
router.post('/', verifyToken, [
    body('name').trim().notEmpty(),
    body('description').optional().trim()
], playlistController.createPlaylist);

// Actualizar playlist
router.put('/:id', verifyToken, [
    body('name').optional().trim(),
    body('description').optional().trim()
], playlistController.updatePlaylist);

// Eliminar playlist
router.delete('/:id', verifyToken, playlistController.deletePlaylist);

// Añadir canción a playlist
router.post('/:id/songs/:songId', verifyToken, playlistController.addSongToPlaylist);

// Eliminar canción de playlist
router.delete('/:id/songs/:songId', verifyToken, playlistController.removeSongFromPlaylist);

module.exports = router;
