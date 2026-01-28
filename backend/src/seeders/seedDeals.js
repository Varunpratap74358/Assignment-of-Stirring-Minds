import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Deal from '../models/Deal.js';

dotenv.config();

const deals = [
    {
        title: 'AWS Credits - $5000 Free',
        description: 'Get $5000 in AWS credits for your startup. Perfect for cloud infrastructure, hosting, and scalable solutions. Valid for 1 year.',
        partnerName: 'Amazon Web Services',
        partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg',
        category: 'Cloud Services',
        accessLevel: 'verified',
        discount: '$5000 in credits',
        eligibility: 'Verified startups less than 2 years old',
        expiryDate: new Date('2025-12-31'),
        isActive: true
    },
    {
        title: 'Notion Pro - 6 Months Free',
        description: 'Organize your startup with Notion Pro. Unlimited blocks, file uploads, and version history for your entire team.',
        partnerName: 'Notion',
        partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png',
        category: 'Productivity',
        accessLevel: 'public',
        discount: '6 months free',
        eligibility: 'All users',
        expiryDate: null,
        isActive: true
    },
    {
        title: 'Google Cloud Platform - $300 Credits',
        description: 'Start building on Google Cloud with $300 in free credits. Access to compute, storage, and machine learning services.',
        partnerName: 'Google Cloud',
        partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/5/51/Google_Cloud_logo.svg',
        category: 'Cloud Services',
        accessLevel: 'public',
        discount: '$300 in credits',
        eligibility: 'New GCP users',
        expiryDate: null,
        isActive: true
    },
    {
        title: 'Mailchimp - 50% Off Annual Plan',
        description: 'Grow your audience with Mailchimp. Get 50% off on annual plans for email marketing and automation.',
        partnerName: 'Mailchimp',
        partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/4/4e/Mailchimp_Logo.svg',
        category: 'Marketing Tools',
        accessLevel: 'verified',
        discount: '50% off annual plan',
        eligibility: 'Verified startups',
        expiryDate: new Date('2025-06-30'),
        isActive: true
    },
    {
        title: 'Figma Professional - 1 Year Free',
        description: 'Design and prototype with Figma Professional. Unlimited projects, version history, and team libraries.',
        partnerName: 'Figma',
        partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg',
        category: 'Design Tools',
        accessLevel: 'public',
        discount: '1 year free',
        eligibility: 'Startups with less than 10 employees',
        expiryDate: null,
        isActive: true
    },
    {
        title: 'HubSpot CRM - Startup Package',
        description: 'Complete CRM solution with marketing, sales, and service tools. Get 90% off for the first year.',
        partnerName: 'HubSpot',
        partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/HubSpot_Logo.svg',
        category: 'Marketing Tools',
        accessLevel: 'verified',
        discount: '90% off first year',
        eligibility: 'Verified startups founded within last 2 years',
        expiryDate: new Date('2025-12-31'),
        isActive: true
    },
    {
        title: 'MongoDB Atlas - $500 Credits',
        description: 'Build with MongoDB Atlas cloud database. Get $500 in credits for your database needs.',
        partnerName: 'MongoDB',
        partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/9/93/MongoDB_Logo.svg',
        category: 'Development Tools',
        accessLevel: 'public',
        discount: '$500 in credits',
        eligibility: 'All users',
        expiryDate: null,
        isActive: true
    },
    {
        title: 'Slack Business+ - 3 Months Free',
        description: 'Collaborate better with Slack Business+. Advanced features, unlimited integrations, and 99.99% uptime SLA.',
        partnerName: 'Slack',
        partnerLogo: 'https://upload.wikimedia.org/wikipedia/commons/d/d5/Slack_icon_2019.svg',
        category: 'Communication',
        accessLevel: 'public',
        discount: '3 months free',
        eligibility: 'New Slack workspaces',
        expiryDate: null,
        isActive: true
    }
];

const seedDeals = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        await Deal.deleteMany();
        console.log('Existing deals removed');

        await Deal.insertMany(deals);
        console.log('Sample deals added successfully');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding deals:', error);
        process.exit(1);
    }
};

seedDeals();
