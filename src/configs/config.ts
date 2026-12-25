import dotenv from 'dotenv';
import Joi from 'joi';
import { envConfig } from './env.config';

dotenv.config();

const env = Joi.attempt(process.env, envConfig, {
  abortEarly: false,
  allowUnknown: true,
});

export const config = {
  NODE_ENV: env.NODE_ENV,
  LOG_LEVEL: env.LOG_LEVEL,
  PORT: env.PORT,
  DB_HOST: env.DB_HOST,
  DB_PORT: env.DB_PORT,
  DB_USER: env.DB_USER,
  DB_PASSWORD: env.DB_PASSWORD,
  DB_NAME: env.DB_NAME,
  JWT_ACCESS_SECRET: env.JWT_ACCESS_SECRET,
  JWT_ACCESS_EXPIRY: env.JWT_ACCESS_EXPIRY,
  JWT_REFRESH_SECRET: env.JWT_REFRESH_SECRET,
  JWT_REFRESH_EXPIRY: env.JWT_REFRESH_EXPIRY,
  DEFAULT_LIMIT: env.DEFAULT_LIMIT,
  DEFAULT_OFFSET: env.DEFAULT_OFFSET,
  REDIS_HOST: env.REDIS_HOST,
  REDIS_PORT: env.REDIS_PORT,
  REDIS_PASSWORD: env.REDIS_PASSWORD,
  REDIS_REFRESH_EXPIRY: env.REDIS_REFRESH_EXPIRY,
};
