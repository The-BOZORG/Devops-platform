import { Request, Response } from 'express';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { accessToken, verifyRefreshToken } from '@/libs/jwt';
import { AppError } from '@/libs/error';

export const refresh = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) throw new AppError(401, 'invalid refresh token');

    const jwtPayload = verifyRefreshToken(refreshToken);

    const newAccessToken = accessToken({ userId: jwtPayload.userId });

    res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  },
);
