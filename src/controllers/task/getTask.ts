import { Request, Response } from 'express';
import prisma from '@/configs/db.config';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { AppError } from '@/libs/error';

export const getTask = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const task = await prisma.task.findFirst({
      where: {
        id: String(req.params.id),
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
    });

    if (!task) throw new AppError(404, 'task not found');

    res.status(200).json({
      success: true,
      task,
    });
  },
);
