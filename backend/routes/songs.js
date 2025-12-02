const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const songController = require('../controllers/songController');
const verifyToken = require('../middleware/auth');
const upload = require('../middleware/upload');

// Obtener todas las canciones del usuario
router.get('/', verifyToken, songController.getSongs);

// Obtener una canción específica
router.get('/:id', verifyToken, songController.getSongById);

// Subir canción
router.post('/', verifyToken, upload.single('file'), [
    body('title').trim().notEmpty(),
    body('artist').trim().notEmpty()
], songController.uploadSong);

// Actualizar canción (metadatos)
router.put('/:id', verifyToken, [
    body('title').optional().trim(),
    body('artist').optional().trim(),
    body('album').optional().trim()
], songController.updateSong);

// Eliminar canción
router.delete('/:id', verifyToken, songController.deleteSong);

// Descargar canción
router.get('/:id/download', verifyToken, songController.downloadSong);

// Transmitir canción (streaming)
router.get('/:id/stream', verifyToken, songController.streamSong);

module.exports = router;
