import { Router } from 'express';
import { listar, misMulras, pagar } from './fine.controller.js';
import { validateJWT } from '../../middlewares/validate-jwt.js';

const router = Router();
router.get('/',           validateJWT, listar);
router.get('/mis-multas', validateJWT, misMulras);
router.put('/:id/pagar',  validateJWT, pagar);
export default router;
