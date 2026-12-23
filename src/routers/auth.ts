import { Router } from 'express';
import { register } from '@/controllers/auth/register';

const route = Router();

route.post('/register', register);

export default route;
