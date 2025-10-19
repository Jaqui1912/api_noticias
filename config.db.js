// config.db.js (VERSIÓN CORREGIDA)

const Sequelize = require('sequelize')
require('dotenv').config();

// Importa las variables, incluyendo DB_PORT
const { DB_HOST, DB_NAME, DB_PASSWORD, DB_USER, DB_PORT } = require('./config.js') 

// Usa las variables para la conexión
const connection = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
    host: DB_HOST,
    dialect: 'mysql',
    port: DB_PORT, // <--- ¡SE PASA EL PUERTO AQUÍ!
})

connection.authenticate()
    .then(() => {
        console.log('Se ha establecido conexión con la base de datos')
    })
    .catch(err => {
        // Mejorar la captura de error para depuración
        console.error('Error de conexión a la DB:', err.message); 
        console.log('No se pudo establecer conexión con la base de datos')
    })


module.exports = { connection };