import { Request, Response } from 'express';
import prisma from '@/configs/db.config';
import { asyncHandler } from '@/middlewares/asyncHandler';
import { AppError } from '@/libs/error';

export const deleteTask = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const task = await prisma.task.deleteMany({
      where: {
        id: String(req.params.id),
        userId: req.userId,
      },
    });

    if (task.count === 0) throw new AppError(404, 'task not found');

    res.status(200).json({
      success: true,
      message: 'task delete successfully',
    });
  },
);
