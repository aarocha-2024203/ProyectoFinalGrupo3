import { Loan } from './loan.model.js';
import { Book } from '../books/book.model.js';

export const listar = async (req, res) => {
  try {
    const { estado, usuarioId } = req.query;
    const filter = {};
    if (estado) filter.estado = estado;
    if (usuarioId) filter.usuarioId = usuarioId;
    const loans = await Loan.find(filter).populate('libro', 'titulo autor').sort({ createdAt: -1 });
    res.json({ success: true, data: loans });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const misPrestamosp = async (req, res) => {
  try {
    const loans = await Loan.find({ usuarioId: req.user.id })
      .populate('libro', 'titulo autor portada')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: loans });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const obtener = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id).populate('libro');
    if (!loan) return res.status(404).json({ success: false, message: 'Préstamo no encontrado' });
    res.json({ success: true, data: loan });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const crear = async (req, res) => {
  try {
    const { libroId, diasPrestamo = 14 } = req.body;
    const book = await Book.findById(libroId);
    if (!book) return res.status(404).json({ success: false, message: 'Libro no encontrado' });
    if (!book.disponible || book.disponibles <= 0)
      return res.status(400).json({ success: false, message: 'Libro no disponible' });

    const fechaDevolucionEsperada = new Date();
    fechaDevolucionEsperada.setDate(fechaDevolucionEsperada.getDate() + diasPrestamo);

    const loan = await Loan.create({
      libro: libroId,
      usuarioId: req.user.id,
      usuarioNombre: req.user.name || req.user.email,
      fechaDevolucionEsperada,
      observaciones: req.body.observaciones,
    });

    book.disponibles -= 1;
    book.disponible = book.disponibles > 0;
    await book.save();

    res.status(201).json({ success: true, data: loan });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const renovar = async (req, res) => {
  try {
    const loan = await Loan.findById(req.params.id);
    if (!loan) return res.status(404).json({ success: false, message: 'Préstamo no encontrado' });
    if (loan.estado !== 'ACTIVO') return res.status(400).json({ success: false, message: 'Solo se pueden renovar préstamos activos' });
    if (loan.renovaciones >= 2) return res.status(400).json({ success: false, message: 'Máximo 2 renovaciones permitidas' });

    const dias = req.body.diasExtension || 7;
    loan.fechaDevolucionEsperada = new Date(loan.fechaDevolucionEsperada.getTime() + dias * 86400000);
    loan.renovaciones += 1;
    loan.estado = 'RENOVADO';
    await loan.save();
    res.json({ success: true, data: loan });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};
