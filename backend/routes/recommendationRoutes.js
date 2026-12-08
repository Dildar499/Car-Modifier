import { Router } from 'express';
import {
  getRecommendations,
  getRecommendationById,
  getRecommendationsByCategory,
  createRecommendation,
  updateRecommendation,
  deleteRecommendation,
  getAllRecommendationsAdmin,
} from '../controllers/recommendationController.js';
import { createRecommendationValidator, updateRecommendationValidator, recommendationCategoryParam } from '../validators/recommendationValidators.js';
import { validate } from '../middleware/validate.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();

router.get('/', getRecommendations);
router.get('/category/:category', recommendationCategoryParam, validate, getRecommendationsByCategory);
router.get('/admin/all', protect, adminOnly, getAllRecommendationsAdmin);
router.get('/:id', getRecommendationById);

router.post('/', protect, adminOnly, createRecommendationValidator, validate, createRecommendation);
router.put('/:id', protect, adminOnly, updateRecommendationValidator, validate, updateRecommendation);
router.delete('/:id', protect, adminOnly, updateRecommendationValidator.slice(0, 1), validate, deleteRecommendation);

export default router;
