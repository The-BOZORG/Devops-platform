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
  WHITELISTED_EMAIL: env.WHITELISTED_EMAIL,
};
