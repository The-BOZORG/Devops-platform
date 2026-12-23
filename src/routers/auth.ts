import { Router } from 'express';
import { register } from '@/controllers/auth/register';

import { registerSchema } from '@/utils/schema';
import { validate } from '@/middlewares/validate';

const route = Router();

route.post('/register', validate(registerSchema), register);

export default route;
