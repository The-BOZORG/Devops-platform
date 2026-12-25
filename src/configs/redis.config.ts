import { createClient } from 'redis';
import { config } from './config';
import { logger } from '@/libs/logger';

export const client = createClient({
  socket: {
    host: config.REDIS_HOST || 'localhost',
    port: config.REDIS_PORT || '6379',
  },
  password: config.REDIS_PASSWORD,
});

client.on('error', (error) => {
  logger.error('redis error:', error);
});

client.on('ready', () => {
  logger.info('redis is ready');
});

client.on('reconnect', () => {
  logger.info('redis connect ended');
});

export async function connectRedis(): Promise<void> {
  try {
    if (!client.isOpen) {
      await client.connect();
    }
    logger.info('redis connect successfully');
  } catch (error) {
    logger.error('redis connect failed:', error);
    throw error;
  }
}

export async function disConnectRedis(): Promise<void> {
  try {
    if (client.isOpen) {
      await client.close();
    }
    logger.info('redis disconnect successfully');
  } catch (error) {
    logger.error('redis disconnect failed:', error);
    client.destroy();
  }
}
