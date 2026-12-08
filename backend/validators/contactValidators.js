import { body, param } from 'express-validator';
import { CONTACT_STATUSES } from '../models/ContactMessage.js';

const phoneRegex = /^(\+?\d[\d\s\-()]{8,20})$/;

export const createContactValidator = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ min: 2, max: 120 }),
  body('email').trim().notEmpty().withMessage('Email is required').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone is required').matches(phoneRegex).withMessage('Valid phone number is required'),
  body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 160 }),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 10, max: 2000 }),
];

export const contactIdParam = [param('id').isMongoId().withMessage('Invalid contact id')];
export const contactStatusValidator = [
  param('id').isMongoId().withMessage('Invalid contact id'),
  body('status').trim().notEmpty().withMessage('Status is required').isIn(CONTACT_STATUSES).withMessage('Invalid status'),
];
