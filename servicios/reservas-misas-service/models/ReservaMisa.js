const pool = require('../config/database');

const ReservaMisa = {
  async obtenerTodas() {
    const [rows] = await pool.query(
      `SELECT rm.*, u.name as nombre_usuario, i.nombre as nombre_iglesia
       FROM reservas_misas rm
       LEFT JOIN users u ON rm.user_id = u.id
       LEFT JOIN ubicaciones i ON rm.iglesia_id = i.id
       ORDER BY rm.fecha DESC`
    );
    return rows;
  },

  async verificarDisponibilidad(iglesia_id, fecha) {
    const fechaObj = new Date(fecha);
    const hora = fechaObj.getHours();
    const [rows] = await pool.query(
      `SELECT * FROM reservas_misas 
       WHERE iglesia_id = ? AND DATE(fecha) = DATE(?) AND estado != 'cancelada'`,
      [iglesia_id, fecha]
    );
    return rows.length === 0;
  },

  async obtenerHorarioIglesia(iglesia_id) {
    const [rows] = await pool.query(
      `SELECT horario_inicio, horario_fin FROM ubicaciones WHERE id = ?`,
      [iglesia_id]
    );
    return rows[0] || null;
  },

  validarHora(fecha, horario) {
    if (!horario) return false;
    const fechaObj = new Date(fecha);
    const hora = fechaObj.getHours();
    const horaInicio = parseInt(horario.horario_inicio?.split(':')[0] || 8);
    const horaFin = parseInt(horario.horario_fin?.split(':')[0] || 20);
    return hora >= horaInicio && hora <= horaFin;
  },

  async crear(data) {
    const { iglesia_id, user_id, nombre_difunto, fecha, intencion, monto } = data;
    const [result] = await pool.query(
      `INSERT INTO reservas_misas (iglesia_id, user_id, nombre_difunto, fecha, intencion, monto, estado)
       VALUES (?, ?, ?, ?, ?, ?, 'pendiente')`,
      [iglesia_id, user_id, nombre_difunto, fecha, intencion, monto || 0]
    );
    return result.insertId;
  },

  async marcarPagado(id) {
    await pool.query(
      `UPDATE reservas_misas SET estado = 'pagada' WHERE id = ?`,
      [id]
    );
  },

  async obtenerPorId(id) {
    const [rows] = await pool.query(
      `SELECT rm.*, u.name as nombre_usuario, u.email as email_usuario, i.nombre as nombre_iglesia
       FROM reservas_misas rm
       LEFT JOIN users u ON rm.user_id = u.id
       LEFT JOIN ubicaciones i ON rm.iglesia_id = i.id
       WHERE rm.id = ?`,
      [id]
    );
    return rows[0] || null;
  },

  async actualizarEstado(id, estado) {
    await pool.query(
      `UPDATE reservas_misas SET estado = ? WHERE id = ?`,
      [estado, id]
    );
  }
};

module.exports = ReservaMisa;
