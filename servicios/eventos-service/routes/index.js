const express = require('express');
const pool = require('../config/database');
const router = express.Router();
const { autenticar, soloAdmin } = require('../../middleware/auth');
const { sanitizeObject } = require('../../middleware/sanitize');
const { asyncHandler } = require('../../middleware/robustez');

router.get('/', asyncHandler(async (req, res) => {
  const [events] = await pool.query('SELECT * FROM eventos ORDER BY fecha_inicio ASC');
  res.json(events);
}));

router.post('/', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { title, start, end, description, tipo, location, repeat } = sanitizeObject(req.body, ['title', 'description', 'location']);

  if (!title || !start) {
    return res.status(400).json({ error: 'Título y fecha de inicio son requeridos' });
  }

  const [result] = await pool.query(
    `INSERT INTO eventos (titulo, descripcion, fecha_inicio, fecha_fin, lugar, tipo, user_id, repetir)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [title, description || '', start, end || null, location || '', tipo || 'culto', 1, repeat || 'ninguna']
  );

  res.status(201).json({ id: result.insertId, message: 'Evento creado exitosamente', title, start, end });
}));

module.exports = router;
