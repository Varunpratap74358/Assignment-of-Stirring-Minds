import Claim from '../models/Claim.js';
import Deal from '../models/Deal.js';

// @desc    Claim a deal
// @route   POST /api/claims
// @access  Private
export const claimDeal = async (req, res) => {
    try {
        const { dealId } = req.body;

        if (!dealId) {
            return res.status(400).json({
                success: false,
                message: 'Deal ID is required'
            });
        }

        // Check if deal exists
        const deal = await Deal.findById(dealId);

        if (!deal) {
            return res.status(404).json({
                success: false,
                message: 'Deal not found'
            });
        }

        if (!deal.isActive) {
            return res.status(400).json({
                success: false,
                message: 'This deal is no longer active'
            });
        }

        // Check if deal requires verification
        if (deal.accessLevel === 'verified' && !req.user.isVerified) {
            return res.status(403).json({
                success: false,
                message: 'This deal is only available to verified users. Please verify your account first.'
            });
        }

        // Check if user has already claimed this deal
        const existingClaim = await Claim.findOne({
            user: req.user._id,
            deal: dealId
        });

        if (existingClaim) {
            return res.status(400).json({
                success: false,
                message: 'You have already claimed this deal'
            });
        }

        // Create claim
        const claim = await Claim.create({
            user: req.user._id,
            deal: dealId,
            status: 'pending'
        });

        // Increment claim count
        await Deal.findByIdAndUpdate(dealId, {
            $inc: { claimCount: 1 }
        });

        // Populate claim with deal and user info
        const populatedClaim = await Claim.findById(claim._id)
            .populate('deal')
            .populate('user', 'name email');

        res.status(201).json({
            success: true,
            data: populatedClaim
        });
    } catch (error) {
        console.error('Claim deal error:', error);

        // Handle duplicate claim error
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'You have already claimed this deal'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message || 'Server error while claiming deal'
        });
    }
};

// @desc    Get user's claimed deals
// @route   GET /api/claims/my-claims
// @access  Private
export const getMyClaims = async (req, res) => {
    try {
        const claims = await Claim.find({ user: req.user._id })
            .populate('deal')
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: claims.length,
            data: claims
        });
    } catch (error) {
        console.error('Get my claims error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error while fetching claims'
        });
    }
};

// @desc    Get all claims (Admin only)
// @route   GET /api/claims
// @access  Private/Admin
export const getAllClaims = async (req, res) => {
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
        console.error('Get all claims error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error while fetching claims'
        });
    }
};
