import { Request, Response } from 'express';
import { logger } from '@/libs/logger';
import prisma from '@/configs/db.config';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { hashPassword } from '@/libs/hashPassword';
import { accessToken, refreshToken, setTokenToCookie } from '@/libs/jwt';
import { saveRefreshToken } from '@/libs/redis';

export const register = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { username, email, password } = req.body;

    const hashPass = await hashPassword(password);

    const newUser = await prisma.user.create({
      data: {
        username,
        email,
        password: hashPass,
      },
      select: {
        id: true,
        username: true,
        email: true,
        createdAt: true,
      },
    });

    //make access and refresh token
    const access = accessToken({ userId: newUser.id });
    const refresh = refreshToken({ userId: newUser.id });

    //refresh token save in redis
    await saveRefreshToken(newUser.id, refresh);

    //set refresh token in cookie
    setTokenToCookie(res, refresh);

    logger.info(`new user register: ${newUser.id}`);

    res.status(201).json({
      success: true,
      message: 'register success',
      user: newUser,
      accessToken: access,
    });
  },
);
