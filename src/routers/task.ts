import { Router } from 'express';
import { createTask } from '@/controllers/task/createTask';
import { getAllTask } from '@/controllers/task/getAllTask';
import { getTask } from '@/controllers/task/getTask';

import { authenticate } from '@/middlewares/authentication';
import { validate } from '@/middlewares/validate';

const route = Router();

route.post('/createTask', authenticate, createTask);
route.get('/getAllTask', authenticate, getAllTask);
route.get('/getTask/:id', authenticate, getTask);

export default route;
