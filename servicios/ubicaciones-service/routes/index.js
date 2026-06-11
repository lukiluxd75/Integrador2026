const express = require('express');
const pool = require('../config/database');
const router = express.Router();
const { autenticar, soloAdmin } = require('../../middleware/auth');
const { sanitizeObject } = require('../../middleware/sanitize');
const { asyncHandler, validarNumero } = require('../../middleware/robustez');

router.get('/', asyncHandler(async (req, res) => {
  const [ubicaciones] = await pool.query('SELECT * FROM ubicaciones ORDER BY created_at DESC');
  res.json(ubicaciones);
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const [ubicaciones] = await pool.query('SELECT * FROM ubicaciones WHERE id = ?', [req.params.id]);
  if (ubicaciones.length === 0) return res.status(404).json({ error: 'Ubicación no encontrada' });
  res.json(ubicaciones[0]);
}));

router.post('/', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { nombre, direccion, latitud, longitud, tipo, descripcion, telefono, horario_inicio, horario_fin } = sanitizeObject(req.body, ['nombre', 'direccion', 'descripcion']);

  if (!nombre || !latitud || !longitud) {
    return res.status(400).json({ error: 'Nombre, latitud y longitud son requeridos' });
  }

  const lat = validarNumero(latitud, 'latitud');
  const lng = validarNumero(longitud, 'longitud');

  const [result] = await pool.query(
    `INSERT INTO ubicaciones 
     (nombre, direccion, latitud, longitud, tipo, descripcion, telefono, horario_inicio, horario_fin) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [nombre, direccion, lat, lng, tipo || 'Otro', descripcion, telefono, horario_inicio, horario_fin]
  );

  res.status(201).json({ id: result.insertId, message: 'Ubicación creada exitosamente' });
}));

router.put('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { nombre, direccion, latitud, longitud, tipo, descripcion, telefono, horario_inicio, horario_fin } = sanitizeObject(req.body, ['nombre', 'direccion', 'descripcion']);

  const lat = latitud ? validarNumero(latitud, 'latitud') : undefined;
  const lng = longitud ? validarNumero(longitud, 'longitud') : undefined;

  const [result] = await pool.query(
    `UPDATE ubicaciones 
     SET nombre=?, direccion=?, latitud=?, longitud=?, tipo=?, descripcion=?, telefono=?, horario_inicio=?, horario_fin=? 
     WHERE id=?`,
    [nombre, direccion, lat ?? latitud, lng ?? longitud, tipo, descripcion, telefono, horario_inicio, horario_fin, req.params.id]
  );

  if (result.affectedRows === 0) return res.status(404).json({ error: 'Ubicación no encontrada' });
  res.json({ message: 'Ubicación actualizada exitosamente' });
}));

router.delete('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const [result] = await pool.query('DELETE FROM ubicaciones WHERE id = ?', [req.params.id]);
  if (result.affectedRows === 0) return res.status(404).json({ error: 'Ubicación no encontrada' });
  res.json({ message: 'Ubicación eliminada exitosamente' });
}));

module.exports = router;
