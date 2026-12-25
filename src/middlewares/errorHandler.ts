import { Request, Response, NextFunction } from 'express';
import { logger } from '@/libs/logger';
import { AppError } from '@/libs/error';

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let statusCode = 500;
  let message = 'Internal Server Error';

  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  }

  // jwt error
  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'token expired';
  }

  if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'token expired';
  }

  if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'token invalid';
  }

  // prisma error
  if (err.code === 'P2002') {
    statusCode = 409;
    message = 'data already exist';
  }

  if (err.code === 'P2025') {
    statusCode = 404;
    message = 'data not found';
  }

  // pg error
  if (err.code === '23505') {
    statusCode = 409;
    message = 'duplicate value';
  }

  logger.error(err.message);

  if (res.headersSent) return next(err);

  return res.status(statusCode).json({
    success: false,
    message: statusCode === 500 ? 'Internal Server Error' : message,
  });
};
