import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validationMiddleware } from '../middleware';
import { prisma } from '../config/database';
import { createNotFoundError } from '../middleware/errorHandler';

const router = Router();

const createUserSchema = z.object({
  email: z.string().email(),
  name: z.string().optional(),
});

const updateUserSchema = z.object({
  name: z.string().optional(),
});

// GET /users
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            documents: true,
            messages: true,
            personas: true,
          },
        },
      },
    });

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
});

// GET /users/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id as string },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
        _count: {
          select: {
            documents: true,
            messages: true,
            personas: true,
          },
        },
      },
    });

    if (!user) {
      throw createNotFoundError('User');
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

// POST /users
router.post('/', validationMiddleware(createUserSchema, 'body'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, name } = req.body as z.infer<typeof createUserSchema>;

    const user = await prisma.user.create({
      data: {
        email,
        name: name || null,
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

// PUT /users/:id
router.put('/:id', validationMiddleware(updateUserSchema, 'body'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name } = req.body as z.infer<typeof updateUserSchema>;

    const user = await prisma.user.update({
      where: { id: req.params.id as string },
      data: {
        name: name || null,
      },
      select: {
        id: true,
        email: true,
        name: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /users/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.user.delete({
      where: { id: req.params.id as string },
    });

    res.json({
      success: true,
      data: { message: 'User deleted successfully' },
    });
  } catch (error) {
    next(error);
  }
});

export { router as usersRouter };