import { Router } from 'express';

import { createTask } from '@/controllers/task/createTask';
import { getAllTask } from '@/controllers/task/getAllTask';
import { getTask } from '@/controllers/task/getTask';
import { deleteTask } from '@/controllers/task/deleteTask';

import { authenticate } from '@/middlewares/authentication';
import { createTaskSchema } from '@/utils/schema';
import { validate } from '@/middlewares/validate';
import { globalRateLimiter } from '@/middlewares/rateLimiter';

const route = Router();

route.post(
  '/createTask',
  globalRateLimiter,
  authenticate,
  validate(createTaskSchema),
  createTask,
);
route.get('/getAllTask', globalRateLimiter, authenticate, getAllTask);
route.get('/getTask/:id', globalRateLimiter, authenticate, getTask);
route.get('/deleteTask/:id', authenticate, deleteTask);

export default route;
