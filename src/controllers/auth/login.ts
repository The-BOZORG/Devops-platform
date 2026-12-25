import { Request, Response } from 'express';
import prisma from '@/configs/db.config';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { comparePassword } from '@/libs/hashPassword';
import { accessToken, refreshToken, setTokenToCookie } from '@/libs/jwt';
import { AppError } from '@/libs/error';
import { saveRefreshToken } from '@/libs/redis';

export const login = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    const user = await prisma.user.findUniqueOrThrow({
      where: { email },
    });

    if (!user) throw new AppError(404, 'invalid email or password');

    const passValid = await comparePassword(password, user.password);

    if (!passValid) throw new AppError(401, 'invalid email or password');

    //make access and refresh token
    const access = accessToken({ userId: user.id });
    const refresh = refreshToken({ userId: user.id });

    //save refresh token to redis
    await saveRefreshToken(user.id, refresh);

    //set refresh token to cookie
    setTokenToCookie(res, refresh);

    res.status(200).json({
      success: true,
      message: 'login success',
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
      accessToken: access,
    });
  },
);
