import express from 'express';
import { claimDeal, getMyClaims, getAllClaims } from '../controllers/claimController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, claimDeal);
router.get('/my-claims', protect, getMyClaims);
router.get('/', protect, getAllClaims); // Admin only in production

export default router;
