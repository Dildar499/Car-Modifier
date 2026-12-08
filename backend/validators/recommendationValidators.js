import { body, param } from 'express-validator';
import { RECOMMENDATION_CATEGORIES } from '../models/Recommendation.js';

export const recommendationIdParam = [param('id').trim().notEmpty().withMessage('Recommendation id/slug is required')];
export const recommendationCategoryParam = [param('category').trim().notEmpty().withMessage('Category is required')];

const base = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 160 }),
  body('slug').optional({ values: 'falsy' }).trim().isLength({ max: 180 }),
  body('description').optional({ values: 'falsy' }).trim().isLength({ max: 2000 }),
  body('category').trim().notEmpty().withMessage('Category is required').isIn(RECOMMENDATION_CATEGORIES).withMessage('Invalid category'),
  body('tags').optional().isArray(),
  body('tags.*').optional().isString().trim().isLength({ max: 60 }),
  body('image').trim().notEmpty().withMessage('Image is required'),
  body('imageAlt').optional({ values: 'falsy' }).trim().isLength({ max: 200 }),
  body('estimatedBudget').notEmpty().withMessage('estimatedBudget is required').isFloat({ min: 0 }).toFloat(),
  body('priceMax').optional({ values: 'falsy' }).isFloat({ min: 0 }).toFloat(),
  body('installationTime').trim().notEmpty().withMessage('installationTime is required').isLength({ max: 80 }),
  body('benefits').optional().isArray(),
  body('benefits.*').optional().isString().trim().isLength({ max: 200 }),
  body('compatibleBrands').optional().isArray(),
  body('compatibleBrands.*').optional().isString().trim().isLength({ max: 80 }),
  body('compatibleModels').optional().isArray(),
  body('compatibleModels.*').optional().isString().trim().isLength({ max: 80 }),
  body('suitability').optional({ values: 'falsy' }).trim().isLength({ max: 120 }),
  body('difficulty').optional({ values: 'falsy' }).trim().isLength({ max: 80 }),
  body('note').optional({ values: 'falsy' }).trim().isLength({ max: 500 }),
  body('isFeatured').optional().isBoolean().toBoolean(),
  body('isActive').optional().isBoolean().toBoolean(),
];

export const createRecommendationValidator = base;
export const updateRecommendationValidator = [param('id').isMongoId().withMessage('Invalid recommendation id'), ...base.map((r) => r.optional({ nullable: true }))];
