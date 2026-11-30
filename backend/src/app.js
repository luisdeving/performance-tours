import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import {
  errorHandler,
  notFoundHandler,
} from './middlewares/error.middleware.js';
import apiRoutes from './routes/index.js';
import { AppError } from './utils/appError.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (
        !origin ||
        env.CORS_ORIGINS.includes('*') ||
        env.CORS_ORIGINS.includes(origin)
      ) {
        return callback(null, true);
      }
      return callback(
        new AppError(403, 'Origen no permitido por la política CORS.')
      );
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.use('/api', apiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
