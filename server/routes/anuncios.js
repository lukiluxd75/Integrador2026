const express = require('express');
const router = express.Router();
const { autenticar, soloAdmin } = require('./auth');
const anunciosController = require('../controllers/anunciosController');

// Crear anuncio (admin)
router.post('/', autenticar, soloAdmin, anunciosController.crearAnuncio);

// Obtener todos los anuncios activos (acceso público)
router.get('/', anunciosController.obtenerAnuncios);

// Desactivar un anuncio (admin)
router.put('/desactivar/:id', autenticar, soloAdmin, anunciosController.desactivarAnuncio);

// Eliminar un anuncio (admin)
router.delete('/:id', autenticar, soloAdmin, anunciosController.eliminarAnuncio);

module.exports = router;
