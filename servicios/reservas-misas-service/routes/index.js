const express = require('express');
const router = express.Router();
const ReservaMisa = require('../models/ReservaMisa');
const { autenticar, soloAdmin } = require('../../middleware/auth');
const { sanitizeObject } = require('../../middleware/sanitize');

router.get('/', autenticar, soloAdmin, async (req, res) => {
  try {
    const reservas = await ReservaMisa.obtenerTodas();
    res.json(reservas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener las reservas de misas' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { iglesia_id, user_id, nombre_difunto, fecha, intencion, monto } = sanitizeObject(req.body, ['nombre_difunto', 'intencion']);

    if (!iglesia_id || !user_id || !nombre_difunto || !fecha) {
      return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    const disponible = await ReservaMisa.verificarDisponibilidad(iglesia_id, fecha);
    if (!disponible) return res.status(400).json({ error: 'Ya hay una misa reservada en esa hora.' });

    const horario = await ReservaMisa.obtenerHorarioIglesia(iglesia_id);
    if (!ReservaMisa.validarHora(fecha, horario))
      return res.status(400).json({ error: 'La hora seleccionada está fuera del horario de la iglesia.' });

    const id = await ReservaMisa.crear({ iglesia_id, user_id, nombre_difunto, fecha, intencion, monto });
    res.json({ message: 'Reserva de misa creada correctamente', id });

  } catch (error) {
    console.error('Error al crear la reserva:', error);
    res.status(500).json({ error: 'Error al crear la reserva' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const reserva = await ReservaMisa.obtenerPorId(req.params.id);
    if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada' });
    res.json(reserva);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener la reserva' });
  }
});

router.put('/:id/pagar', autenticar, soloAdmin, async (req, res) => {
  try {
    await ReservaMisa.marcarPagado(req.params.id);
    res.json({ message: 'Pago confirmado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar el estado de pago' });
  }
});

router.put('/:id/estado', autenticar, soloAdmin, async (req, res) => {
  try {
    const { estado } = req.body;
    const validos = ['pendiente', 'pagada', 'cancelada'];
    if (!validos.includes(estado)) {
      return res.status(400).json({ error: 'Estado no válido' });
    }
    await ReservaMisa.actualizarEstado(req.params.id, estado);
    res.json({ message: `Reserva ${estado === 'cancelada' ? 'cancelada' : 'actualizada'} correctamente` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar la reserva' });
  }
});

module.exports = router;
