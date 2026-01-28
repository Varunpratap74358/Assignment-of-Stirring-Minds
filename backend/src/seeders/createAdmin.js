import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import connectDB from '../config/db.js';

dotenv.config();

const createDefaultAdmin = async () => {
    try {
        await connectDB();

        // Check if admin already exists
        const adminExists = await User.findOne({ email: 'varun@admin.com' });

        if (adminExists) {
            console.log('✅ Default admin already exists');
            console.log('Email: varun@admin.com');
            console.log('Password: 123456');
            process.exit(0);
        }

        // Create default admin
        const admin = await User.create({
            name: 'Varun Admin',
            email: 'varun@admin.com',
            password: '123456',
            role: 'admin',
            isVerified: true
        });

        console.log('✅ Default admin created successfully!');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('📧 Email: varun@admin.com');
        console.log('🔑 Password: 123456');
        console.log('👤 Role: admin');
        console.log('✓ Verified: true');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('\n🎯 Use these credentials to login as admin');

        process.exit(0);
    } catch (error) {
        console.error('❌ Error creating admin:', error);
        process.exit(1);
    }
};

createDefaultAdmin();
