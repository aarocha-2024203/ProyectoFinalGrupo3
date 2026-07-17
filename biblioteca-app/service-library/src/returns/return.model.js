import mongoose from 'mongoose';

const returnSchema = new mongoose.Schema({
  prestamo:       { type: mongoose.Schema.Types.ObjectId, ref: 'Loan', required: true },
  libro:          { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  usuarioId:      { type: String, required: true },
  fechaDevolucion:{ type: Date, default: Date.now },
  condicion:      { type: String, enum: ['BUENO', 'REGULAR', 'MALO'], default: 'BUENO' },
  observaciones:  { type: String },
  multa:          { type: Number, default: 0 },
}, { timestamps: true });

export const Return = mongoose.model('Return', returnSchema);
