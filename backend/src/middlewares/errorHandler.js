export function manejarError(error, _req, res, _next) {
  if (res.headersSent) return;

  let status = 500;
  let mensaje = error.message;

  if (Number.isInteger(error.statusCode)) {
    status = error.statusCode;
  } else if (error.code === 'LIMIT_FILE_SIZE') {
    status = 413;
  } else if (error.code === 'LIMIT_FILE_COUNT' || error.code === 'LIMIT_UNEXPECTED_FILE') {
    status = 400;
  } else if (error.type === 'entity.parse.failed') {
    status = 400;
  } else if (error.type === 'entity.too.large') {
    status = 413;
  }

  if (status === 500) {
    mensaje = 'Ocurrió un error interno. Intenta nuevamente.';
    console.error(error);
  } else if (error.type === 'entity.parse.failed') {
    mensaje = 'El cuerpo de la solicitud no contiene JSON válido.';
  } else if (error.code === 'LIMIT_FILE_SIZE') {
    mensaje = 'La foto no puede superar los 5 MB.';
  } else if (error.type === 'entity.too.large') {
    mensaje = 'El cuerpo de la solicitud supera el tamaño permitido.';
  }

  res.status(status).json({ mensaje });
}
