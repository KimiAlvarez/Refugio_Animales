import { obtenerSupabase } from '../config/supabase.js';
import { correoValido, idPositivo, textoObligatorio } from '../utils/validaciones.js';

const estadosPermitidos = ['Pendiente', 'Aprobada', 'Rechazada'];

function errorApi(mensaje, statusCode) {
  const error = new Error(mensaje);
  error.statusCode = statusCode;
  return error;
}

function mapearErrorRpc(error) {
  if (error.code === 'P0002') {
    return errorApi('No se encontró la mascota o la solicitud indicada.', 404);
  }
  if (error.code === 'P0001' || error.code === '23505') {
    return errorApi(error.message || 'La operación entra en conflicto con el estado actual.', 409);
  }
  return error;
}

async function obtenerSolicitudConMascota(idSolicitud) {
  const { data, error } = await obtenerSupabase()
    .from('solicitudes')
    .select('*, mascotas (id_mascota, nombre, especie)')
    .eq('id_solicitud', idSolicitud)
    .single();

  if (error) throw error;
  return data;
}

export async function listarSolicitudes() {
  const { data, error } = await obtenerSupabase()
    .from('solicitudes')
    .select('*, mascotas (id_mascota, nombre, especie)')
    .order('fecha_solicitud', { ascending: false });

  if (error) throw error;
  return data;
}

export async function crearSolicitud(solicitud) {
  if (!solicitud || typeof solicitud !== 'object' || Array.isArray(solicitud)) {
    throw errorApi('El cuerpo de la solicitud debe ser un objeto JSON.', 400);
  }

  const idMascota = idPositivo(solicitud.id_mascota);
  if (!idMascota) throw errorApi('El identificador de la mascota no es válido.', 400);

  const campos = [
    ['nombre_solicitante', 'Nombre del solicitante', 100],
    ['correo', 'Correo electrónico', 150],
    ['telefono', 'Teléfono', 20]
  ];
  for (const [campo, etiqueta, maximo] of campos) {
    const error = textoObligatorio(solicitud[campo], etiqueta, maximo);
    if (error) throw errorApi(error, 400);
  }
  if (!correoValido(solicitud.correo)) {
    throw errorApi('El correo electrónico no tiene un formato válido.', 400);
  }

  const cliente = obtenerSupabase();
  const { data: idSolicitud, error } = await cliente.rpc('crear_solicitud_adopcion', {
    p_id_mascota: idMascota,
    p_nombre_solicitante: solicitud.nombre_solicitante.trim(),
    p_correo: solicitud.correo.trim(),
    p_telefono: solicitud.telefono.trim()
  });

  if (error) throw mapearErrorRpc(error);
  return obtenerSolicitudConMascota(idSolicitud);
}

export async function actualizarEstadoSolicitud(idRecibido, estado) {
  const id = idPositivo(idRecibido);
  if (!id) throw errorApi('El identificador de la solicitud no es válido.', 400);
  if (!estadosPermitidos.includes(estado)) {
    throw errorApi(`El estado debe ser uno de estos valores: ${estadosPermitidos.join(', ')}.`, 400);
  }

  const { data: idSolicitud, error } = await obtenerSupabase().rpc('actualizar_estado_solicitud', {
    p_id_solicitud: id,
    p_estado_solicitud: estado
  });

  if (error) throw mapearErrorRpc(error);
  return obtenerSolicitudConMascota(idSolicitud);
}
