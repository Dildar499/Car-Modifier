import { Router } from 'express';
import {
  createContactMessage,
  getContactMessages,
  getContactMessageById,
  updateContactStatus,
  deleteContactMessage,
} from '../controllers/contactController.js';
import { createContactValidator, contactIdParam, contactStatusValidator } from '../validators/contactValidators.js';
import { validate } from '../middleware/validate.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { contactLimiter } from '../middleware/rateLimiters.js';

const router = Router();

router.post('/', contactLimiter, createContactValidator, validate, createContactMessage);

router.get('/', protect, adminOnly, getContactMessages);
router.get('/:id', protect, adminOnly, contactIdParam, validate, getContactMessageById);
router.patch('/:id/status', protect, adminOnly, contactStatusValidator, validate, updateContactStatus);
router.delete('/:id', protect, adminOnly, contactIdParam, validate, deleteContactMessage);

export default router;
