import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validationMiddleware } from '../middleware';
import { prisma } from '../config/database';
import { createNotFoundError } from '../middleware/errorHandler';

const router = Router();

const createMessageSchema = z.object({
  content: z.string().min(1),
  role: z.enum(['USER', 'ASSISTANT']),
  userId: z.string().cuid(),
  personaId: z.string().cuid().optional(),
});

const updateMessageSchema = z.object({
  content: z.string().min(1).optional(),
  role: z.enum(['USER', 'ASSISTANT']).optional(),
});

// GET /messages
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId, personaId } = req.query;
    
    const messages = await prisma.message.findMany({
      where: {
        userId: userId ? String(userId) : undefined,
        personaId: personaId ? String(personaId) : undefined,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        persona: {
          select: {
            id: true,
            name: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    res.json({
      success: true,
      data: messages,
    });
  } catch (error) {
    next(error);
  }
});

// GET /messages/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const message = await prisma.message.findUnique({
      where: { id: req.params.id as string },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        persona: {
          select: {
            id: true,
            name: true,
            description: true,
          },
        },
      },
    });

    if (!message) {
      throw createNotFoundError('Message');
    }

    res.json({
      success: true,
      data: message,
    });
  } catch (error) {
    next(error);
  }
});

// POST /messages
router.post('/', validationMiddleware(createMessageSchema, 'body'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { content, role, userId, personaId } = req.body as z.infer<typeof createMessageSchema>;

    const message = await prisma.message.create({
      data: {
        content,
        role,
        userId,
        personaId,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        persona: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      data: message,
    });
  } catch (error) {
    next(error);
  }
});

// PUT /messages/:id
router.put('/:id', validationMiddleware(updateMessageSchema, 'body'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { content, role } = req.body as z.infer<typeof updateMessageSchema>;

    const message = await prisma.message.update({
      where: { id: req.params.id as string },
      data: {
        content: content || undefined,
        role: role || undefined,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        persona: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    res.json({
      success: true,
      data: message,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /messages/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.message.delete({
      where: { id: req.params.id as string },
    });

    res.json({
      success: true,
      data: { message: 'Message deleted successfully' },
    });
  } catch (error) {
    next(error);
  }
});

export { router as messagesRouter };