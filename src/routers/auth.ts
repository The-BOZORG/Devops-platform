import { Router } from 'express';
import { register } from '@/controllers/auth/register';
import { login } from '@/controllers/auth/login';
import { refresh } from '@/controllers/auth/refresh';
import { logout } from '@/controllers/auth/logout';

import { registerSchema, loginSchema } from '@/utils/schema';
import { validate } from '@/middlewares/validate';
import { authRateLimiter } from '@/middlewares/rateLimiter';

const route = Router();

route.post('/register', authRateLimiter, validate(registerSchema), register);
route.post('/login', authRateLimiter, validate(loginSchema), login);
route.post('/refresh', refresh);
route.post('/logout', logout);

export default route;
