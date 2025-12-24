import cors from 'cors';
import express from 'express';
import helmet from 'helmet';

import { env } from './config/env';
import { logger } from './config/logger';
import { apiRouter } from './routes';

const app = express();

app.use(
  cors({
    origin: '*',
    credentials: true,
  }),
);

app.use(helmet());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
  });
});

app.use('/api', apiRouter);

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  logger.error('Unhandled error', err.message);
  res.status(500).json({ message: 'Beklenmedik bir hata oluştu.' });
});

export { app };


