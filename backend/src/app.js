import 'dotenv/config'; // ⚠️ SIEMPRE la primera línea
import express from 'express';
import cors from 'cors';
import contactRoutes from './routes/contact.routes.js';
import redirectRoutes from './routes/redirect.routes.js';

const app = express();

console.log('⚡ [INIT] Inicializando aplicación de Express...');

app.use(cors());
app.use(express.json());

// Health check
app.get('/', (req, res) => {
  res.status(200).json({ status: 'online', system: 'Avexly Backend Operational' });
});

app.use('/api/contact', contactRoutes);
app.use('/r', redirectRoutes);

export default app;