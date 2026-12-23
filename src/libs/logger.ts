import winston from 'winston';
import { config } from '@/configs/config';

const { combine, timestamp, colorize, printf } = winston.format;

export const logger = winston.createLogger({
  level: config.LOG_LEVEL || 'info',

  transports: [
    new winston.transports.Console({
      format: combine(
        timestamp({ format: 'HH:mm:ss' }),
        printf(({ timestamp, level, message }) => {
          return `${timestamp} ${colorize().colorize(level, level.toUpperCase())} ❯❯❯❯ ${message}`;
        }),
      ),
    }),
  ],
});
