const express = require('express');
const router = express.Router();
const ReservaMisa = require('../models/ReservaMisa');
const { autenticar, soloAdmin } = require('./auth');
const { asyncHandler, validarNumero } = require('../../servicios/middleware/robustez');

router.get('/', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  const reservas = await ReservaMisa.obtenerTodas();
  res.json(reservas);
}));

router.post('/', asyncHandler(async (req, res) => {
  const { iglesia_id, user_id, nombre_difunto, fecha, intencion, monto } = req.body;

  if (!iglesia_id || !user_id || !nombre_difunto || !fecha) {
    return res.status(400).json({ error: 'Faltan datos obligatorios' });
  }

  if (monto) validarNumero(monto, 'monto');

  const disponible = await ReservaMisa.verificarDisponibilidad(iglesia_id, fecha);
  if (!disponible) return res.status(400).json({ error: 'Ya hay una misa reservada en esa hora.' });

  const horario = await ReservaMisa.obtenerHorarioIglesia(iglesia_id);
  if (!ReservaMisa.validarHora(fecha, horario))
    return res.status(400).json({ error: 'La hora seleccionada está fuera del horario de la iglesia.' });

  const id = await ReservaMisa.crear({ iglesia_id, user_id, nombre_difunto, fecha, intencion, monto });
  res.json({ message: 'Reserva de misa creada correctamente', id });
}));

router.put('/:id/pagar', autenticar, soloAdmin, asyncHandler(async (req, res) => {
  await ReservaMisa.marcarPagado(req.params.id);
  res.json({ message: 'Pago confirmado' });
}));

module.exports = router;
