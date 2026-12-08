import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import routes from './routes/index.js';
import { notFound, errorConverter, errorHandler } from './middlewares/error.middleware.js';

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use('/api/v1', routes);

app.get('/health', (_req, res) => {
  res.status(200).json({ success: true, status: 'ok', uptime: process.uptime() });
});

app.use(notFound);
app.use(errorConverter);
app.use(errorHandler);

export default app;