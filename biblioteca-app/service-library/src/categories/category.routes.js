import { Router } from 'express';
import { listar, obtener, crear, actualizar, eliminar } from './category.controller.js';
import { validateJWT } from '../../middlewares/validate-jwt.js';

const router = Router();
router.get('/',       listar);
router.get('/:id',    obtener);
router.post('/',      validateJWT, crear);
router.put('/:id',    validateJWT, actualizar);
router.delete('/:id', validateJWT, eliminar);
export default router;
