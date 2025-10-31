import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validationMiddleware } from '../middleware';
import { prisma } from '../config/database';
import { createNotFoundError } from '../middleware/errorHandler';

const router = Router();

const createPersonaSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  systemPrompt: z.string().optional(),
  userId: z.string().cuid(),
});

const updatePersonaSchema = z.object({
  name: z.string().min(1).optional(),
  description: z.string().optional(),
  systemPrompt: z.string().optional(),
});

// GET /personas
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.query;
    
    const personas = await prisma.persona.findMany({
      where: userId ? { userId: String(userId) } : undefined,
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        _count: {
          select: {
            messages: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    res.json({
      success: true,
      data: personas,
    });
  } catch (error) {
    next(error);
  }
});

// GET /personas/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const persona = await prisma.persona.findUnique({
      where: { id: req.params.id as string },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        messages: {
          select: {
            id: true,
            content: true,
            role: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: 'desc',
          },
          take: 10, // Last 10 messages
        },
        _count: {
          select: {
            messages: true,
          },
        },
      },
    });

    if (!persona) {
      throw createNotFoundError('Persona');
    }

    res.json({
      success: true,
      data: persona,
    });
  } catch (error) {
    next(error);
  }
});

// POST /personas
router.post('/', validationMiddleware(createPersonaSchema, 'body'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, description, systemPrompt, userId } = req.body as z.infer<typeof createPersonaSchema>;

    const persona = await prisma.persona.create({
      data: {
        name,
        description,
        systemPrompt,
        userId,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      data: persona,
    });
  } catch (error) {
    next(error);
  }
});

// PUT /personas/:id
router.put('/:id', validationMiddleware(updatePersonaSchema, 'body'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { name, description, systemPrompt } = req.body as z.infer<typeof updatePersonaSchema>;

    const persona = await prisma.persona.update({
      where: { id: req.params.id as string },
      data: {
        name: name || undefined,
        description: description || undefined,
        systemPrompt: systemPrompt || undefined,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
      },
    });

    res.json({
      success: true,
      data: persona,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /personas/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.persona.delete({
      where: { id: req.params.id as string },
    });

    res.json({
      success: true,
      data: { message: 'Persona deleted successfully' },
    });
  } catch (error) {
    next(error);
  }
});

export { router as personasRouter };