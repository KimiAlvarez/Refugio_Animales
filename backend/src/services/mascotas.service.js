import { randomUUID } from 'node:crypto';
import { obtenerSupabase } from '../config/supabase.js';
import { enteroNoNegativo, idPositivo, textoObligatorio } from '../utils/validaciones.js';

function errorApi(mensaje, statusCode) {
  const error = new Error(mensaje);
  error.statusCode = statusCode;
  return error;
}

function revisarCamposMascota(mascota) {
  const campos = [
    ['nombre', 'Nombre', 100],
    ['especie', 'Especie', 50],
    ['tamano', 'Tamaño', 30],
    ['estado_salud', 'Estado de salud', 2000]
  ];

  for (const [campo, etiqueta, maximo] of campos) {
    const error = textoObligatorio(mascota[campo], etiqueta, maximo);
    if (error) throw errorApi(error, 400);
  }

  const errorEdad = enteroNoNegativo(mascota.edad, 'Edad');
  if (errorEdad) throw errorApi(errorEdad, 400);
}

function validarImagenUrl(valor) {
  if (valor == null || valor === '') return null;
  if (typeof valor !== 'string' || valor.length > 2048) {
    throw errorApi('La URL de la imagen no es válida.', 400);
  }
  try {
    const url = new URL(valor.trim());
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      throw new Error('URL no permitida');
    }
    return url.toString();
  } catch {
    throw errorApi('La imagen debe tener una URL válida que comience con http:// o https://.', 400);
  }
}

function identificarImagen(buffer) {
  if (buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { extension: 'jpg', contentType: 'image/jpeg' };
  }
  if (buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return { extension: 'png', contentType: 'image/png' };
  }
  if (buffer.length >= 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP') {
    return { extension: 'webp', contentType: 'image/webp' };
  }
  throw errorApi('El archivo no parece ser una imagen JPG, PNG o WEBP válida.', 400);
}

async function subirImagenMascota(archivo) {
  if (!archivo) return null;

  const cliente = obtenerSupabase();
  const { extension, contentType } = identificarImagen(archivo.buffer);
  const ruta = `${randomUUID()}.${extension}`;
  const { error } = await cliente.storage.from('mascotas').upload(ruta, archivo.buffer, {
    contentType,
    upsert: false
  });

  if (error) throw errorApi('No se pudo subir la foto a Supabase Storage.', 502);
  const { data } = cliente.storage.from('mascotas').getPublicUrl(ruta);
  return { ruta, url: data.publicUrl };
}

export async function listarMascotas(buscar = '') {
  const cliente = obtenerSupabase();
  const termino = buscar.trim();

  const { data, error } = await cliente
    .from('mascotas')
    .select('*')
    .order('id_mascota', { ascending: false });

  if (error) throw error;
  if (!termino) return data;

  const terminoMinusculas = termino.toLowerCase();
  return data.filter((mascota) => {
    const nombre = mascota.nombre.toLowerCase();
    const especie = mascota.especie.toLowerCase();
    return nombre.includes(terminoMinusculas) || especie.includes(terminoMinusculas);
  });
}

export async function obtenerMascota(idRecibido) {
  const id = idPositivo(idRecibido);
  if (!id) throw errorApi('El identificador de la mascota no es válido.', 400);

  const { data, error } = await obtenerSupabase()
    .from('mascotas')
    .select('*')
    .eq('id_mascota', id)
    .maybeSingle();

  if (error) throw error;
  if (!data) throw errorApi('No se encontró la mascota solicitada.', 404);
  return data;
}

export async function registrarMascota(mascota, archivoImagen) {
  if (!mascota || typeof mascota !== 'object' || Array.isArray(mascota)) {
    throw errorApi('El cuerpo de la solicitud debe ser un objeto JSON.', 400);
  }

  revisarCamposMascota(mascota);
  const edad = Number(mascota.edad);
  const cliente = obtenerSupabase();
  const imagenSubida = await subirImagenMascota(archivoImagen);
  let imagenUrl;

  if (imagenSubida) {
    imagenUrl = imagenSubida.url;
  } else {
    imagenUrl = validarImagenUrl(mascota.imagen_url);
  }

  let resultado;
  try {
    resultado = await cliente
      .from('mascotas')
      .insert({
        nombre: mascota.nombre.trim(),
        especie: mascota.especie.trim(),
        edad,
        tamano: mascota.tamano.trim(),
        estado_salud: mascota.estado_salud.trim(),
        imagen_url: imagenUrl,
        adoptado: false
      })
      .select('*')
      .single();
  } catch (error) {
    if (imagenSubida) await cliente.storage.from('mascotas').remove([imagenSubida.ruta]);
    throw error;
  }

  if (resultado.error) {
    if (imagenSubida) await cliente.storage.from('mascotas').remove([imagenSubida.ruta]);
    throw resultado.error;
  }
  return resultado.data;
}

export async function actualizarImagenMascota(idRecibido, imagenUrl) {
  const id = idPositivo(idRecibido);
  if (!id) throw errorApi('El identificador de la mascota no es válido.', 400);

  const imagen = validarImagenUrl(imagenUrl);
  const { data, error } = await obtenerSupabase()
    .from('mascotas')
    .update({ imagen_url: imagen })
    .eq('id_mascota', id)
    .select('*')
    .maybeSingle();

  if (error) throw error;
  if (!data) throw errorApi('No se encontró la mascota solicitada.', 404);
  return data;
}
