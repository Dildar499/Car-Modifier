import { Router } from 'express';
import {
  getServices,
  getServiceById,
  getServicesByCategory,
  createService,
  updateService,
  deleteService,
  getAllServicesAdmin,
} from '../controllers/serviceController.js';
import {
  createServiceValidator,
  updateServiceValidator,
  categoryParam,
  serviceIdParam,
} from '../validators/serviceValidators.js';
import { validate } from '../middleware/validate.js';
import { protect, adminOnly } from '../middleware/auth.js';

const router = Router();

router.get('/', getServices);
router.get('/category/:category', categoryParam, validate, getServicesByCategory);
router.get('/admin/all', protect, adminOnly, getAllServicesAdmin);
router.get('/:id', getServiceById);

router.post('/', protect, adminOnly, createServiceValidator, validate, createService);
router.put('/:id', protect, adminOnly, updateServiceValidator, validate, updateService);
router.delete('/:id', protect, adminOnly, serviceIdParam, validate, deleteService);

export default router;
