import { Router } from 'express';
import * as mascotasController from '../controllers/mascotas.controller.js';
import { recibirImagenMascota } from '../middlewares/subirImagen.js';

const router = Router();

router.get('/', mascotasController.listar);
router.patch('/:id/imagen', mascotasController.actualizarImagen);
router.get('/:id', mascotasController.obtenerPorId);
router.post('/', recibirImagenMascota, mascotasController.crear);

export default router;
