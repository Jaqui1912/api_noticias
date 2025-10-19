// middlewares/jwt.js

const jwt = require('jsonwebtoken');

// Middleware para verificar token y asegurar que el perfil es ADMINISTRADOR (ID 1)
const authenticateAdmin = (req, res, next) => {
    const authorization_header = req.headers.authorization;
    // Asegura que el encabezado existe antes de dividir
    const token = authorization_header && authorization_header.split(' ')[1]; 

    if (!token) {
        return res.status(401).send({ message: 'No se proporcionó un token' });
    }

    jwt.verify(token, 'mi_llave_secreta', (err, decoded) => {
        if (err) {
            return res.status(403).send({ message: 'Sin autorización' });
        }
        // Verifica que el ID del perfil en el token sea 1 (Administrador)
        if (decoded.usuario.perfil_id === 1) {
            next(); // Permite continuar
        }
        else {
            return res.status(403).send({ message: 'Sin autorización' });
        }
    });
}

// Middleware para verificar token sin importar el perfil
const authenticateAny = (req, res, next) => {
    const authorization_header = req.headers.authorization;
    // Asegura que el encabezado existe antes de dividir
    const token = authorization_header && authorization_header.split(' ')[1];

    if (!token) {
        return res.status(401).send({ message: 'No se proporcionó un token' });
    }

    jwt.verify(token, 'mi_llave_secreta', (err, decoded) => {
        if (err) {
            return res.status(403).send({ message: 'Sin autorización' });
        }
        // Si el token es válido (decoded existe), permite continuar
        if (decoded) { 
            next(); // Permite continuar
        }
        else {
            // Este else no debería ser alcanzado si jwt.verify no dio error, pero se mantiene por seguridad
            return res.status(403).send({ message: 'Sin autorización' });
        }
    });
}


module.exports = {
    authenticateAdmin,
    authenticateAny
};