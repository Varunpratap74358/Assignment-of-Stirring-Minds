import express from 'express';
import { getDeals, getDealById, createDeal } from '../controllers/dealController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getDeals);
router.get('/:id', getDealById);
router.post('/', protect, createDeal); // Admin only in production

export default router;
