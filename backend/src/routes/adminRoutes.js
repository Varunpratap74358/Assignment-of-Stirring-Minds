import express from 'express';
import User from '../models/User.js';
import Claim from '../models/Claim.js';
import Deal from '../models/Deal.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Middleware to check admin role
const adminOnly = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({
            success: false,
            message: 'Access denied. Admin only.'
        });
    }
    next();
};

// ==================== USER MANAGEMENT ====================

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
router.get('/users', protect, adminOnly, async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        console.error('Get users error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @desc    Verify a user
// @route   POST /api/admin/verify-user
// @access  Private/Admin
router.post('/verify-user', protect, adminOnly, async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: 'User ID is required'
            });
        }

        const user = await User.findByIdAndUpdate(
            userId,
            { isVerified: true },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User verified successfully',
            data: user
        });
    } catch (error) {
        console.error('Verify user error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @desc    Unverify a user
// @route   POST /api/admin/unverify-user
// @access  Private/Admin
router.post('/unverify-user', protect, adminOnly, async (req, res) => {
    try {
        const { userId } = req.body;

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: 'User ID is required'
            });
        }

        const user = await User.findByIdAndUpdate(
            userId,
            { isVerified: false },
            { new: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'User unverified successfully',
            data: user
        });
    } catch (error) {
        console.error('Unverify user error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @desc    Delete a user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
router.delete('/users/:id', protect, adminOnly, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Don't allow deleting yourself
        if (user._id.toString() === req.user._id.toString()) {
            return res.status(400).json({
                success: false,
                message: 'You cannot delete your own account'
            });
        }

        await User.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'User deleted successfully'
        });
    } catch (error) {
        console.error('Delete user error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// ==================== DEAL MANAGEMENT ====================

// @desc    Get all deals (including inactive)
// @route   GET /api/admin/deals
// @access  Private/Admin
router.get('/deals', protect, adminOnly, async (req, res) => {
    try {
        const deals = await Deal.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: deals.length,
            data: deals
        });
    } catch (error) {
        console.error('Get deals error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @desc    Create a new deal
// @route   POST /api/admin/deals
// @access  Private/Admin
router.post('/deals', protect, adminOnly, async (req, res) => {
    try {
        const {
            title,
            description,
            partnerName,
            partnerLogo,
            category,
            accessLevel,
            discount,
            eligibility,
            expiryDate,
            isActive
        } = req.body;

        // Validate required fields
        if (!title || !description || !partnerName || !category || !discount) {
            return res.status(400).json({
                success: false,
                message: 'Please provide all required fields'
            });
        }

        const deal = await Deal.create({
            title,
            description,
            partnerName,
            partnerLogo,
            category,
            accessLevel: accessLevel || 'public',
            discount,
            eligibility: eligibility || 'Available to all users',
            expiryDate,
            isActive: isActive !== undefined ? isActive : true
        });

        res.status(201).json({
            success: true,
            message: 'Deal created successfully',
            data: deal
        });
    } catch (error) {
        console.error('Create deal error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @desc    Update a deal
// @route   PUT /api/admin/deals/:id
// @access  Private/Admin
router.put('/deals/:id', protect, adminOnly, async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id);

        if (!deal) {
            return res.status(404).json({
                success: false,
                message: 'Deal not found'
            });
        }

        const updatedDeal = await Deal.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            message: 'Deal updated successfully',
            data: updatedDeal
        });
    } catch (error) {
        console.error('Update deal error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @desc    Delete a deal
// @route   DELETE /api/admin/deals/:id
// @access  Private/Admin
router.delete('/deals/:id', protect, adminOnly, async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id);

        if (!deal) {
            return res.status(404).json({
                success: false,
                message: 'Deal not found'
            });
        }

        await Deal.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Deal deleted successfully'
        });
    } catch (error) {
        console.error('Delete deal error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// ==================== CLAIM MANAGEMENT ====================

// @desc    Get all claims
// @route   GET /api/admin/claims
// @access  Private/Admin
router.get('/claims', protect, adminOnly, async (req, res) => {
    try {
        const claims = await Claim.find()
            .populate('user', 'name email isVerified')
            .populate('deal')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: claims.length,
            data: claims
        });
    } catch (error) {
        console.error('Get claims error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @desc    Update claim status
// @route   PUT /api/admin/claims/:id
// @access  Private/Admin
router.put('/claims/:id', protect, adminOnly, async (req, res) => {
    try {
        const { status, notes } = req.body;

        if (!status) {
            return res.status(400).json({
                success: false,
                message: 'Status is required'
            });
        }

        if (!['pending', 'approved', 'rejected'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status. Must be pending, approved, or rejected'
            });
        }

        const updateData = { status };
        if (notes) {
            updateData.notes = notes;
        }

        const claim = await Claim.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        ).populate('user', 'name email').populate('deal');

        if (!claim) {
            return res.status(404).json({
                success: false,
                message: 'Claim not found'
            });
        }

        res.status(200).json({
            success: true,
            message: `Claim ${status} successfully`,
            data: claim
        });
    } catch (error) {
        console.error('Update claim error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// @desc    Delete a claim
// @route   DELETE /api/admin/claims/:id
// @access  Private/Admin
router.delete('/claims/:id', protect, adminOnly, async (req, res) => {
    try {
        const claim = await Claim.findById(req.params.id);

        if (!claim) {
            return res.status(404).json({
                success: false,
                message: 'Claim not found'
            });
        }

        await Claim.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Claim deleted successfully'
        });
    } catch (error) {
        console.error('Delete claim error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

// ==================== STATISTICS ====================

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
router.get('/stats', protect, adminOnly, async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const verifiedUsers = await User.countDocuments({ isVerified: true });
        const totalDeals = await Deal.countDocuments();
        const activeDeals = await Deal.countDocuments({ isActive: true });
        const totalClaims = await Claim.countDocuments();
        const pendingClaims = await Claim.countDocuments({ status: 'pending' });
        const approvedClaims = await Claim.countDocuments({ status: 'approved' });
        const rejectedClaims = await Claim.countDocuments({ status: 'rejected' });

        res.status(200).json({
            success: true,
            data: {
                users: {
                    total: totalUsers,
                    verified: verifiedUsers,
                    unverified: totalUsers - verifiedUsers
                },
                deals: {
                    total: totalDeals,
                    active: activeDeals,
                    inactive: totalDeals - activeDeals
                },
                claims: {
                    total: totalClaims,
                    pending: pendingClaims,
                    approved: approvedClaims,
                    rejected: rejectedClaims
                }
            }
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error'
        });
    }
});

export default router;
