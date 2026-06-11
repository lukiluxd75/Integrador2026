const express = require('express');
const router = express.Router();
const anunciosController = require('../controllers/anunciosController');
const { autenticar, soloAdmin } = require('../../middleware/auth');

router.post('/', autenticar, soloAdmin, anunciosController.crearAnuncio);
router.get('/', anunciosController.obtenerAnuncios);
router.get('/todos', autenticar, soloAdmin, anunciosController.obtenerTodosAnuncios);
router.put('/:id', autenticar, soloAdmin, anunciosController.actualizarAnuncio);
router.put('/desactivar/:id', autenticar, soloAdmin, anunciosController.desactivarAnuncio);
router.delete('/:id', autenticar, soloAdmin, anunciosController.eliminarAnuncio);

module.exports = router;
