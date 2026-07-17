import { Author } from './author.model.js';

export const listar = async (req, res) => {
  try {
    const authors = await Author.find({ activo: true }).sort({ nombre: 1 });
    res.json({ success: true, data: authors });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const obtener = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) return res.status(404).json({ success: false, message: 'Autor no encontrado' });
    res.json({ success: true, data: author });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const crear = async (req, res) => {
  try {
    const author = await Author.create(req.body);
    res.status(201).json({ success: true, data: author });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const actualizar = async (req, res) => {
  try {
    const author = await Author.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!author) return res.status(404).json({ success: false, message: 'Autor no encontrado' });
    res.json({ success: true, data: author });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const eliminar = async (req, res) => {
  try {
    await Author.findByIdAndUpdate(req.params.id, { activo: false });
    res.json({ success: true, message: 'Autor eliminado' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};
