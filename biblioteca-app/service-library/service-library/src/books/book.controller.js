import { Book } from './book.model.js';

export const listar = async (req, res) => {
  try {
    const { titulo, autor, categoria, disponible } = req.query;
    const filter = { activo: true };
    if (titulo) filter.titulo = { $regex: titulo, $options: 'i' };
    if (autor) filter.autor = autor;
    if (categoria) filter.categoria = categoria;
    if (disponible !== undefined) filter.disponible = disponible === 'true';

    const books = await Book.find(filter)
      .populate('autor', 'nombre')
      .populate('categoria', 'nombre')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: books, total: books.length });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const obtener = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id)
      .populate('autor', 'nombre')
      .populate('categoria', 'nombre');
    if (!book) return res.status(404).json({ success: false, message: 'Libro no encontrado' });
    res.json({ success: true, data: book });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const crear = async (req, res) => {
  try {
    const book = new Book(req.body);
    book.disponibles = book.cantidad;
    await book.save();
    res.status(201).json({ success: true, data: book });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const actualizar = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true })
      .populate('autor', 'nombre')
      .populate('categoria', 'nombre');
    if (!book) return res.status(404).json({ success: false, message: 'Libro no encontrado' });
    res.json({ success: true, data: book });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};

export const eliminar = async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, { activo: false });
    res.json({ success: true, message: 'Libro eliminado' });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const buscar = async (req, res) => {
  try {
    const { q } = req.query;
    const books = await Book.find({
      activo: true,
      $or: [
        { titulo: { $regex: q, $options: 'i' } },
        { descripcion: { $regex: q, $options: 'i' } },
      ]
    }).populate('autor', 'nombre').populate('categoria', 'nombre');
    res.json({ success: true, data: books });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};
