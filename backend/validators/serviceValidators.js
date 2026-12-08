import { body, param } from 'express-validator';
import { SERVICE_CATEGORIES } from '../models/Service.js';

const categoryKeys = SERVICE_CATEGORIES.map((c) => c.key);
const isImageValue = (value) => {
  if (typeof value !== 'string') return false;
  const v = value.trim();
  if (!v) return false;
  return /^(https?:\/\/|\/|images\/|data:image\/)/i.test(v);
};

export const serviceIdParam = [param('id').trim().notEmpty().withMessage('Service id/slug is required')];
export const categoryParam = [param('category').trim().notEmpty().isIn(categoryKeys).withMessage('Invalid service category')];

const base = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 160 }),
  body('slug').optional({ values: 'falsy' }).trim().isLength({ max: 180 }),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 4000 }),
  body('shortDescription').optional({ values: 'falsy' }).trim().isLength({ max: 400 }),
  body('category').optional({ values: 'falsy' }).trim().custom((value, { req }) => {
    const key = req.body.categoryKey || value;
    if (!key) throw new Error('Category is required');
    if (!categoryKeys.includes(key)) throw new Error('Invalid category');
    return true;
  }),
  body('categoryKey').optional({ values: 'falsy' }).trim().isIn(categoryKeys).withMessage('Invalid categoryKey'),
  body('image').trim().notEmpty().withMessage('Image is required').custom(isImageValue).withMessage('Image must be a URL or a /images/... path'),
  body('imageAlt').optional({ values: 'falsy' }).trim().isLength({ max: 200 }),
  body('startingPrice').optional({ values: 'falsy' }).isFloat({ min: 0 }).withMessage('startingPrice must be a valid number').toFloat(),
  body('price').optional({ values: 'falsy' }).isFloat({ min: 0 }).withMessage('price must be a valid number').toFloat(),
  body().custom((_, { req }) => {
    const price = req.body.startingPrice ?? req.body.price;
    if (price === undefined || price === null || price === '') throw new Error('startingPrice is required');
    return true;
  }),
  body('priceMax').optional({ values: 'falsy' }).isFloat({ min: 0 }).toFloat(),
  body('estimatedDuration').optional({ values: 'falsy' }).trim().isLength({ max: 80 }),
  body('duration').optional({ values: 'falsy' }).trim().isLength({ max: 80 }),
  body().custom((_, { req }) => {
    const duration = req.body.estimatedDuration ?? req.body.duration;
    if (!duration || !String(duration).trim()) throw new Error('estimatedDuration is required');
    return true;
  }),
  body('benefits').optional().isArray().withMessage('benefits must be an array'),
  body('benefits.*').optional().isString().trim().isLength({ max: 200 }),
  body('includes').optional().isArray().withMessage('includes must be an array'),
  body('includes.*').optional().isString().trim().isLength({ max: 200 }),
  body('note').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  body('isActive').optional().isBoolean().toBoolean(),
  body('isFeatured').optional().isBoolean().toBoolean(),
];

export const createServiceValidator = base;
export const updateServiceValidator = [param('id').isMongoId().withMessage('Invalid service id'), ...base.map((r) => r.optional({ nullable: true }))];
