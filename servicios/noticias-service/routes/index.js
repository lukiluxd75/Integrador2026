const express = require('express');
const pool = require('../config/database');
const router = express.Router();
const { autenticar, soloAdmin } = require('../../middleware/auth');
const { sanitizeObject } = require('../../middleware/sanitize');
const { asyncHandler } = require('../../middleware/robustez');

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
  const { titulo, resumen, contenido, url } = sanitizeObject(req.body, ['titulo', 'resumen', 'contenido']);

  if (!titulo || !contenido) {
    return res.status(400).json({ error: 'Título y contenido son requeridos' });
  }

  const [result] = await pool.query(
    'INSERT INTO noticias (titulo, resumen, contenido, url) VALUES (?, ?, ?, ?)',
    [titulo, resumen || '', contenido, url || null]
  );

  res.status(201).json({ id: result.insertId, message: 'Noticia creada exitosamente', titulo, resumen, contenido, url });
}));

router.put('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const { titulo, resumen, contenido, url } = sanitizeObject(req.body, ['titulo', 'resumen', 'contenido']);

  await pool.query(
    'UPDATE noticias SET titulo=?, resumen=?, contenido=?, url=? WHERE id=?',
    [titulo, resumen, contenido, url, req.params.id]
  );

  res.json({ id: req.params.id, message: 'Noticia actualizada exitosamente', titulo, resumen, contenido, url });
}));

router.delete('/:id', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  await pool.query('DELETE FROM noticias WHERE id=?', [req.params.id]);
  res.json({ message: 'Noticia eliminada exitosamente' });
}));

router.get('/:id/comentarios', asyncHandler(async (req, res) => {
  const [rows] = await pool.query(
    `SELECT c.*, u.name as usuario_nombre
     FROM comentarios c
     LEFT JOIN users u ON c.user_id = u.id
     WHERE c.noticia_id = ?
     ORDER BY c.fecha_creacion DESC`,
    [req.params.id]
  );
  res.json(rows);
}));

router.post('/:id/comentarios', asyncHandler(async (req, res) => {
  const { user_id, contenido } = sanitizeObject(req.body, ['contenido']);
  if (!contenido) {
    return res.status(400).json({ error: 'El contenido es requerido' });
  }

  const [result] = await pool.query(
    'INSERT INTO comentarios (noticia_id, user_id, contenido) VALUES (?, ?, ?)',
    [req.params.id, user_id, contenido]
  );

  res.status(201).json({ id: result.insertId, message: 'Comentario agregado' });
}));

router.delete('/comentarios/:id', asyncHandler(async (req, res) => {
  await pool.query('DELETE FROM comentarios WHERE id = ?', [req.params.id]);
  res.json({ message: 'Comentario eliminado' });
}));

module.exports = router;
