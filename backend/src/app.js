import express from 'express';

import movieRoutes from './routes/movie.routes.js';
import { notFound, errorConverter, errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());

app.use('/movies', movieRoutes);

app.get('/health', (_req, res) => {
  res.status(200).json({ success: true, status: 'ok', uptime: process.uptime() });
});

app.use(notFound);
app.use(errorConverter);
app.use(errorHandler);

export default app;