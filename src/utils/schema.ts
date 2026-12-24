import Joi from 'joi';

export const registerSchema = Joi.object({
  username: Joi.string().trim().min(3).max(30).required().messages({
    'string.empty': 'username is required',
    'string.min': 'username must be at 3 char ',
    'string.max': 'username can not more than 30 char ',
    'any.required': 'username is required',
  }),

  email: Joi.string().trim().email().lowercase().required().messages({
    'string.empty': 'email is required',
    'string.email': 'enter valid email address',
    'any.required': 'email is required',
  }),

  password: Joi.string().min(3).required().messages({
    'string.empty': 'password is required',
    'string.min': 'password must be at 3 char ',
    'any.required': 'password is required',
  }),
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().email().lowercase().required().messages({
    'string.empty': 'email is required',
    'string.email': 'enter valid email address',
    'any.required': 'email is required',
  }),

  password: Joi.string().required().messages({
    'string.empty': 'password is required',
    'any.required': 'password is required',
  }),
});
