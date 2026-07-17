import { Router } from 'express';
import { listar, misPrestamosp, obtener, crear, renovar } from './loan.controller.js';
import { validateJWT } from '../../middlewares/validate-jwt.js';

const router = Router();
router.get('/',          validateJWT, listar);
router.get('/mis-prestamos', validateJWT, misPrestamosp);
router.get('/:id',       validateJWT, obtener);
router.post('/',         validateJWT, crear);
router.put('/:id/renovar', validateJWT, renovar);
export default router;
