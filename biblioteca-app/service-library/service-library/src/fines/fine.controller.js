import { Fine } from './fine.model.js';

export const listar = async (req, res) => {
  try {
    const { estado, usuarioId } = req.query;
    const filter = {};
    if (estado) filter.estado = estado;
    if (usuarioId) filter.usuarioId = usuarioId;
    const fines = await Fine.find(filter).populate('prestamo').sort({ createdAt: -1 });
    res.json({ success: true, data: fines });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const misMulras = async (req, res) => {
  try {
    const fines = await Fine.find({ usuarioId: req.user.id }).populate('prestamo').sort({ createdAt: -1 });
    res.json({ success: true, data: fines });
  } catch (e) { res.status(500).json({ success: false, message: e.message }); }
};

export const pagar = async (req, res) => {
  try {
    const fine = await Fine.findByIdAndUpdate(
      req.params.id,
      { estado: 'PAGADA', fechaPago: new Date() },
      { new: true }
    );
    if (!fine) return res.status(404).json({ success: false, message: 'Multa no encontrada' });
    res.json({ success: true, data: fine, message: 'Multa pagada exitosamente' });
  } catch (e) { res.status(400).json({ success: false, message: e.message }); }
};
