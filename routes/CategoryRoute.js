// routes/CategoryRoute.js

var express = require('express');
const {get, getById, create, update, destroy}  = require('../controllers/CategoryController');
const { validatorCategoryCreate, validatorCategoryUpdate } = require('../validators/CategoryValidator');
const { authenticateAdmin } = require('../middlewares/jwt') // <-- NUEVA IMPORTACIÓN
const api = express.Router();

api.get('/categorias', get);
api.get('/categorias/:id', getById)
// CRUD protegido por authenticateAdmin
api.post('/categorias', authenticateAdmin, validatorCategoryCreate, create)
api.put('/categorias/:id', authenticateAdmin, validatorCategoryUpdate, update)
api.delete('/categorias/:id', authenticateAdmin, destroy)


module.exports = api;