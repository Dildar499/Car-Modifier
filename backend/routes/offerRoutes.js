import { Router } from 'express';
import {
  getOffers,
  getActiveOffers,
  getOfferById,
  createOffer,
  updateOffer,
  deleteOffer,
  getAllOffersAdmin,
} from '../controllers/offerController.js';
import { createOfferValidator, updateOfferValidator, offerIdParam } from '../validators/offerValidators.js';
import { validate } from '../middleware/validate.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();

router.get('/', getOffers);
router.get('/active', getActiveOffers);
router.get('/admin/all', protect, adminOnly, getAllOffersAdmin);
router.get('/:id', offerIdParam, validate, getOfferById);

router.post('/', protect, adminOnly, createOfferValidator, validate, createOffer);
router.put('/:id', protect, adminOnly, updateOfferValidator, validate, updateOffer);
router.delete('/:id', protect, adminOnly, offerIdParam, validate, deleteOffer);

export default router;
