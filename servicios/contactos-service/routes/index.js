const express = require('express');
const pool = require('../config/database');
const router = express.Router();
const { autenticar, soloAdmin } = require('../../middleware/auth');
const { sanitizeObject } = require('../../middleware/sanitize');
const { asyncHandler } = require('../../middleware/robustez');

router.get('/', asyncHandler(async (req, res) => {
  const [contacts] = await pool.query('SELECT * FROM contactos ORDER BY id DESC');
  res.json(contacts);
}));

router.post('/', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { nombre, telefono, email, tipo, cargo, pertenece_arzobispado } = sanitizeObject(req.body, ['nombre', 'cargo']);
  if (!nombre) {
    return res.status(400).json({ error: 'El nombre es requerido' });
  }

  const [result] = await pool.query(
    'INSERT INTO contactos (nombre, telefono, email, tipo, cargo, pertenece_arzobispado) VALUES (?, ?, ?, ?, ?, ?)',
    [nombre, telefono || null, email || null, tipo || 'religioso', cargo || null, pertenece_arzobispado ? 1 : 0]
  );

  res.status(201).json({ id: result.insertId, message: 'Contacto creado exitosamente' });
}));

router.put('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { nombre, telefono, email, tipo, cargo, pertenece_arzobispado } = sanitizeObject(req.body, ['nombre', 'cargo']);
  if (!nombre) {
    return res.status(400).json({ error: 'El nombre es requerido' });
  }

  const [result] = await pool.query(
    'UPDATE contactos SET nombre=?, telefono=?, email=?, tipo=?, cargo=?, pertenece_arzobispado=? WHERE id=?',
    [nombre, telefono || null, email || null, tipo || 'religioso', cargo || null, pertenece_arzobispado ? 1 : 0, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.status(404).json({ error: 'Contacto no encontrado' });
  }

  res.json({ message: 'Contacto actualizado exitosamente' });
}));

router.delete('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { id } = req.params;
  await pool.query('DELETE FROM contactos WHERE id = ?', [id]);
  res.json({ message: 'Contacto eliminado exitosamente' });
}));

module.exports = router;
