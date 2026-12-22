import winston from 'winston';
import { config } from '@/configs/config';

export const logger = winston.createLogger({
  level: config.LOG_LEVEL || 'info',

  format: winston.format.combine(
    winston.format.timestamp({ format: 'HH:mm:ss' }),
    winston.format.colorize(),
    winston.format.printf(({ timestamp, level, message }) => {
      return `${timestamp} ${level.toUpperCase()} -> ${message}`;
    }),
  ),

  transports: [new winston.transports.Console()],

  silent: config.NODE_ENV === 'test',
});
