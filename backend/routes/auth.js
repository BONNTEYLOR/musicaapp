const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const verifyToken = require('../middleware/auth');

// Registrar
router.post('/register', [
    body('email').isEmail().normalizeEmail(),
    body('username').isLength({ min: 3, max: 30 }).trim().escape(),
    body('password').isLength({ min: 6 })
], authController.register);

// Iniciar sesión
router.post('/login', [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty()
], authController.login);

// Logout
router.post('/logout', verifyToken, authController.logout);

// Eliminar cuenta
router.delete('/delete-account', verifyToken, authController.deleteAccount);

// Acceso anónimo (sin login)
router.post('/anonymous', authController.getAnonymousUser);

module.exports = router;
