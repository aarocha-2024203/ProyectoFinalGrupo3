import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  titulo:      { type: String, required: true, trim: true },
  autor:       { type: mongoose.Schema.Types.ObjectId, ref: 'Author', required: true },
  categoria:   { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  isbn:        { type: String, unique: true, sparse: true },
  anio:        { type: Number },
  descripcion: { type: String },
  portada:     { type: String },
  cantidad:    { type: Number, default: 1, min: 0 },
  disponibles: { type: Number, default: 1, min: 0 },
  disponible:  { type: Boolean, default: true },
  activo:      { type: Boolean, default: true },
}, { timestamps: true });

bookSchema.pre('save', function(next) {
  this.disponible = this.disponibles > 0;
  next();
});

export const Book = mongoose.model('Book', bookSchema);
