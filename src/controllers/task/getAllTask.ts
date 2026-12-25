import { Request, Response } from 'express';
import prisma from '@/configs/db.config';
import { config } from '@/configs/config';
import { asyncHandler } from '@/middlewares/asyncHandler';

export const getAllTask = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const limit = parseInt(req.query.limit as string) || config.DEFAULT_LIMIT;
    const offset = parseInt(req.query.limit as string) || config.DEFAULT_OFFSET;

    const total = await prisma.task.count({
      where: {
        userId: req.userId,
      },
    });

    const user = await prisma.task.findMany({
      where: {
        userId: req.userId,
      },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        createdAt: true,
        updatedAt: true,
      },
      take: limit,
      skip: offset,
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.status(200).json({
      success: true,
      limit,
      offset,
      total,
      user,
    });
  },
);
