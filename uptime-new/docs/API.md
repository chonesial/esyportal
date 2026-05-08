# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer <access_token>
```

## Endpoints

### Authentication

#### Register User
```
POST /auth/register

Request:
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123",
  "firstName": "John",
  "lastName": "Doe",
  "role": "creator" // or "subscriber"
}

Response:
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": { ... },
    "accessToken": "...",
    "refreshToken": "..."
  }
}
```

#### Login User
```
POST /auth/login

Request:
{
  "email": "john@example.com",
  "password": "securePassword123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": { ... },
    "accessToken": "...",
    "refreshToken": "..."
  }
}
```

#### Refresh Token
```
POST /auth/refresh-token
Authorization: Bearer <refresh_token>

Response:
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "...",
    "refreshToken": "..."
  }
}
```

#### Get Current User
```
GET /auth/me
Authorization: Bearer <access_token>

Response:
{
  "success": true,
  "data": {
    "user": { ... }
  }
}
```

### Content

#### Get All Content
```
GET /content?page=1&limit=10

Response:
{
  "success": true,
  "data": {
    "contents": [ ... ],
    "total": 100,
    "page": 1,
    "pages": 10
  }
}
```

#### Get Content by ID
```
GET /content/:id

Response:
{
  "success": true,
  "data": {
    "content": { ... }
  }
}
```

#### Upload Content (Creator)
```
POST /content/upload
Authorization: Bearer <access_token>
Content-Type: multipart/form-data

Request:
{
  "title": "My Exclusive Video",
  "description": "Available for subscribers only",
  "file": <binary>,
  "type": "video",
  "tier": "basic"
}

Response:
{
  "success": true,
  "data": {
    "content": { ... }
  }
}
```

### Subscriptions

#### Get Subscriptions
```
GET /subscriptions
Authorization: Bearer <access_token>

Response:
{
  "success": true,
  "data": {
    "subscriptions": [ ... ]
  }
}
```

#### Create Subscription
```
POST /subscriptions
Authorization: Bearer <access_token>

Request:
{
  "creatorId": "...",
  "tier": "basic"
}

Response:
{
  "success": true,
  "data": {
    "subscription": { ... }
  }
}
```

#### Cancel Subscription
```
DELETE /subscriptions/:id
Authorization: Bearer <access_token>

Response:
{
  "success": true,
  "message": "Subscription cancelled"
}
```

### Payments

#### Create Payment Intent
```
POST /payments/intent
Authorization: Bearer <access_token>

Request:
{
  "amount": 9.99,
  "currency": "usd"
}

Response:
{
  "success": true,
  "data": {
    "clientSecret": "...",
    "publishableKey": "..."
  }
}
```

#### Webhook Handler
```
POST /payments/webhook

Stripe webhook for payment events
```

## Error Responses

All errors follow this format:
```
{
  "success": false,
  "message": "Error message",
  "error": { ... }
}
```

Common HTTP Status Codes:
- 200: OK
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 409: Conflict (e.g., user already exists)
- 500: Internal Server Error
