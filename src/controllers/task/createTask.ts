import { Request, Response } from 'express';
import prisma from '@/configs/db.config';
import { asyncHandler } from '@/middlewares/asyncHandler';

export const createTask = asyncHandler(
  async (req: Request, res: Response): Promise<void> => {
    const { title, description, status } = req.body;

    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        status,
        userId: req.userId,
      },
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        createdAt: true,
      },
    });

    res.status(201).json({
      success: true,
      message: 'create task success',
      date: newTask,
    });
  },
);
