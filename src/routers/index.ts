import { Router } from 'express';
const router = Router();

import authRouter from '@/routers/auth';
import taskRouter from '@/routers/task';

// health
router.get('/', (req, res) => {
  res.status(200).json({ status: 'OK', timeStamp: new Date().toISOString() });
});

router.use('/auth', authRouter);
router.use('/task', taskRouter);

export default router;
