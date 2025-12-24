import { env } from './config/env';
import { logger } from './config/logger';
import { app } from './app';

const port = Number(env.PORT);

app.listen(port, () => {
  logger.info(`🚀 Backend listening on http://localhost:${port}`);
});


