import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  libro:        { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  usuarioId:    { type: String, required: true },
  usuarioNombre:{ type: String },
  fechaReserva: { type: Date, default: Date.now },
  fechaExpiracion: { type: Date },
  estado:       { type: String, enum: ['PENDIENTE', 'CONFIRMADA', 'CANCELADA', 'COMPLETADA'], default: 'PENDIENTE' },
  observaciones:{ type: String },
}, { timestamps: true });

export const Reservation = mongoose.model('Reservation', reservationSchema);
