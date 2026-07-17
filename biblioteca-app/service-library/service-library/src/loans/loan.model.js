import mongoose from 'mongoose';

const loanSchema = new mongoose.Schema({
  libro:                { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  usuarioId:            { type: String, required: true },
  usuarioNombre:        { type: String },
  fechaPrestamo:        { type: Date, default: Date.now },
  fechaDevolucionEsperada: { type: Date, required: true },
  fechaDevolucionReal:  { type: Date },
  estado:               { type: String, enum: ['ACTIVO', 'DEVUELTO', 'VENCIDO', 'RENOVADO'], default: 'ACTIVO' },
  renovaciones:         { type: Number, default: 0 },
  observaciones:        { type: String },
}, { timestamps: true });

export const Loan = mongoose.model('Loan', loanSchema);
