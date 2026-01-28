import mongoose from 'mongoose';

const dealSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Deal title is required'],
            trim: true,
            maxlength: [100, 'Title cannot exceed 100 characters']
        },
        description: {
            type: String,
            required: [true, 'Deal description is required'],
            maxlength: [1000, 'Description cannot exceed 1000 characters']
        },
        partnerName: {
            type: String,
            required: [true, 'Partner name is required'],
            trim: true
        },
        partnerLogo: {
            type: String,
            default: ''
        },
        category: {
            type: String,
            required: [true, 'Category is required'],
            enum: [
                'Cloud Services',
                'Marketing Tools',
                'Analytics',
                'Productivity',
                'Development Tools',
                'Design Tools',
                'Communication',
                'Other'
            ]
        },
        accessLevel: {
            type: String,
            required: [true, 'Access level is required'],
            enum: ['public', 'verified'],
            default: 'public'
        },
        discount: {
            type: String,
            required: [true, 'Discount information is required'],
            trim: true
        },
        eligibility: {
            type: String,
            default: 'Available to all users'
        },
        expiryDate: {
            type: Date,
            default: null
        },
        isActive: {
            type: Boolean,
            default: true
        },
        claimCount: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

// Indexes for efficient querying
dealSchema.index({ category: 1, accessLevel: 1 });
dealSchema.index({ isActive: 1 });
dealSchema.index({ title: 'text', description: 'text' });

const Deal = mongoose.model('Deal', dealSchema);

export default Deal;
