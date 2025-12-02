const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const User = require('../models/User');

// Registrar usuario
exports.register = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password, username } = req.body;

        // Verificar si el usuario ya existe
        let user = await User.findOne({ $or: [{ email }, { username }] });
        if (user) {
            return res.status(400).json({ message: 'El usuario o email ya existe' });
        }

        // Crear nuevo usuario
        user = new User({
            email,
            username,
            password
        });

        // Hash contraseña
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        // Crear playlist Destacadas automática
        const Playlist = require('../models/Playlist');
        const defaultPlaylist = new Playlist({
            name: 'Destacadas',
            description: 'Playlist con las mejores canciones',
            userId: user._id,
            songs: [],
            isDefault: true,
            isDeletable: false
        });
        await defaultPlaylist.save();

        // Crear token JWT
        const token = jwt.sign(
            { id: user._id, username: user.username, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(201).json({
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al registrar usuario' });
    }
};

// Iniciar sesión
exports.login = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        // Verificar si el usuario existe
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Credenciales inválidas' });
        }

        // Verificar contraseña
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Credenciales inválidas' });
        }

        // Crear token JWT
        const token = jwt.sign(
            { id: user._id, username: user.username, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al iniciar sesión' });
    }
};

// Logout (solo para limpiar en el servidor si es necesario)
exports.logout = async (req, res) => {
    try {
        res.json({ message: 'Sesión cerrada' });
    } catch (error) {
        res.status(500).json({ message: 'Error al cerrar sesión' });
    }
};

// Eliminar cuenta
exports.deleteAccount = async (req, res) => {
    try {
        const userId = req.userId;

        // Eliminar todas las canciones del usuario
        const Song = require('../models/Song');
        await Song.deleteMany({ userId });

        // Eliminar todas las playlists del usuario
        const Playlist = require('../models/Playlist');
        await Playlist.deleteMany({ userId });

        // Eliminar el usuario
        await User.findByIdAndDelete(userId);

        res.json({ message: 'Cuenta eliminada correctamente' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al eliminar la cuenta' });
    }
};

// Acceso anónimo (todos comparten el mismo usuario)
exports.getAnonymousUser = async (req, res) => {
    try {
        // Buscar o crear usuario anónimo único
        let user = await User.findOne({ email: 'anonymous@musicapp.local' });
        
        if (!user) {
            user = new User({
                email: 'anonymous@musicapp.local',
                username: 'Anonymous',
                password: 'anonymous'
            });
            await user.save();

            // Crear playlist Destacadas para usuario anónimo
            const Playlist = require('../models/Playlist');
            const defaultPlaylist = new Playlist({
                name: 'Destacadas',
                description: 'Playlist con las mejores canciones',
                userId: user._id,
                songs: [],
                isDefault: true,
                isDeletable: false
            });
            await defaultPlaylist.save();
        }

        // Generar token JWT
        const token = jwt.sign(
            { id: user._id, username: user.username, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.json({
            token,
            user: {
                id: user._id,
                email: user.email,
                username: user.username
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error al acceder anónimamente' });
    }
};
