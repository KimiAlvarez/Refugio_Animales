import { Router } from 'express';
import * as solicitudesController from '../controllers/solicitudes.controller.js';

const router = Router();

router.get('/', solicitudesController.listar);
router.post('/', solicitudesController.crear);
router.patch('/:id/estado', solicitudesController.actualizarEstado);

export default router;
