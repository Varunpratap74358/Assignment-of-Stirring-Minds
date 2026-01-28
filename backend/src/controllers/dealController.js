import Deal from '../models/Deal.js';

// @desc    Get all deals with filtering and search
// @route   GET /api/deals
// @access  Public
export const getDeals = async (req, res) => {
    try {
        const { category, accessLevel, search } = req.query;

        // Build query
        let query = { isActive: true };

        if (category) {
            query.category = category;
        }

        if (accessLevel) {
            query.accessLevel = accessLevel;
        }

        // Text search
        if (search) {
            query.$text = { $search: search };
        }

        const deals = await Deal.find(query).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: deals.length,
            data: deals
        });
    } catch (error) {
        console.error('Get deals error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error while fetching deals'
        });
    }
};

// @desc    Get single deal by ID
// @route   GET /api/deals/:id
// @access  Public
export const getDealById = async (req, res) => {
    try {
        const deal = await Deal.findById(req.params.id);

        if (!deal) {
            return res.status(404).json({
                success: false,
                message: 'Deal not found'
            });
        }

        res.status(200).json({
            success: true,
            data: deal
        });
    } catch (error) {
        console.error('Get deal by ID error:', error);

        // Handle invalid ObjectId
        if (error.kind === 'ObjectId') {
            return res.status(404).json({
                success: false,
                message: 'Deal not found'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message || 'Server error while fetching deal'
        });
    }
};

// @desc    Create a new deal (Admin only)
// @route   POST /api/deals
// @access  Private/Admin
export const createDeal = async (req, res) => {
    try {
        const deal = await Deal.create(req.body);

        res.status(201).json({
            success: true,
            data: deal
        });
    } catch (error) {
        console.error('Create deal error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Server error while creating deal'
        });
    }
};
