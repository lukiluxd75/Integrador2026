const express = require('express');
const router = express.Router();
const { autenticar, soloAdmin } = require('./auth');
const { asyncHandler } = require('../../servicios/middleware/robustez');
const pool = require('../config/database');

router.get('/', asyncHandler(async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM noticias ORDER BY fecha DESC');
  res.json(rows);
}));

router.get('/:id', asyncHandler(async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM noticias WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Noticia no encontrada' });
  res.json(rows[0]);
}));

router.post('/', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { titulo, resumen, contenido, url } = req.body;

  if (!titulo || !contenido) {
    return res.status(400).json({ error: 'Título y contenido son requeridos' });
  }

  const [result] = await pool.query(
    'INSERT INTO noticias (titulo, resumen, contenido, url) VALUES (?, ?, ?, ?)',
    [titulo, resumen || '', contenido, url || null]
  );

  res.status(201).json({
    id: result.insertId,
    message: 'Noticia creada exitosamente',
    titulo, resumen, contenido, url
  });
}));

router.put('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { titulo, resumen, contenido, url } = req.body;

  await pool.query(
    'UPDATE noticias SET titulo=?, resumen=?, contenido=?, url=? WHERE id=?',
    [titulo, resumen, contenido, url, req.params.id]
  );

  res.json({
    id: req.params.id,
    message: 'Noticia actualizada exitosamente',
    titulo, resumen, contenido, url
  });
}));

router.delete('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  await pool.query('DELETE FROM noticias WHERE id=?', [req.params.id]);
  res.json({ message: 'Noticia eliminada exitosamente' });
}));

module.exports = router;
