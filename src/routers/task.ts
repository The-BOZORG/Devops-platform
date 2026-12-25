import { Router } from 'express';
import { createTask } from '@/controllers/task/createTask';

import { authenticate } from '@/middlewares/authentication';
import { validate } from '@/middlewares/validate';

const route = Router();

route.post('/createTask', authenticate, createTask);

export default route;
