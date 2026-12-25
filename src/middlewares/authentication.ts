import { Request, Response, NextFunction } from 'express';

import { AppError } from '@/libs/error';
import { verifyAccessToken } from '@/libs/jwt';

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer '))
    throw new AppError(401, 'access denied');

  const token = authHeader.split(' ')[1];

  if (!token) throw new AppError(401, 'access token is required');

  try {
    const payload = verifyAccessToken(token);

    req.userId = payload.userId;

    next();
  } catch (error) {
    next(new AppError(401, 'invalid or expire token'));
  }
};
