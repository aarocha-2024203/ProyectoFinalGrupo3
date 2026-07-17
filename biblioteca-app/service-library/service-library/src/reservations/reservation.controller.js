import { Reservation } from './reservation.model.js';
import { Book } from '../books/book.model.js';

export const listar = async (req, res) => {
  try {
    const reservations = await Reservation.find().populate('libro', 'titulo autor').sort({ createdAt: -1 });
    res.json({ success: true, data: reservations });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const misReservaciones = async (req, res) => {
  try {
    const reservations = await Reservation.find({ usuarioId: req.user.id })
      .populate('libro', 'titulo portada')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: reservations });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const crear = async (req, res) => {
  try {
    const { libroId, observaciones } = req.body;
    const book = await Book.findById(libroId);
    if (!book) return res.status(404).json({ success: false, message: 'Libro no encontrado' });

    const existente = await Reservation.findOne({ libro: libroId, usuarioId: req.user.id, estado: 'PENDIENTE' });
    if (existente) return res.status(400).json({ success: false, message: 'Ya tienes una reservación activa para este libro' });

    const fechaExpiracion = new Date();
    fechaExpiracion.setDate(fechaExpiracion.getDate() + 3);

    const reservation = await Reservation.create({
      libro: libroId,
      usuarioId: req.user.id,
      usuarioNombre: req.user.name || req.user.email,
      fechaExpiracion,
      observaciones,
    });

    res.status(201).json({ success: true, data: reservation });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const cancelar = async (req, res) => {
  try {
    const reservation = await Reservation.findOneAndUpdate(
      { _id: req.params.id, usuarioId: req.user.id },
      { estado: 'CANCELADA' },
      { new: true }
    );
    if (!reservation) return res.status(404).json({ success: false, message: 'Reservación no encontrada' });
    res.json({ success: true, data: reservation });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const confirmar = async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id, { estado: 'CONFIRMADA' }, { new: true }
    );
    if (!reservation) return res.status(404).json({ success: false, message: 'Reservación no encontrada' });
    res.json({ success: true, data: reservation });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};
