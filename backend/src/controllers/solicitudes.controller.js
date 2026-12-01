import * as solicitudesService from '../services/solicitudes.service.js';

export async function listar(_req, res) {
  const solicitudes = await solicitudesService.listarSolicitudes();
  res.json(solicitudes);
}

export async function crear(req, res) {
  const solicitud = await solicitudesService.crearSolicitud(req.body);
  res.status(201).json({ mensaje: 'Solicitud de adopción registrada correctamente.', solicitud });
}

export async function actualizarEstado(req, res) {
  const solicitud = await solicitudesService.actualizarEstadoSolicitud(
    req.params.id,
    req.body ? req.body.estado_solicitud : undefined
  );
  res.json({ mensaje: 'Estado de la solicitud actualizado correctamente.', solicitud });
}
