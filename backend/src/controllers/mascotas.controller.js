import * as mascotasService from '../services/mascotas.service.js';

export async function listar(req, res) {
  const buscar = req.query.buscar || '';
  if (typeof buscar !== 'string' || buscar.length > 100) {
    return res.status(400).json({ mensaje: 'El parámetro buscar debe tener hasta 100 caracteres.' });
  }

  const mascotas = await mascotasService.listarMascotas(buscar);
  res.json(mascotas);
}

export async function obtenerPorId(req, res) {
  const mascota = await mascotasService.obtenerMascota(req.params.id);
  res.json(mascota);
}

export async function crear(req, res) {
  const mascota = await mascotasService.registrarMascota(req.body, req.file);
  res.status(201).json({ mensaje: 'Mascota registrada correctamente.', mascota });
}

export async function actualizarImagen(req, res) {
  const imagenUrl = req.body ? req.body.imagen_url : undefined;
  const mascota = await mascotasService.actualizarImagenMascota(req.params.id, imagenUrl);
  res.json({ mensaje: 'Imagen de la mascota actualizada correctamente.', mascota });
}
