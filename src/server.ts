import app from './index';
import { config } from '@/configs/config';
import { connectDB, disconnectDB } from '@/configs/db.config';
import { logger } from '@/libs/logger';

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
  } catch (error) {
    logger.error('Server connection failed:', error);
    process.exit(1);
  }
  const server = app.listen(config.PORT, () => {
    logger.info(`Server running on http://localhost:${config.PORT}`);
  });

  const shutdown = async () => {
    logger.info('Shutdown Server...');

    server.close(async () => {
      try {
        await disconnectDB();
        process.exit(0);
      } catch (error) {
        logger.error('Server disconnect failed:', error);
        process.exit(1);
      }
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
};

startServer();
