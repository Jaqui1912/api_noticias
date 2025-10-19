// controllers/AuthController.js

const { User } = require('../models/UserModel');
const { validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');

const login = (request, response) => {
    const errors = validationResult(request);

    if (!errors.isEmpty()) {
        // Si falla la validación (ej. falta el correo), retorna 422
        return response.status(422).json({ errors: errors.mapped() });
    }
    
    // LOG de inicio de consulta para depuración
    console.log('LOG: Iniciando consulta de login para:', request.body.correo);

    User.findOne({
        where: {
            correo: request.body.correo,
            // CLAVE: Usamos la propiedad segura 'contrasena' que mapea a la columna 'contraseña'
            contraseña: request.body.contraseña, 
            activo: true
        },
        // Atributos a incluir en el JWT (información mínima necesaria)
        attributes: ['id', 'perfil_id', 'nombre', 'apellidos', 'nick']
    }).then(usuario => {
        if (usuario) {
            console.log('LOG: Usuario autenticado. Generando token.');
            // Generación del token JWT
            const token = jwt.sign({ usuario }, 'mi_llave_secreta', { expiresIn: '24h' });
            
            // Respuesta de éxito con el token
            response.status(201).json({ message: "Login con éxito", token: token });
        }
        else {
            console.log('LOG: Credenciales no válidas.');
            // Sin coincidencias o usuario inactivo
            response.status(401).json({ message: "Sin autorización" });
        }
    })
    .catch(err => {
        // Bloque CATCH para capturar errores internos de la DB y evitar que el request se cuelgue
        console.error('ERROR FATAL EN AUTH CONTROLLER:', err); 
        response.status(500).send('Error interno en el servidor al intentar logear.');
    });
};

const register = (request, response) => {
    const errors = validationResult(request);
    
    if (!errors.isEmpty()) {
        return response.status(422).json({ errors: errors.mapped() });
    }
    
    // Asigna el perfil_id = 2 (Contribuidor) para registros abiertos
    request.body.perfil_id = 2;
    request.body.status = true; 

    User.create(request.body).then(
        newEntitie => {
            response.status(201).json(newEntitie)
        }
    )
    .catch(err => {
        console.error('ERROR EN REGISTRO:', err);
        response.status(500).send('Error al crear el nuevo usuario.');
    });
};

module.exports = {
    login,
    register,
};