import * as Joi from 'joi';

export const envConfig = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production')
    .default('development'),

  LOG_LEVEL: Joi.string()
    .valid('error', 'warn', 'success', 'info', 'debug')
    .default('info'),

  PORT: Joi.number().port().default(3000),

  DB_HOST: Joi.string().required(),
  DB_PORT: Joi.number().port().default(5432),
  DB_USER: Joi.string().required(),
  DB_PASSWORD: Joi.string().required(),
  DB_NAME: Joi.string().required(),

  JWT_ACCESS_SECRET: Joi.string().required(),
  JWT_ACCESS_EXPIRY: Joi.string().required(),
  JWT_REFRESH_SECRET: Joi.string().required(),
  JWT_REFRESH_EXPIRY: Joi.string().required(),

  DEFAULT_LIMIT: Joi.number().default(5),
  DEFAULT_OFFSET: Joi.number().default(0),

  REDIS_HOST: Joi.string().required(),
  REDIS_PORT: Joi.number().port().default(6379),
  REDIS_PASSWORD: Joi.string().required(),

  REDIS_REFRESH_EXPIRY: Joi.number().default(604800).required(),
});
