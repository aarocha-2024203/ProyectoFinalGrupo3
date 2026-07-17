import { Category } from './category.model.js';

export const listar = async (req, res) => {
  try {
    const categorias = await Category.find({ activo: true }).sort({ nombre: 1 });
    res.json({ success: true, data: categorias });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const obtener = async (req, res) => {
  try {
    const cat = await Category.findById(req.params.id);
    if (!cat) return res.status(404).json({ success: false, message: 'Categoría no encontrada' });
    res.json({ success: true, data: cat });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const crear = async (req, res) => {
  try {
    const cat = await Category.create(req.body);
    res.status(201).json({ success: true, data: cat });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const actualizar = async (req, res) => {
  try {
    const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cat) return res.status(404).json({ success: false, message: 'Categoría no encontrada' });
    res.json({ success: true, data: cat });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const eliminar = async (req, res) => {
  try {
    await Category.findByIdAndUpdate(req.params.id, { activo: false });
    res.json({ success: true, message: 'Categoría eliminada' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};
