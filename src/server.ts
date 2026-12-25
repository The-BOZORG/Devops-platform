import app from './index';
import { config } from '@/configs/config';
import { connectDB, disconnectDB } from '@/configs/db.config';
import { logger } from '@/libs/logger';
import { connectRedis, disConnectRedis } from './configs/redis.config';

const startServer = async (): Promise<void> => {
  try {
    // DB connect
    await connectDB();

    // redis connect
    await connectRedis();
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
        // DB disconnect
        await disconnectDB();

        // redis disconnect
        await disConnectRedis();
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
