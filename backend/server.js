import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mascotasRoutes from './src/routes/mascotas.routes.js';
import solicitudesRoutes from './src/routes/solicitudes.routes.js';
import { estaSupabaseConfigurado } from './src/config/supabase.js';
import { manejarError } from './src/middlewares/errorHandler.js';

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json({ limit: '100kb' }));

app.get('/', (_req, res) => {
  res.json({ mensaje: 'API de Huellitas PUCE funcionando.' });
});

app.get('/health', (_req, res) => {
  res.json({
    estado: 'activo',
    baseDeDatos: estaSupabaseConfigurado() ? 'configurada' : 'sin configurar'
  });
});

app.use('/mascotas', mascotasRoutes);
app.use('/solicitudes', solicitudesRoutes);

app.use((_req, res) => {
  res.status(404).json({ mensaje: 'La ruta solicitada no existe.' });
});

app.use(manejarError);

app.listen(port, () => {
  console.log(`API de Huellitas PUCE disponible en http://localhost:${port}`);
  if (!estaSupabaseConfigurado()) {
    console.warn('Supabase no está configurado. Las rutas de datos responderán con 503.');
  }
});
