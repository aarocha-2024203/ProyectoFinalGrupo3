import { Return } from './return.model.js';
import { Loan } from '../loans/loan.model.js';
import { Book } from '../books/book.model.js';
import { Fine } from '../fines/fine.model.js';

export const listar = async (req, res) => {
  try {
    const returns = await Return.find().populate('prestamo').populate('libro', 'titulo').sort({ createdAt: -1 });
    res.json({ success: true, data: returns });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const registrar = async (req, res) => {
  try {
    const { prestamoId, condicion, observaciones } = req.body;

    const loan = await Loan.findById(prestamoId).populate('libro');
    if (!loan) return res.status(404).json({ success: false, message: 'Préstamo no encontrado' });
    if (loan.estado === 'DEVUELTO') return res.status(400).json({ success: false, message: 'Este préstamo ya fue devuelto' });

    const ahora = new Date();
    let multa = 0;

    // Calcular multa por días de atraso (Q5 por día)
    if (ahora > loan.fechaDevolucionEsperada) {
      const diasAtraso = Math.ceil((ahora - loan.fechaDevolucionEsperada) / 86400000);
      multa = diasAtraso * 5;
      await Fine.create({
        prestamo: loan._id,
        usuarioId: loan.usuarioId,
        monto: multa,
        diasAtraso,
        motivo: `Devolución tardía - ${diasAtraso} día(s) de atraso`,
      });
    }

    // Registrar devolución
    const devolucion = await Return.create({
      prestamo: loan._id,
      libro: loan.libro._id,
      usuarioId: loan.usuarioId,
      fechaDevolucion: ahora,
      condicion: condicion || 'BUENO',
      observaciones,
      multa,
    });

    // Actualizar préstamo
    loan.estado = 'DEVUELTO';
    loan.fechaDevolucionReal = ahora;
    await loan.save();

    // Devolver libro al inventario
    const book = await Book.findById(loan.libro._id);
    if (book) {
      book.disponibles += 1;
      book.disponible = true;
      await book.save();
    }

    res.status(201).json({ success: true, data: devolucion, multa });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};
