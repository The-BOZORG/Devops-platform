import app from './index';
import { config } from '@/configs/config';
import { connectDB, disconnectDB } from '@/configs/db.config';

const startServer = async (): Promise<void> => {
  try {
    await connectDB();
  } catch (error) {
    console.error('Server connection failed:', error);
    process.exit(1);
  }
  const server = app.listen(config.PORT, () => {
    console.log(`Server running on http://localhost:${config.PORT}`);
  });

  const shutdown = async () => {
    console.log('Shutdown Server...');

    server.close(async () => {
      try {
        await disconnectDB();
        process.exit(0);
      } catch (error) {
        console.error('Server disconnect failed:', error);
        process.exit(1);
      }
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
};

startServer();
