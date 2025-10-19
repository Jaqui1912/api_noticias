// routes/ProfileRoute.js (Se mantiene solo GET, no se aplica protección JWT)

var express = require('express');
const {get, getById, }  = require('../controllers/ProfileController');
const { authenticateAdmin } = require('../middlewares/jwt') // <-- NUEVA IMPORTACIÓN
const api = express.Router();

api.get('/perfiles', get);
api.get('/perfiles/:id', getById)


module.exports = api;
