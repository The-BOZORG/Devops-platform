import { Request, Response } from 'express';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { accessToken, verifyRefreshToken } from '@/libs/jwt';

export const refresh = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      res.status(401).json({
        success: false,
        message: 'invalid refresh token',
      });
      return;
    }

    const jwtPayload = verifyRefreshToken(refreshToken);

    const newAccessToken = accessToken({ userId: jwtPayload.userId });

    res.status(200).json({
      success: true,
      accessToken: newAccessToken,
    });
  },
);
