import { Request, Response } from 'express';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { accessToken, verifyRefreshToken } from '@/libs/jwt';
import { AppError } from '@/libs/error';
import { getRefreshToken } from '@/libs/redis';

export const refresh = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) throw new AppError(401, 'invalid refresh token');

    const jwtPayload = verifyRefreshToken(refreshToken);

    const storeToken = await getRefreshToken(jwtPayload.userId);

    if (storeToken || storeToken !== refreshToken)
      throw new AppError(401, 'invalid refresh token');

    const newAccessToken = accessToken({ userId: jwtPayload.userId });

    res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  },
);
