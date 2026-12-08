import { body, param } from 'express-validator';

export const createTestimonialValidator = [
  body('customerName').trim().notEmpty().withMessage('customerName is required').isLength({ max: 120 }),
  body('customerImage').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  body('review').trim().notEmpty().withMessage('review is required').isLength({ min: 5, max: 2000 }),
  body('rating').notEmpty().withMessage('rating is required').isFloat({ min: 1, max: 5 }).toFloat(),
  body('carModel').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
  body('location').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
];

export const testimonialIdParam = [param('id').isMongoId().withMessage('Invalid testimonial id')];

export const updateTestimonialValidator = [
  param('id').isMongoId().withMessage('Invalid testimonial id'),
  body('customerName').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
  body('customerImage').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  body('review').optional({ values: 'falsy' }).trim().isLength({ min: 5, max: 2000 }),
  body('rating').optional().isFloat({ min: 1, max: 5 }).toFloat(),
  body('carModel').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
  body('location').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
  body('isApproved').optional().isBoolean().toBoolean(),
];

export const approveTestimonialValidator = [
  param('id').isMongoId().withMessage('Invalid testimonial id'),
  body('isApproved').optional().isBoolean().toBoolean(),
];
