import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import dealRoutes from './routes/dealRoutes.js';
import claimRoutes from './routes/claimRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

// Load environment variables
dotenv.config();

// Connect to database
connectDB();

// Create default admin if not exists
const createDefaultAdmin = async () => {
    try {
        const User = (await import('./models/User.js')).default;
        const adminExists = await User.findOne({ email: 'varun@admin.com' });

        if (!adminExists) {
            await User.create({
                name: 'Varun Admin',
                email: 'varun@admin.com',
                password: '123456',
                role: 'admin',
                isVerified: true
            });
            console.log('✅ Default admin created: varun@admin.com / 123456');
        }
    } catch (error) {
        console.log('Admin creation skipped:', error.message);
    }
};

// Wait for DB connection then create admin
setTimeout(createDefaultAdmin, 2000);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/deals', dealRoutes);
app.use('/api/claims', claimRoutes);
app.use('/api/admin', adminRoutes);

// Health check route
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: err.message || 'Something went wrong!'
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
