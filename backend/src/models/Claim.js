import mongoose from 'mongoose';

const claimSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: [true, 'User reference is required']
        },
        deal: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Deal',
            required: [true, 'Deal reference is required']
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending'
        },
        notes: {
            type: String,
            default: ''
        }
    },
    {
        timestamps: true
    }
);

// Compound index to prevent duplicate claims
claimSchema.index({ user: 1, deal: 1 }, { unique: true });

// Index for efficient user claim lookups
claimSchema.index({ user: 1, status: 1 });

const Claim = mongoose.model('Claim', claimSchema);

export default Claim;
