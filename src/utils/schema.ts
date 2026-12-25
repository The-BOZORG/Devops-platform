import Joi from 'joi';
import { describe } from 'vitest';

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

export const createTaskSchema = Joi.object({
  title: Joi.string().trim().min(3).max(50).required().messages({
    'string.empty': 'title is required',
    'string.min': 'title must be at 3 char ',
    'string.max': 'title can not more than 50 char ',
    'any.required': 'title is required',
  }),

  description: Joi.string().trim().max(100).required().messages({
    'string.empty': 'description is required',
    'string.max': 'description can not more than 100 char ',
    'any.required': 'description is required',
  }),

  status: Joi.string()
    .valid('TODO', 'IN_PROGRESS', 'COMPLETE')
    .default('TODO')
    .messages({
      'any.only': 'status must be TODO.IN_PROGRESS or cCOMPLETE',
    }),
});
