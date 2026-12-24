import { Router } from 'express';
import { register } from '@/controllers/auth/register';
import { login } from '@/controllers/auth/login';
import { refresh } from '@/controllers/auth/refresh';

import { registerSchema, loginSchema } from '@/utils/schema';
import { validate } from '@/middlewares/validate';

const route = Router();

route.post('/register', validate(registerSchema), register);
route.post('/login', validate(loginSchema), login);
route.post('/refresh', refresh);

export default route;
