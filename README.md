# StartupDeals - Premium SaaS Benefits Platform

A full-stack web application that provides exclusive deals and benefits on premium SaaS tools for startups, founders, and indie hackers. Built with Next.js, Express, and MongoDB.

## 🎯 Project Overview

StartupDeals is a platform designed to help early-stage startups access premium SaaS tools at significantly discounted prices. The platform features:

- **Public Deals**: Available to all registered users
- **Verified Deals**: Exclusive deals requiring account verification
- **User Dashboard**: Track claimed deals and their approval status
- **Premium UI/UX**: Modern design with smooth animations and 3D elements

## 🏗️ Architecture

### Frontend (Next.js 16 + TypeScript)
- **Framework**: Next.js 16 with App Router
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **3D Graphics**: Three.js with React Three Fiber
- **Icons**: Heroicons
- **HTTP Client**: Axios
- **State Management**: React Context API

### Backend (Node.js + Express)
- **Runtime**: Node.js with ES Modules
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: express-validator

## 📋 Features

### User Features
- ✅ User registration and authentication
- ✅ Browse all available deals with filtering and search
- ✅ View detailed deal information
- ✅ Claim public deals instantly
- ✅ Dashboard to track claimed deals
- ✅ Verification status tracking
- ✅ Responsive design for all devices

### Deal Features
- ✅ Category-based filtering
- ✅ Access level filtering (Public/Verified)
- ✅ Search by title, description, or partner name
- ✅ Visual indicators for locked deals
- ✅ Claim count tracking
- ✅ Expiry date display

### UI/UX Features
- ✅ Premium dark theme with gradient accents
- ✅ 3D animated hero section
- ✅ Smooth page transitions
- ✅ Micro-interactions on all interactive elements
- ✅ Skeleton loading states
- ✅ Mobile-responsive navigation
- ✅ Verification badges

## 🔐 Authentication & Authorization Flow

### Registration Flow
1. User submits registration form (name, email, password)
2. Backend validates input and checks for existing user
3. Password is hashed using bcryptjs (10 salt rounds)
4. User document is created in MongoDB with `isVerified: false`
5. JWT token is generated and returned
6. Frontend stores token in localStorage
7. User is redirected to dashboard

### Login Flow
1. User submits login credentials (email, password)
2. Backend finds user and includes password field
3. Password is compared using bcrypt
4. JWT token is generated if credentials are valid
5. User data and token are returned
6. Frontend stores token and user data in localStorage
7. User is redirected to dashboard

### Protected Routes
- **Frontend**: `useAuth` hook checks for user in context
- **Backend**: `protect` middleware verifies JWT token
- Unauthorized requests are rejected with 401 status

## 🎫 Deal Claiming Flow

### Internal Flow
1. User clicks "Claim This Deal" button
2. Frontend checks if user is logged in
   - If not logged in → redirect to login page
3. Frontend checks if deal requires verification
   - If user is not verified → show error message
4. Frontend sends POST request to `/api/claims` with `dealId`
5. Backend validates:
   - Deal exists and is active
   - User hasn't already claimed this deal
   - User is verified (if deal requires verification)
6. Backend creates Claim document with status "pending"
7. Backend increments deal's `claimCount`
8. Backend returns populated claim data
9. Frontend shows success message
10. User can view claim in dashboard

### Authorization Logic
```javascript
// Backend: claimController.js
if (deal.accessLevel === 'verified' && !req.user.isVerified) {
    return res.status(403).json({
        success: false,
        message: 'This deal is only available to verified users.'
    });
}
```

