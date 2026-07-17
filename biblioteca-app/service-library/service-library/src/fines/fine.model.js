import mongoose from 'mongoose';

const fineSchema = new mongoose.Schema({
  prestamo:   { type: mongoose.Schema.Types.ObjectId, ref: 'Loan', required: true },
  usuarioId:  { type: String, required: true },
  monto:      { type: Number, required: true, min: 0 },
  diasAtraso: { type: Number, default: 0 },
  motivo:     { type: String },
  estado:     { type: String, enum: ['PENDIENTE', 'PAGADA'], default: 'PENDIENTE' },
  fechaPago:  { type: Date },
}, { timestamps: true });

export const Fine = mongoose.model('Fine', fineSchema);
