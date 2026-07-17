import mongoose from 'mongoose';

const authorSchema = new mongoose.Schema({
  nombre:       { type: String, required: true, trim: true },
  biografia:    { type: String },
  nacionalidad: { type: String },
  activo:       { type: Boolean, default: true },
}, { timestamps: true });

export const Author = mongoose.model('Author', authorSchema);