### Claim Statuses
- **Pending**: Claim submitted, awaiting approval
- **Approved**: Claim approved by admin (future feature)
- **Rejected**: Claim rejected by admin (future feature)

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, lowercase),
  password: String (required, hashed, min 6 chars),
  isVerified: Boolean (default: false),
  role: String (enum: ['user', 'admin'], default: 'user'),
  timestamps: true
}
```

### Deal Model
```javascript
{
  title: String (required, max 100 chars),
  description: String (required, max 1000 chars),
  partnerName: String (required),
  partnerLogo: String (optional),
  category: String (enum: categories, required),
  accessLevel: String (enum: ['public', 'verified'], default: 'public'),
  discount: String (required),
  eligibility: String (default: 'Available to all users'),
  expiryDate: Date (optional),
  isActive: Boolean (default: true),
  claimCount: Number (default: 0),
  timestamps: true
}
// Indexes: category, accessLevel, isActive, text search on title/description
```

### Claim Model
```javascript
{
  user: ObjectId (ref: 'User', required),
  deal: ObjectId (ref: 'Deal', required),
  status: String (enum: ['pending', 'approved', 'rejected'], default: 'pending'),
  notes: String (optional),
  timestamps: true
}
// Unique compound index: [user, deal]
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd NewAssigment
```

2. **Backend Setup**
```bash
cd backend
npm install
```

Create `.env` file in backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/startup-deals
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install
```

Create `.env` file in frontend directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. **Seed Database (Optional)**
```bash
cd ../backend
node src/seeders/seedDeals.js
```

### Running the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend runs on `http://localhost:3000`

## 📁 Project Structure

