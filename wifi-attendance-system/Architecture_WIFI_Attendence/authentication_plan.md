# Authentication System Plan

## Overview

This document outlines the authentication system for the WiFi Based Attendance System. The system will use JWT (JSON Web Tokens) for secure authentication and authorization.

## Authentication Flow

### Employee Login
1. Employee submits credentials (email/password)
2. Server validates credentials against database
3. If valid, server generates JWT token
4. Server sends token to client
5. Client stores token (localStorage/cookies)
6. Client includes token in Authorization header for subsequent requests

### Admin Login
1. Admin submits credentials (username/password)
2. Server validates credentials against admin database
3. If valid, server generates JWT token with admin role
4. Server sends token to client
5. Client stores token (localStorage/cookies)
6. Client includes token in Authorization header for subsequent requests

## API Endpoints

### Authentication Routes

```
POST /api/auth/login
- Employee login endpoint
- Request body: { email, password }
- Response: { token, user }

POST /api/auth/admin/login
- Admin login endpoint
- Request body: { username, password }
- Response: { token, admin }

POST /api/auth/logout
- Logout endpoint (client-side token removal)
- Request body: { token }
- Response: { message }

GET /api/auth/verify
- Token verification endpoint
- Headers: Authorization: Bearer <token>
- Response: { valid, user }
```

## JWT Implementation

### Token Structure
```
Header:
{
  "alg": "HS256",
  "typ": "JWT"
}

Payload:
{
  "id": "user_id",
  "email": "user_email",
  "role": "employee|admin",
  "iat": "issued_at_timestamp",
  "exp": "expiration_timestamp"
}

Signature:
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  SECRET_KEY
)
```

### Token Expiration
- Access token: 24 hours
- Refresh token: 7 days (optional implementation)

## Security Measures

### Password Security
- Passwords will be hashed using bcrypt with salt rounds = 12
- Password strength validation (min 8 characters, mix of letters, numbers, symbols)

### JWT Security
- Secure SECRET_KEY storage (environment variables)
- Token expiration implementation
- HTTPS only in production
- Secure cookies (HttpOnly, SameSite)

### Rate Limiting
- Implement rate limiting on auth endpoints
- Max 5 failed attempts per IP per 15 minutes
- Temporary IP blocking after repeated failed attempts

### Input Validation
- Email format validation
- Password length and complexity validation
- Sanitization of all input data

## Middleware

### Auth Middleware
```javascript
// Check if user is authenticated
const authenticate = (req, res, next) => {
  // Extract token from header
  // Verify token
  // Attach user to request object
  // Call next()
};

// Check if user is admin
const authorizeAdmin = (req, res, next) => {
  // Check if user role is admin
  // Call next() or return 403
};
```

## Database Models

### Employee Model
```javascript
// employees table
{
  id: INT (PK),
  employee_id: VARCHAR,
  name: VARCHAR,
  email: VARCHAR (UNIQUE),
  password: VARCHAR (hashed),
  role: ENUM('employee'),
  department: VARCHAR,
  position: VARCHAR,
  mac_address: VARCHAR,
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP
}
```

### Admin Model
```javascript
// admins table
{
  id: INT (PK),
  username: VARCHAR (UNIQUE),
  email: VARCHAR (UNIQUE),
  password: VARCHAR (hashed),
  created_at: TIMESTAMP,
  updated_at: TIMESTAMP
}
```

## Error Handling

### Common Authentication Errors
- 400: Invalid request data
- 401: Invalid credentials
- 403: Insufficient permissions
- 429: Too many requests (rate limiting)
- 500: Server errors

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "error": "Error code"
}
```

## Implementation Steps

1. Create authentication controller
2. Implement password hashing with bcrypt
3. Set up JWT token generation and verification
4. Create authentication middleware
5. Implement rate limiting
6. Add input validation and sanitization
7. Create API routes for authentication
8. Test authentication flow
9. Add security headers
10. Document API endpoints