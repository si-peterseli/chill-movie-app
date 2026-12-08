import express from 'express';

import movieRoutes from './routes/movie.routes.js';

const app = express();

app.use(express.json());

app.use('/movies', movieRoutes);

app.get('/health', (_req, res) => {
  res.status(200).json({ success: true, status: 'ok', uptime: process.uptime() });
});

export default app;