const express = require('express');
const pool = require('../config/database');
const router = express.Router();
const { autenticar, soloAdmin } = require('./auth');
const { asyncHandler } = require('../../servicios/middleware/robustez');

router.get('/', asyncHandler(async (req, res) => {
  const [contacts] = await pool.query('SELECT * FROM contactos ORDER BY id DESC');
  res.json(contacts);
}));

router.post('/', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { nombre, telefono, email, tipo } = req.body;
  if (!nombre || !telefono) {
    return res.status(400).json({ error: 'Nombre y teléfono son requeridos' });
  }

  const [result] = await pool.query(
    'INSERT INTO contactos (nombre, telefono, email, tipo) VALUES (?, ?, ?, ?)',
    [nombre, telefono, email || null, tipo || 'miembro']
  );

  res.status(201).json({
    id: result.insertId,
    message: 'Contacto creado exitosamente',
    nombre, telefono, email, tipo
  });
}));

router.delete('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM contactos WHERE id = ?', [id]);
  res.json({ message: 'Contacto eliminado exitosamente' });
}));

module.exports = router;
