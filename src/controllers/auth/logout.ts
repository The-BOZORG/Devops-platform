import { Request, Response } from 'express';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { deleteTokenToCookie } from '@/libs/jwt';

export const logout = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    deleteTokenToCookie(res);

    res.status(200).json({
      success: true,
      message: 'logout successfully',
    });
  },
);
