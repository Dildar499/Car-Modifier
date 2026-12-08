import { Router } from 'express';
import {
  getGalleryItems,
  getGalleryItemById,
  createGalleryItem,
  updateGalleryItem,
  deleteGalleryItem,
} from '../controllers/galleryController.js';
import { createGalleryValidator, updateGalleryValidator, galleryIdParam } from '../validators/galleryValidators.js';
import { validate } from '../middleware/validate.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();

router.get('/', getGalleryItems);
router.get('/:id', galleryIdParam, validate, getGalleryItemById);

router.post('/', protect, adminOnly, createGalleryValidator, validate, createGalleryItem);
router.put('/:id', protect, adminOnly, updateGalleryValidator, validate, updateGalleryItem);
router.delete('/:id', protect, adminOnly, galleryIdParam, validate, deleteGalleryItem);

export default router;
