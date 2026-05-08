# Uptime Platform - Project Setup & Architecture Guide

## 🚀 Project Structure Overview

```
uptime-new/
├── backend/                    # Node.js/Express API Server
│   ├── src/
│   │   ├── models/            # MongoDB schemas (User, Content, Subscription, Payment)
│   │   ├── routes/            # API route handlers
│   │   ├── controllers/       # Business logic
│   │   ├── middleware/        # Authentication & authorization
│   │   ├── config/            # Database configuration
│   │   └── utils/             # Utilities (JWT, Logger, Error Handler)
│   ├── package.json
│   ├── .env.example
│   └── src/index.js           # Main entry point with Socket.io
│
├── frontend-web/              # React.js Web Application
│   ├── src/
│   │   ├── components/        # Reusable React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API client & services
│   │   ├── context/           # Zustand store for state management
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Tailwind + custom styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── PAGES: Home, Login, Register, Dashboard, Profile, Subscription
│
├── frontend-mobile/           # React Native Mobile App
│   ├── App.js                 # Main app component
│   ├── screens/               # Mobile screens (Home, Browse, Profile)
│   ├── package.json
│   └── Expo configuration
│
├── docker-compose.yml         # Docker orchestration for all services
├── Dockerfile.backend         # Backend container
├── Dockerfile.web             # Frontend web container
├── nginx.conf                 # Nginx reverse proxy configuration
├── .github/workflows/
│   └── ci-cd.yml             # GitHub Actions CI/CD pipeline
├── docs/
│   ├── API.md                # API endpoint documentation
│   ├── DEPLOYMENT.md         # Deployment guide
│   └── SECURITY.md           # Security best practices
├── README.md                 # Main project documentation
├── CONTRIBUTING.md           # Contributing guidelines
├── LICENSE                   # MIT License
└── Taskfile.yml             # Task automation file
```

## 🛠️ Tech Stack Summary

### Backend
- **Runtime**: Node.js 18+
- **Framework**: Express.js 4.18
- **Database**: MongoDB 6.0
- **Authentication**: JWT + Passport.js + Bcrypt
- **Payment**: Stripe API
- **Real-time**: Socket.io 4.6
- **Storage**: AWS S3
- **Caching**: Redis 7
- **Security**: Helmet, CORS, Rate Limiting
- **Logging**: Winston

### Frontend Web
- **Framework**: React.js 18
- **Build Tool**: Vite 4.3
- **Styling**: Tailwind CSS 3.3
- **State Management**: Zustand 4.3
- **HTTP Client**: Axios 1.4
- **Routing**: React Router DOM 6.11
- **Real-time**: Socket.io-client 4.6
- **Payment**: Stripe React SDK

### Frontend Mobile
- **Framework**: React Native with Expo
- **Navigation**: React Navigation
- **HTTP Client**: Axios
- **State Management**: Zustand
- **Real-time**: Socket.io-client

### DevOps & Deployment
- **Containerization**: Docker + Docker Compose
- **Web Server**: Nginx
- **CI/CD**: GitHub Actions
- **Cloud**: AWS (S3, CloudFront, EC2)
- **Package Managers**: npm

## 📋 Features Implemented

### Authentication & Authorization (✅ Complete)
- User registration with password hashing (bcrypt)
- JWT-based login with access & refresh tokens
- Role-based access control (subscriber, creator, admin)
- Token refresh mechanism
- Secure password reset flow
- Two-factor authentication support (schema ready)

### Content Management (Schema Ready)
- Content model with support for images and videos
- Watermarking flag and encryption flag
- Access levels (subscription, tiered, exclusive)
- Analytics data (views, engagement, avg watch time)
- Author/creator linking
- Comment system support

### Subscription System (Schema Ready)
- Subscription model with Stripe integration
- Tier support (basic, premium, vip)
- Subscription status tracking (active, paused, cancelled, past_due, trialing)
- Auto-renewal configuration
- Trial period support
- Payment method tracking

### Payment Processing (Schema Ready)
- Payment model for transaction tracking
- Stripe integration support
- Multiple payment types (subscription, tip, one-time-purchase, refund)
- Payment status tracking
- Platform fee & creator earnings calculation

### Security Features (✅ Implemented)
- HTTPS/TLS encryption ready
- CORS configuration
- Rate limiting (login: 5/15min, API: 100/15min, upload: 10/hour)
- Input validation & XSS protection
- Helmet security headers
- Password hashing with bcrypt
- JWT token management
- Secure environment variables

