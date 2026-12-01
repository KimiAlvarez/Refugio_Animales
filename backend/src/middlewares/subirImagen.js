import multer from 'multer';

const tiposPermitidos = new Set(['image/jpeg', 'image/png', 'image/webp']);

const carga = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter(_req, archivo, callback) {
    if (!tiposPermitidos.has(archivo.mimetype)) {
      const error = new Error('La foto debe ser JPG, PNG o WEBP.');
      error.statusCode = 400;
      return callback(error);
    }
    callback(null, true);
  }
});

export const recibirImagenMascota = carga.single('imagen');
