# QR Code Attendance System Plan

## Overview

This document outlines the implementation plan for the QR code based attendance system. This feature will serve as a backup method for employees to mark their attendance when Wi-Fi detection is not available or reliable.

## Technical Approach

### QR Code Generation

We'll use the `qrcode` library for Node.js to generate QR codes. Each QR code will be:

1. Unique to the day (or shorter time period)
2. Contain a timestamp and validation token
3. Include a checksum for verification
4. Have an expiration time

### QR Code Content Structure

```json
{
  "timestamp": "2023-05-15T00:00:00Z",
  "token": "randomly_generated_token",
  "checksum": "hash_of_other_fields",
  "expiresAt": "2023-05-15T23:59:59Z"
}
```

### QR Code Scanning

For scanning, we'll use the browser's camera API with a QR code scanning library like `jsQR` or `qrcode-reader` to decode the QR codes.

## System Workflow

### QR Code Generation Process

```mermaid
flowchart TD
    A[Admin requests QR code] --> B[Generate unique token]
    B --> C[Create QR data object]
    C --> D[Add timestamp and expiration]
    D --> E[Calculate checksum]
    E --> F[Generate QR code image]
    F --> G[Store QR code data in DB]
    G --> H[Return QR code to admin]
```

### QR Code Scanning Process

```mermaid
flowchart TD
    A[Employee scans QR code] --> B[Decode QR content]
    B --> C[Validate checksum]
    C --> D[Check expiration]
    D --> E{Valid?}
    E -- Yes --> F[Mark attendance]
    E -- No --> G[Show error message]
    F --> H[Update attendance record]
    H --> I[Show success message]
    G --> I
```

## API Endpoints

### QR Code Attendance Routes

```
POST /api/attendance/qr/generate
- Generate a new QR code for attendance marking
- Request body: { date: string (YYYY-MM-DD, optional) }
- Response: { 
    success: boolean,
    message: string,
    data: {
      qrCode: string (base64 encoded image),
      expiresAt: timestamp,
      date: string (YYYY-MM-DD)
    }
  }

GET /api/attendance/qr/status
- Get the status of the current QR code
- Response: {
    success: boolean,
    data: {
      isActive: boolean,
      expiresAt: timestamp,
      date: string (YYYY-MM-DD)
    }
  }

POST /api/attendance/qr/scan
- Mark attendance using scanned QR code
- Request body: { 
    qrData: {
      timestamp: string,
      token: string,
      checksum: string
    }
  }
- Response: {
    success: boolean,
    message: string,
    data: {
      attendance: {
        id: number,
        employeeId: number,
        checkInTime: timestamp,
        method: "qr",
        date: string (YYYY-MM-DD)
      }
    } || null
  }

GET /api/attendance/qr/history
- Get QR code based attendance history
- Query parameters:
    - startDate: date (YYYY-MM-DD)
    - endDate: date (YYYY-MM-DD)
    - employeeId: number (optional)
    - limit: number (default: 50)
    - offset: number (default: 0)
- Response: {
    success: boolean,
    data: {
      attendance: [
        {
          id: number,
          employeeId: number,
          employeeName: string,
          employeeIdCode: string,
          checkInTime: timestamp,
          date: string (YYYY-MM-DD)
        }
      ],
      pagination: {
        total: number,
        limit: number,
        offset: number
      }
    }
  }
```

## Data Structures

### QR Code Object
```javascript
{
  id: 1,
  date: "2023-05-15",
  token: "abc123xyz",
  checksum: "hash123",
  expiresAt: "2023-05-15T23:59:59Z",
  createdAt: "2023-05-15T00:00:00Z"
}
```

### QR Attendance Record
```javascript
{
  id: 101,
  employeeId: 123,
  qrCodeId: 1,
  checkInTime: "2023-05-15T09:15:30Z",
  checkOutTime: "2023-05-15T17:30:00Z" || null,
  method: "qr",
  createdAt: "2023-05-15T09:15:30Z"
}
```

## Database Schema

### QR Codes Table
```sql
CREATE TABLE qr_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NOT NULL,
    token VARCHAR(50) UNIQUE NOT NULL,
    checksum VARCHAR(64) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_date (date),
    INDEX idx_token (token)
);
```

## Security Considerations

### QR Code Security
1. Unique tokens for each QR code
2. Short expiration time (daily)
3. Checksum validation to prevent tampering
4. Rate limiting on generation and scanning
5. Logging of all QR code activities

### Token Generation
- Use cryptographically secure random generator
- Tokens should be at least 32 characters
- Include timestamp in token generation

### Validation Process
1. Verify checksum matches content
2. Check if QR code is expired
3. Ensure employee hasn't already scanned today
4. Validate employee authentication

## Error Handling

### Common Errors
- Invalid QR code format
- Expired QR code
- Duplicate scan attempt
- Token validation failure
- Database connection errors

### Error Response Format
```json
{
  "success": false,
  "message": "QR code has expired",
  "error": "QR_CODE_EXPIRED"
}
```

## Implementation Steps

1. Set up QR code generation library
2. Implement QR code data structure
3. Create QR code generation algorithm
4. Add checksum validation
5. Implement QR code storage in database
6. Set up QR code scanning in frontend
7. Create attendance marking logic for QR scans
8. Add security measures and validation
9. Create API endpoints
10. Test QR code generation and scanning
11. Optimize QR code display and scanning performance

## Testing Scenarios

### Positive Cases
- Admin generates QR code successfully
- Employee scans valid QR code
- Attendance is marked correctly
- QR code expires at the correct time

### Edge Cases
- Employee scans QR code multiple times
- QR code scanned after expiration
- Invalid QR code scanned
- Network issues during scanning

### Error Cases
- Database unavailable during generation
- Camera permission denied
- QR code decoding fails
- Checksum validation fails

## Performance Considerations

### QR Code Generation
- Cache recently generated QR codes
- Use efficient algorithms for checksum calculation
- Limit generation frequency

### QR Code Scanning
- Optimize camera access
- Fast QR code decoding
- Minimal processing time for validation

## Integration Points

### Database Integration
- Store QR codes with expiration dates
- Link attendance records to QR codes
- Query attendance history by QR method

### Authentication Integration
- Verify employee identity before marking attendance
- Admin access required for QR code generation

### Reporting Integration
- Provide data for attendance reports
- Track QR code based attendance statistics