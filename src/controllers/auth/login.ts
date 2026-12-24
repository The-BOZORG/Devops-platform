import { Request, Response } from 'express';
import prisma from '@/configs/db.config';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { comparePassword } from '@/libs/hashPassword';
import { accessToken, refreshToken, setTokenToCookie } from '@/libs/jwt';

export const login = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    const user = await prisma.user.findUniqueOrThrow({
      where: { email },
    });

    if (!user) {
      res.status(404).json({
        success: false,
        message: 'invalid email or password',
      });
      return;
    }

    const passValid = await comparePassword(password, user.password);

    if (!passValid) {
      res.status(401).json({
        success: false,
        message: 'invalid email or password',
      });
      return;
    }

    const access = accessToken({ userId: user.id });
    const refresh = refreshToken({ userId: user.id });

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
