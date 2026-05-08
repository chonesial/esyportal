# Uptime - Subscription-Based Content Platform

A modern, scalable, and secure subscription-based content platform similar to OnlyFans, built with React.js, React Native, Node.js/Express, and MongoDB.

## Project Structure

```
uptime-new/
├── backend/              # Node.js/Express API server
├── frontend-web/         # React.js web application
├── frontend-mobile/      # React Native mobile app
├── docker-compose.yml    # Docker orchestration
└── docs/                 # Documentation
```

## Tech Stack

- **Frontend (Web)**: React.js, Tailwind CSS, JWT Authentication
- **Frontend (Mobile)**: React Native, Expo
- **Backend**: Node.js/Express, MongoDB, Socket.io
- **Payment Gateway**: Stripe
- **Media Storage**: AWS S3 / CloudFront CDN
- **Real-time Updates**: WebSockets (Socket.io)
- **Authentication**: JWT + Passport.js
- **Deployment**: Docker, GitHub Actions (CI/CD)

## Getting Started

### Prerequisites
- Node.js 16+ and npm
- MongoDB 5+
- Docker & Docker Compose
- Stripe account (for payments)
- AWS account (for S3 & CloudFront)

### Installation

#### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your environment variables
npm run dev
```

#### Frontend Web Setup
```bash
cd frontend-web
npm install
npm start
```

#### Frontend Mobile Setup
```bash
cd frontend-mobile
npm install
expo start
```

### Docker Setup
```bash
docker-compose up -d
```

## Features

### For Content Creators
- ✅ User registration and profile management
- ✅ Image and video upload with watermarking
- ✅ Subscription price customization
- ✅ Real-time notifications for new subscribers
- ✅ Content analytics and earnings tracking
- ✅ Subscription management

### For Subscribers
- ✅ Browse exclusive content from creators
- ✅ Secure subscription checkout via Stripe
- ✅ Access to premium content with DRM protection
- ✅ Real-time feed updates
- ✅ Content recommendations (AI)
- ✅ Ad-free experience

### Platform Features
- ✅ JWT-based secure authentication
- ✅ Role-based access control (RBAC)
- ✅ Video streaming with HLS/DASH
- ✅ Content watermarking and encryption
- ✅ Webhook handling for payments
- ✅ Real-time WebSocket notifications
- ✅ Email marketing integration
- ✅ User analytics and dashboards

## Security Features

- **Authentication**: JWT with refresh tokens
- **Password Security**: Bcrypt hashing
- **Authorization**: Role-based access control
- **Encryption**: SSL/TLS for all communications
- **XSS Protection**: Content Security Policy (CSP)
- **SQL Injection Prevention**: Parameterized queries
- **Rate Limiting**: API rate limiting
- **CORS**: Secure cross-origin resource sharing
- **Watermarking**: Video watermarking to prevent piracy
- **Video Encryption**: End-to-end content encryption

## Scalability & Performance

- **Database**: Indexed queries for fast lookups
- **Caching**: Redis integration for session management
- **CDN**: CloudFront for global content delivery
- **Adaptive Streaming**: HLS/DASH for video optimization
- **Horizontal Scaling**: Docker Swarm / Kubernetes support
- **Load Balancing**: Nginx reverse proxy
- **Database Replication**: MongoDB replica sets

## API Documentation

### Main Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `GET /api/users/profile` - Get user profile
- `POST /api/subscriptions` - Create subscription
- `GET /api/content` - Get paginated content
- `POST /api/content/upload` - Upload content (Creator)
- `POST /api/payments/webhook` - Stripe webhook handler
- `GET /api/analytics` - Get analytics (Creator)

See [API Documentation](./docs/API.md) for full details.

## Environment Variables

Create a `.env` file in the backend directory:

```
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/uptime

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_REFRESH_SECRET=your_jwt_refresh_secret

# Stripe
STRIPE_SECRET_KEY=sk_test_xxx
STRIPE_PUBLIC_KEY=pk_test_xxx
STRIPE_WEBHOOK_SECRET=whsec_xxx

# AWS
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_S3_BUCKET=your_bucket_name
AWS_REGION=us-east-1
AWS_CLOUDFRONT_DOMAIN=your-cloudfront-domain.cloudfront.net

# Email
MAILCHIMP_API_KEY=your_mailchimp_key
SENDGRID_API_KEY=your_sendgrid_key

# Frontend
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_STRIPE_PUBLIC_KEY=pk_test_xxx
```

## Development

### Running Tests
```bash
cd backend
npm run test
```

### Linting
```bash
npm run lint
npm run lint:fix
```

### Building for Production
```bash
npm run build
```

## Deployment

### Using Docker
```bash
docker build -t uptime-backend:latest ./backend
docker build -t uptime-web:latest ./frontend-web
docker push your-registry/uptime-backend:latest
docker push your-registry/uptime-web:latest
```

### CI/CD Pipeline
GitHub Actions workflows are in `.github/workflows/`. Configured for automatic testing and deployment.

### Cloud Deployment
- **AWS EC2**: Configuration in `docs/deployment/aws-ec2.md`
- **DigitalOcean App Platform**: Configuration in `docs/deployment/digitalocean.md`
- **Heroku**: Configuration in `docs/deployment/heroku.md`

## Contributing

Contributions are welcome! Please review [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

This project is licensed under the MIT License - see the [LICENSE](./LICENSE) file for details.

## Support

For issues, feature requests, or support, please:
- Open an issue on GitHub
- Contact: support@uptime-platform.com

## Roadmap

- [ ] AI-based content recommendations
- [ ] Advanced analytics dashboard
- [ ] Live streaming support
- [ ] Community features (comments, follows)
- [ ] Content moderation system
- [ ] Multi-language support
- [ ] Push notifications
- [ ] Advanced search and filtering

---

**Made with ❤️ for creators and subscribers worldwide**