```
NewAssigment/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── authController.js  # Auth logic
│   │   │   ├── dealController.js  # Deal CRUD
│   │   │   └── claimController.js # Claim logic
│   │   ├── middleware/
│   │   │   └── auth.js            # JWT verification
│   │   ├── models/
│   │   │   ├── User.js            # User schema
│   │   │   ├── Deal.js            # Deal schema
│   │   │   └── Claim.js           # Claim schema
│   │   ├── routes/
│   │   │   ├── authRoutes.js      # Auth endpoints
│   │   │   ├── dealRoutes.js      # Deal endpoints
│   │   │   └── claimRoutes.js     # Claim endpoints
│   │   ├── seeders/
│   │   │   └── seedDeals.js       # Sample data
│   │   ├── utils/
│   │   │   └── generateToken.js   # JWT helper
│   │   └── server.js              # Entry point
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── app/
    │   ├── auth/
    │   │   ├── login/page.tsx     # Login page
    │   │   └── register/page.tsx  # Register page
    │   ├── deals/
    │   │   ├── [id]/page.tsx      # Deal details
    │   │   └── page.tsx           # Deals listing
    │   ├── dashboard/page.tsx     # User dashboard
    │   ├── layout.tsx             # Root layout
    │   ├── page.tsx               # Landing page
    │   └── globals.css            # Global styles
    ├── components/
    │   ├── DealCard.tsx           # Deal card component
    │   ├── Footer.tsx             # Footer component
    │   ├── Hero3D.tsx             # 3D hero element
    │   ├── Navbar.tsx             # Navigation bar
    │   └── SkeletonCard.tsx       # Loading skeleton
    ├── context/
    │   └── AuthContext.tsx        # Auth state management
    ├── lib/
    │   ├── api.ts                 # Axios instance
    │   └── heroicons.ts           # Icon exports
    ├── types/
    │   └── index.ts               # TypeScript types
    ├── .env
    └── package.json
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Deals
- `GET /api/deals` - Get all deals
- `GET /api/deals/:id` - Get deal by ID
- `POST /api/deals` - Create deal (protected)

### Claims
- `POST /api/claims` - Claim a deal (protected)
- `GET /api/claims/my-claims` - Get user's claims (protected)
- `GET /api/claims` - Get all claims (protected, admin)

## 🎨 Design System

### Colors
- **Primary**: Cyan/Blue (#22d3ee to #0891b2)
- **Secondary**: Purple (#c084fc to #9333ea)
- **Background**: Black (#0a0a0a) to Dark Gray (#111827)
- **Text**: White (#ffffff) and Gray shades

### Typography
- **Headings**: Bold, gradient text
- **Body**: System fonts with antialiasing
- **Sizes**: Responsive (text-xl to text-5xl)

### Animations
- **Page Transitions**: Fade in with slide up
- **Hover Effects**: Scale and color transitions
- **Loading States**: Shimmer animation
- **3D Elements**: Rotating sphere with distortion

## ⚠️ Known Limitations

1. **No Email Verification**: Users are created with `isVerified: false` but there's no email verification flow
2. **No Admin Panel**: Admin routes exist but no frontend interface
3. **No Deal Expiry Handling**: Expired deals are not automatically hidden
4. **No Image Uploads**: Partner logos use placeholder URLs
5. **No Pagination**: All deals load at once (acceptable for small datasets)
6. **Manual Verification**: Admins would need to manually update `isVerified` in database

## 🚧 Production Readiness Improvements

To make this production-ready:

### Security
- [ ] Implement email verification with SendGrid/AWS SES
- [ ] Add rate limiting (express-rate-limit)
- [ ] Implement input sanitization (express-mongo-sanitize)
- [ ] Add helmet.js for security headers
- [ ] Use HTTPS in production
- [ ] Implement CSRF protection
- [ ] Add refresh token mechanism

### Features
- [ ] Admin dashboard for managing deals and claims
- [ ] Image upload with Cloudinary/S3
- [ ] Pagination for deals and claims
- [ ] Advanced search with filters
- [ ] Email notifications for claim status
- [ ] User profile editing
- [ ] Password reset functionality
- [ ] Social authentication (Google, GitHub)

### Infrastructure
- [ ] Set up CI/CD pipeline
- [ ] Implement error tracking (Sentry)
- [ ] Add analytics (Google Analytics, Mixpanel)
- [ ] Set up automated database backups
- [ ] Implement caching (Redis)
- [ ] Add monitoring and alerts
- [ ] Optimize images and assets
- [ ] Implement CDN for static assets

### Testing
- [ ] Unit tests for backend controllers
- [ ] Integration tests for API endpoints
- [ ] E2E tests with Playwright/Cypress
- [ ] Component tests with React Testing Library
- [ ] Load testing with k6

### SEO & Performance
- [ ] Add meta tags and Open Graph
- [ ] Create sitemap.xml
- [ ] Implement lazy loading for images
- [ ] Add service worker for offline support
- [ ] Optimize bundle size
- [ ] Implement server-side rendering where needed

## 🧪 Testing the Application

### Manual Testing Checklist

**1. Authentication Flow**
- [ ] Register a new account
- [ ] Verify redirect to dashboard
- [ ] Logout and login again
- [ ] Verify token persistence

**2. Deals Functionality**
- [ ] Browse all deals
- [ ] Filter by category
- [ ] Filter by access level
- [ ] Search for deals
- [ ] View deal details

**3. Claim Flow**
- [ ] Try claiming verified deal as unverified user (should fail)
- [ ] Claim a public deal
- [ ] Verify success message
- [ ] Check dashboard for claimed deal
- [ ] Try claiming same deal again (should fail)

**4. UI/UX**
- [ ] Test responsive design on mobile
- [ ] Verify all animations work smoothly
- [ ] Check 3D hero element renders correctly
- [ ] Test navigation between pages
- [ ] Verify loading states appear

## 📝 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/startup-deals
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

### Frontend (.env)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

This is an assignment project. For production use, please fork and customize as needed.

## 📄 License

This project is created as part of a technical assignment.

## 👨‍💻 Developer Notes

### Key Implementation Decisions

1. **JWT Storage**: Using localStorage for simplicity. In production, consider httpOnly cookies.
2. **Password Validation**: Minimum 6 characters. Consider stronger requirements for production.
3. **Error Handling**: Basic error messages. Implement proper error logging in production.
4. **Verification System**: Currently manual. Implement automated email verification for production.
5. **Claim Approval**: All claims are "pending". Implement admin approval workflow for production.

### Code Quality
- All backend code uses ES modules
- Frontend uses TypeScript for type safety
- Consistent error handling patterns
- RESTful API design
- Component-based architecture

---

**Built with ❤️ for startups, by developers**
#   A s s i g n m e n t - o f - S t i r r i n g - M i n d s  
 