import { Router } from 'express';
import { healthRouter } from './health';
import { usersRouter } from './users';
import { documentsRouter } from './documents';
import { messagesRouter } from './messages';
import { personasRouter } from './personas';

const router = Router();

// Health check route
router.use('/health', healthRouter);

// API routes
router.use('/users', usersRouter);
router.use('/documents', documentsRouter);
router.use('/messages', messagesRouter);
router.use('/personas', personasRouter);

export { router as routes };