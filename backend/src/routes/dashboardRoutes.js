import { Router } from 'express';
import { stats } from '../controllers/ticketController.js';
import asyncHandler from '../middleware/asyncHandler.js';

const router = Router();
router.get('/stats', asyncHandler(stats));
export default router;
