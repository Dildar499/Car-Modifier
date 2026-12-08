import { body, param } from 'express-validator';

const isDate = (value) => !Number.isNaN(new Date(value).getTime());
const isImageValue = (value) => {
  if (typeof value !== 'string') return false;
  const v = value.trim();
  if (!v) return false;
  return /^(https?:\/\/|\/|images\/|data:image\/)/i.test(v);
};

const base = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 160 }),
  body('slug').optional({ values: 'falsy' }).trim().isLength({ max: 180 }),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 2000 }),
  body('eventName').trim().notEmpty().withMessage('eventName is required').isLength({ max: 120 }),
  body('discountPercentage').notEmpty().withMessage('discountPercentage is required').isFloat({ min: 0, max: 100 }).toFloat(),
  body('image').trim().notEmpty().withMessage('Image is required').custom(isImageValue).withMessage('Image must be a URL or a /images/... path'),
  body('imageAlt').optional({ values: 'falsy' }).trim().isLength({ max: 200 }),
  body('badge').optional({ values: 'falsy' }).trim().isLength({ max: 60 }),
  body('eligibleServices').optional().isArray(),
  body('eligibleServices.*').optional().isString().trim().isLength({ max: 120 }),
  body('startDate').notEmpty().withMessage('startDate is required').custom((v) => isDate(v)).withMessage('startDate must be a valid date'),
  body('expiryDate').notEmpty().withMessage('expiryDate is required').custom((v) => isDate(v)).withMessage('expiryDate must be a valid date').custom((value, { req }) => {
    if (req.body.startDate && new Date(value) < new Date(req.body.startDate)) throw new Error('expiryDate must be on or after startDate');
    return true;
  }),
  body('termsAndConditions').optional().isArray(),
  body('termsAndConditions.*').optional().isString().trim().isLength({ max: 300 }),
  body('isFeatured').optional().isBoolean().toBoolean(),
  body('isActive').optional().isBoolean().toBoolean(),
];

export const createOfferValidator = base;
export const updateOfferValidator = [param('id').isMongoId().withMessage('Invalid offer id'), ...base.map((r) => r.optional({ nullable: true }))];
export const offerIdParam = [param('id').trim().notEmpty().withMessage('Offer id is required')];
