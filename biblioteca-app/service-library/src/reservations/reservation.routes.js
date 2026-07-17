import { Router } from 'express';
import { listar, misReservaciones, crear, cancelar, confirmar } from './reservation.controller.js';
import { validateJWT } from '../../middlewares/validate-jwt.js';

const router = Router();
router.get('/',               validateJWT, listar);
router.get('/mis-reservaciones', validateJWT, misReservaciones);
router.post('/',              validateJWT, crear);
router.put('/:id/cancelar',   validateJWT, cancelar);
router.put('/:id/confirmar',  validateJWT, confirmar);
export default router;
