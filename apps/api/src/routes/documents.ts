import { Router, Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { validationMiddleware } from '../middleware';
import { prisma } from '../config/database';
import { createNotFoundError } from '../middleware/errorHandler';

const router = Router();

const createDocumentSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  userId: z.string().cuid(),
});

const updateDocumentSchema = z.object({
  title: z.string().min(1).optional(),
  content: z.string().min(1).optional(),
});

// GET /documents
router.get('/', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { userId } = req.query;
    
    const documents = await prisma.document.findMany({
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
            chunks: true,
          },
        },
      },
      orderBy: {
        updatedAt: 'desc',
      },
    });

    res.json({
      success: true,
      data: documents,
    });
  } catch (error) {
    next(error);
  }
});

// GET /documents/:id
router.get('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const document = await prisma.document.findUnique({
      where: { id: req.params.id as string },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            name: true,
          },
        },
        chunks: {
          select: {
            id: true,
            content: true,
            createdAt: true,
          },
        },
      },
    });

    if (!document) {
      throw createNotFoundError('Document');
    }

    res.json({
      success: true,
      data: document,
    });
  } catch (error) {
    next(error);
  }
});

// POST /documents
router.post('/', validationMiddleware(createDocumentSchema, 'body'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, content, userId } = req.body as z.infer<typeof createDocumentSchema>;

    const document = await prisma.document.create({
      data: {
        title,
        content,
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
      data: document,
    });
  } catch (error) {
    next(error);
  }
});

// PUT /documents/:id
router.put('/:id', validationMiddleware(updateDocumentSchema, 'body'), async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, content } = req.body as z.infer<typeof updateDocumentSchema>;

    const document = await prisma.document.update({
      where: { id: req.params.id as string },
      data: {
        title: title || undefined,
        content: content || undefined,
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
      data: document,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /documents/:id
router.delete('/:id', async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.document.delete({
      where: { id: req.params.id as string },
    });

    res.json({
      success: true,
      data: { message: 'Document deleted successfully' },
    });
  } catch (error) {
    next(error);
  }
});

export { router as documentsRouter };