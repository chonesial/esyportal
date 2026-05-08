# Uptime App Features

This document outlines all the major features currently implemented across the Uptime web application and backend API.

## 🔐 Authentication & Security
- **JWT-Based Auth**: Secure login sessions using Access and Refresh tokens.
- **Role-Based Access Control (RBAC)**: Users are assigned specific roles (`subscriber`, `creator`, `admin`) to restrict access to endpoints and pages.
- **Password Hashing**: Passwords are cryptographically hashed using `bcrypt` before hitting the MongoDB database.
- **Rate Limiting & Helmet**: API endpoints are protected against brute-force attacks and common HTTP header vulnerabilities.

## 📺 Content Management System
- **Rich Media Support**: Creators can upload both Image and Video content.
- **Tiered Access Levels**: Content can be locked behind specific subscription models (`subscription`, `tiered`, `exclusive`) or specific creator tiers (`basic`, `premium`, `vip`).
- **Creator Dashboard**: Dedicated UI for creators to publish content with titles, descriptions, categories, and tags.
- **Content Feed**: A browseable grid of all published content.
- **Interactive Engagement**:
  - **Like System**: Users can like content to boost engagement metrics.
  - **Comment System**: Threaded comments on individual content pages.
- **Analytics Tracking**: Automatically tracks total views, unique viewers, and overall engagement for each piece of content.

## 💳 Subscriptions & Monetization
- **Stripe Checkout Integration**: Seamless, secure payment flows hosted by Stripe for PCI compliance.
- **Creator Subscriptions**: Users can subscribe to their favorite creators on a recurring monthly basis.
- **One-Time Tips**: Users can send one-time tips to creators to show support.
- **Automated Webhooks**: The backend securely listens to Stripe Webhooks to automatically provision subscription access or mark payments as failed/cancelled without relying on the client.
- **Fee Split Logic**: Automatic calculation of Platform Fees (e.g., 10%) vs Creator Earnings upon every successful transaction.
- **Subscription Management**: Users can view their active subscriptions and cancel them directly from the UI.

## 📡 Real-Time Features (Socket.io)
- **Live Connections**: Persistent WebSocket connections for instant updates.
- **Creator Rooms**: Users can "subscribe" to a creator's socket room to receive live push notifications when that creator goes live or publishes new content.

## 🐳 Infrastructure & Deployment
- **Dockerized Environment**: The entire stack (Node.js backend, React frontend, MongoDB, Redis) is containerized using Docker and `docker-compose` for rapid, consistent deployments.
- **Redis Caching**: Configured and ready for high-performance session management or database caching.
