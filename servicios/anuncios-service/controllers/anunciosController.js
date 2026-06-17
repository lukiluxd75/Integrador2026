const pool = require('../config/database');
const { sanitizeObject } = require('../../middleware/sanitize');

exports.crearAnuncio = async (req, res) => {
  try {
    const { titulo, mensaje, tipo, fecha_expiracion } = sanitizeObject(req.body, ['titulo', 'mensaje']);

    const [result] = await pool.query(
      `INSERT INTO anuncios (titulo, mensaje, tipo, fecha_expiracion) 
       VALUES (?, ?, ?, ?)`,
      [titulo, mensaje, tipo || 'recordatorio', fecha_expiracion || null]
    );

    res.status(201).json({ message: 'Anuncio creado con éxito', id: result.insertId });
  } catch (error) {
    console.error('Error al crear el anuncio:', error);
    res.status(500).json({ error: 'Error al crear el anuncio' });
  }
};

exports.obtenerAnuncios = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM anuncios WHERE estado = 'activo' ORDER BY fecha_creacion DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener los anuncios:', error);
    res.status(500).json({ error: 'Error al obtener los anuncios' });
  }
};

exports.desactivarAnuncio = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(`UPDATE anuncios SET estado = 'inactivo' WHERE id = ?`, [id]);
    res.json({ message: 'Anuncio desactivado' });
  } catch (error) {
    console.error('Error al desactivar el anuncio:', error);
    res.status(500).json({ error: 'Error al desactivar el anuncio' });
  }
};

exports.eliminarAnuncio = async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query(`DELETE FROM anuncios WHERE id = ?`, [id]);
    res.json({ message: 'Anuncio eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar el anuncio:', error);
    res.status(500).json({ error: 'Error al eliminar el anuncio' });
  }
};

exports.obtenerTodosAnuncios = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM anuncios ORDER BY fecha_creacion DESC`
    );
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener todos los anuncios:', error);
    res.status(500).json({ error: 'Error al obtener los anuncios' });
  }
};

exports.actualizarAnuncio = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, mensaje, tipo, fecha_expiracion, estado } = sanitizeObject(req.body, ['titulo', 'mensaje']);
    await pool.query(
      `UPDATE anuncios SET titulo=?, mensaje=?, tipo=?, fecha_expiracion=?, estado=? WHERE id=?`,
      [titulo, mensaje, tipo || 'recordatorio', fecha_expiracion, estado, id]
    );
    res.json({ message: 'Anuncio actualizado correctamente' });
  } catch (error) {
    console.error('Error al actualizar el anuncio:', error);
    res.status(500).json({ error: 'Error al actualizar el anuncio' });
  }
};
