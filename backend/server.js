require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Middleware
app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Servir archivos estáticos de uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Conectar a MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/musicaapp')
    .then(() => {
        console.log('✓ Conectado a MongoDB');
    })
    .catch(error => {
        console.error('✗ Error conectando a MongoDB:', error.message);
        process.exit(1);
    });

// Rutas
app.use('/api/auth', require('./routes/auth'));
app.use('/api/songs', require('./routes/songs'));
app.use('/api/playlists', require('./routes/playlists'));

// Ruta de prueba
app.get('/api/health', (req, res) => {
    res.json({ 
        message: 'MusicaApp API está funcionando',
        timestamp: new Date().toISOString()
    });
});

// Manejo de errores 404
app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' });
});

// Manejo de errores global
app.use((error, req, res, next) => {
    console.error('Error:', error);
    
    // Error de multer
    if (error.name === 'MulterError') {
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({ message: 'El archivo es demasiado grande' });
        }
        return res.status(400).json({ message: error.message });
    }

    // Error de validación
    if (error.message.includes('Solo se permiten archivos MP3')) {
        return res.status(400).json({ message: error.message });
    }

    res.status(500).json({ message: 'Error del servidor' });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║       🎵 MusicaApp Backend 🎵         ║
╠════════════════════════════════════════╣
║ Servidor ejecutándose en:              ║
║ http://localhost:${PORT}                   ║
║                                        ║
║ MongoDB: Conectado ✓                   ║
║ CORS: ${process.env.CORS_ORIGIN || '*'}
║ NODE_ENV: ${process.env.NODE_ENV || 'development'}          ║
╚════════════════════════════════════════╝
    `);
});

// Manejar cierre del servidor
process.on('SIGINT', () => {
    console.log('\n✓ Servidor detenido');
    process.exit(0);
});
