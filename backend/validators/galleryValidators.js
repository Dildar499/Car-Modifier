import { body, param } from 'express-validator';

const categories = ['exterior', 'interior', 'performance', 'before-after'];

const base = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 160 }),
  body('description').optional({ values: 'falsy' }).trim().isLength({ max: 1000 }),
  body('carModel').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
  body('category').trim().notEmpty().withMessage('Category is required').isIn(categories).withMessage('Invalid category'),
  body('image').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  body('imageAlt').optional({ values: 'falsy' }).trim().isLength({ max: 200 }),
  body('beforeImage').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  body('beforeAlt').optional({ values: 'falsy' }).trim().isLength({ max: 200 }),
  body('afterImage').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  body('afterAlt').optional({ values: 'falsy' }).trim().isLength({ max: 200 }),
  body('isFeatured').optional().isBoolean().toBoolean(),
  body().custom((_, { req }) => {
    if (req.body.category === 'before-after') {
      if (!req.body.beforeImage || !req.body.afterImage) throw new Error('beforeImage and afterImage are required for before-after items');
    } else if (!req.body.image) {
      throw new Error('image is required');
    }
    return true;
  }),
];

export const createGalleryValidator = base;
export const updateGalleryValidator = [param('id').isMongoId().withMessage('Invalid gallery id'), ...base];
export const galleryIdParam = [param('id').isMongoId().withMessage('Invalid gallery id')];
