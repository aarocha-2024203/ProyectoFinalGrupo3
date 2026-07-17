import { Router } from 'express';
import { listar, registrar } from './return.controller.js';
import { validateJWT } from '../../middlewares/validate-jwt.js';

const router = Router();
router.get('/',  validateJWT, listar);
router.post('/', validateJWT, registrar);
export default router;
