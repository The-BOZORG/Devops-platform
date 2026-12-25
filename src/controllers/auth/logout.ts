import { Request, Response } from 'express';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { deleteTokenToCookie } from '@/libs/jwt';
import { deleteRefreshToken } from '@/libs/redis';

export const logout = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    deleteTokenToCookie(res);

    deleteRefreshToken(req.userId);

    res.status(200).json({
      success: true,
      message: 'logout successfully',
    });
  },
);
