# Deployment Guide

## Prerequisites
- Docker and Docker Compose installed
- Node.js 18+ (for local development)
- MongoDB 5+ (if not using Docker)
- Stripe account
- AWS account (for S3 & CloudFront)

## Environment Setup

### 1. Create .env file
```bash
cp backend/.env.example backend/.env
```

Fill in the following variables:
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Random secret key for JWT
- `JWT_REFRESH_SECRET`: Random refresh token secret
- `STRIPE_SECRET_KEY`: Your Stripe secret key
- `AWS_ACCESS_KEY_ID`: AWS access key
- `AWS_SECRET_ACCESS_KEY`: AWS secret key
- `AWS_S3_BUCKET`: S3 bucket name

### 2. Using Docker Compose (Recommended)

```bash
# Build and start all services
docker-compose up -d

# Check logs
docker-compose logs -f backend

# Stop services
docker-compose down
```

### 3. Local Development Setup

#### Backend
```bash
cd backend
npm install

# Create MongoDB database
mongod

# In another terminal
npm run dev
```

#### Frontend Web
```bash
cd frontend-web
npm install
npm run dev
```

#### Frontend Mobile
```bash
cd frontend-mobile
npm install
expo start
```

## Production Deployment

### AWS EC2 Deployment

1. **Launch EC2 Instance**
   - Ubuntu 22.04 LTS
   - t3.medium or larger
   - Configure security groups:
     - Port 80 (HTTP)
     - Port 443 (HTTPS)
     - Port 22 (SSH)

2. **Install Dependencies**
   ```bash
   sudo apt update
   sudo apt install -y docker.io docker-compose git curl
   sudo usermod -aG docker $USER
   ```

3. **Clone Repository**
   ```bash
   git clone <your-repo> /app/uptime
   cd /app/uptime
   ```

4. **Configure Environment**
   ```bash
   cp backend/.env.example backend/.env
   # Edit .env with production values
   ```

5. **Deploy**
   ```bash
   docker-compose -f docker-compose.yml up -d
   ```

### SSL/TLS with Let's Encrypt

1. **Install Certbot**
   ```bash
   sudo apt install -y certbot python3-certbot-nginx
   ```

2. **Generate Certificate**
   ```bash
   sudo certbot certonly --standalone -d your-domain.com
   ```

3. **Update Nginx Configuration**
   - Modify `nginx.conf` to include SSL certificates
   - Set up HTTP to HTTPS redirect

### Database Backup

```bash
# Backup MongoDB
docker-compose exec mongodb mongodump --out /backup

# Restore MongoDB
docker-compose exec mongodb mongorestore /backup

# Upload to S3
aws s3 cp /backup s3://your-bucket/backups/
```

## Monitoring & Maintenance

### Health Checks
```bash
# Check API health
curl http://your-domain.com/api/health

# Check Docker container status
docker-compose ps
```

### Log Monitoring
```bash
# View backend logs
docker-compose logs -f backend

# View Nginx logs
docker-compose logs -f web
```

### Database Maintenance
- Enable MongoDB backups
- Set up automated backups to S3
- Monitor disk usage
- Implement data archival strategy

## Scaling

### Horizontal Scaling
- Use load balancer (AWS ALB)
- Run multiple backend instances
- Use read replicas for MongoDB

### Performance Optimization
- Enable Redis caching
- Use CloudFront CDN for static assets
- Implement database indexing
- Enable GZIP compression

## CI/CD Pipeline

GitHub Actions workflows are configured for:
- Running tests on push
- Building Docker images
- Automatic deployment on merge to main

See `.github/workflows/ci-cd.yml` for configuration.

## Troubleshooting

### Connection Issues
```bash
# Check if MongoDB is running
docker-compose exec mongodb mongosh

# Check if Redis is running
docker-compose exec redis redis-cli ping
```

### High Memory Usage
```bash
# Check Docker stats
docker stats

# Clean up unused images
docker image prune -a
```

### API Not Responding
```bash
# Restart backend service
docker-compose restart backend

# Check logs
docker-compose logs backend
```
