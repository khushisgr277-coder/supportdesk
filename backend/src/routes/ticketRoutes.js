import { Router } from 'express';
import * as controller from '../controllers/ticketController.js';
import asyncHandler from '../middleware/asyncHandler.js';
import validateTicketId from '../middleware/validateTicketId.js';

const router = Router();
router.route('/')
  .post(asyncHandler(controller.create))
  .get(asyncHandler(controller.list));
router.route('/:id')
  .all(validateTicketId)
  .get(asyncHandler(controller.get))
  .patch(asyncHandler(controller.patch))
  .put(asyncHandler(controller.replace))
  .delete(asyncHandler(controller.remove));
export default router;
