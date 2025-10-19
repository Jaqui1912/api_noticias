// routes/NewRoute.js

const express = require('express');
const { get, getById, create, update, destroy } = require('../controllers/NewController');
const { validatorNewCreate, validatorNewUpdate } = require('../validators/NewValidator');
const { authenticateAdmin, authenticateAny } = require('../middlewares/jwt') // <-- NUEVA IMPORTACIÓN
const api = express.Router();

api.get('/noticias', get);
api.get('/noticias/:id', getById)
// CREATE/UPDATE/DELETE protegido por authenticateAny
api.post('/noticias', authenticateAny, validatorNewCreate, create) 
api.put('/noticias/:id', authenticateAny, validatorNewUpdate, update)
api.delete('/noticias/:id', authenticateAny,  destroy)

module.exports = api;