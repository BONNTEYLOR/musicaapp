const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(401).json({ message: 'Token requerido' });
    }

    // Remover 'Bearer ' del token
    const actualToken = token.replace('Bearer ', '');

    try {
        const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
        req.userId = decoded.id;
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Token inválido' });
    }
};

module.exports = verifyToken;