### Real-time Features (✅ Implemented via Socket.io)
- WebSocket connection support
- Creator subscription notifications
- Content upload notifications
- User event broadcasting

### API Documentation (✅ Complete)
- 15+ endpoint specifications
- Authentication endpoints
- Content management endpoints
- Subscription endpoints
- Payment endpoints
- Error response standards

## 🚀 Quick Start Guide

### Prerequisites
- Node.js 18+ and npm
- Docker & Docker Compose (optional but recommended)
- MongoDB 5+ (if not using Docker)
- Git

### Option 1: Docker (Recommended)

```bash
# Clone project
git clone <your-repo>
cd uptime-new

# Copy environment file
cp backend/.env.example backend/.env

# Edit .env with your credentials
nano backend/.env

# Start all services
docker-compose up -d

# Access the application
# Frontend: http://localhost
# API: http://localhost:5000/api
# Health check: http://localhost:5000/health
```

### Option 2: Local Development

```bash
# Setup Backend
cd backend
npm install
cp .env.example .env
npm run dev
# Runs on http://localhost:5000

# Setup Frontend (in new terminal)
cd frontend-web
npm install
npm run dev
# Runs on http://localhost:3000

# Setup MongoDB (in separate terminal)
mongod

# Setup Mobile (in another terminal)
cd frontend-mobile
npm install
expo start
```

## 📚 Documentation Files

### Available Documentation:
1. **README.md** - Main project overview and features
2. **API.md** - Complete API endpoint documentation
3. **DEPLOYMENT.md** - Step-by-step deployment guide
4. **SECURITY.md** - Security best practices and guidelines
5. **CONTRIBUTING.md** - Contribution guidelines

## 🗂️ Database Schema

### User Model
- Authentication credentials
- Profile information
- Role and status
- Social links
- Bank account info
- Stripe customer ID
- Two-factor authentication support

### Content Model
- Creator reference
- Media information (URL, type, thumbnails)
- Watermarking & encryption flags
- Access levels and tiers
- Tags and categories
- Engagement metrics
- Comments
- Publishing status

### Subscription Model
- Subscriber & Creator references
- Subscription tier
- Pricing and currency
- Stripe subscription ID
- Status tracking
- Trial period management
- Auto-renewal configuration

### Payment Model
- Payment type and amount
- Stripe integration
- Payment status
- Creator earnings calculation
- Metadata support
- Receipt tracking

## 🔄 API Response Format

All API responses follow a standard format:

```json
{
  "success": true,
  "message": "Operation message",
  "data": {
    // Response data
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "error": {
    // Error details
  }
}
```

## 🔐 Environment Variables Required

Backend Environment:
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `JWT_REFRESH_SECRET` - Refresh token secret
- `STRIPE_SECRET_KEY` - Stripe secret key
- `AWS_ACCESS_KEY_ID` - AWS access key
- `AWS_SECRET_ACCESS_KEY` - AWS secret key
- And more (see `.env.example`)

## 🎯 Next Steps

### Immediate Implementation:
1. [ ] Complete content upload endpoints (image/video)
2. [ ] Implement subscription creation endpoints
3. [ ] Complete payment processing with Stripe webhooks
4. [ ] Build content delivery with watermarking
5. [ ] Implement analytics endpoints

### Medium-term:
1. [ ] Video streaming with HLS/DASH
2. [ ] Content recommendation engine
3. [ ] Advanced analytics dashboard
4. [ ] Email notifications integration
5. [ ] Mobile app completion

### Production Ready:
1. [ ] Load testing and optimization
2. [ ] Security audit & penetration testing
3. [ ] Database backups & recovery testing
4. [ ] Monitoring & alerting setup
5. [ ] CDN integration

## 🤝 Contribution

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📞 Support

For issues or questions:
- Check [docs/](docs/) for documentation
- Review [API.md](docs/API.md) for endpoint details
- Check [SECURITY.md](docs/SECURITY.md) for security questions
- Create an issue on GitHub

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) for details.

---

## Deployment Checklist

Before going to production:

- [ ] Set strong JWT secrets (32+ characters)
- [ ] Configure Stripe keys (live mode)
- [ ] Configure AWS S3 bucket and CloudFront
- [ ] Set up HTTPS/SSL certificates
- [ ] Configure environment variables
- [ ] Set up database backups
- [ ] Set up monitoring & logging
- [ ] Configure CI/CD pipeline
- [ ] Test payment flows
- [ ] Security audit
- [ ] Load testing
- [ ] User acceptance testing

---

**Built with ❤️ for creators and subscribers worldwide** 🌍
