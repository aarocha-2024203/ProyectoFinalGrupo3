import { Router } from 'express';
import { listar, obtener, crear, actualizar, eliminar, buscar } from './book.controller.js';
import { validateJWT } from '../../middlewares/validate-jwt.js';

const router = Router();
router.get('/search',  buscar);
router.get('/',        listar);
router.get('/:id',     obtener);
router.post('/',       validateJWT, crear);
router.put('/:id',     validateJWT, actualizar);
router.delete('/:id',  validateJWT, eliminar);
export default router;
