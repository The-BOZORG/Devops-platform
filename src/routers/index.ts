import { Router } from 'express';
const router = Router();

import authRouter from '@/routers/auth';

// health
router.get('/', (req, res) => {
  res.status(200).json({ status: 'OK', timeStamp: new Date().toISOString() });
});

router.use('/auth', authRouter);

export default router;
