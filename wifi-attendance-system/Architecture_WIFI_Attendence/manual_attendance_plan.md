# Manual Attendance System Plan

## Overview

This document outlines the implementation plan for the manual attendance system. This feature will serve as a fallback method for employees to mark their attendance when other methods (Wi-Fi, QR code, GPS) are not available or reliable.

## Technical Approach

### Manual Attendance Methods

We'll implement several manual attendance options:

1. Simple button click ("Mark Attendance")
2. OTP-based attendance
3. Manual time entry (for corrections)
4. Admin manual marking (for special cases)

### Implementation Details

For the basic manual attendance:
- Simple API endpoint that marks attendance when called
- Timestamp automatically generated on server
- Employee ID from JWT token

For OTP-based attendance:
- Generate time-limited OTP codes
- Send OTP to employee email or SMS
- Validate OTP before marking attendance

## System Workflow

### Basic Manual Attendance Process

```mermaid
flowchart TD
    A[Employee clicks "Mark Attendance"] --> B[Verify authentication]
    B --> C[Check if already marked today]
    C --> D{Already marked?}
    D -- Yes --> E[Show error message]
    D -- No --> F[Mark attendance]
    F --> G[Update attendance record]
    G --> H[Show success message]
    E --> H
```

### OTP-Based Attendance Process

```mermaid
flowchart TD
    A[Employee requests OTP attendance] --> B[Generate OTP]
    B --> C[Send OTP to employee]
    C --> D[Employee enters OTP]
    D --> E[Validate OTP]
    E --> F{Valid OTP?}
    F -- Yes --> G[Mark attendance]
    F -- No --> H[Show error message]
    G --> I[Update attendance record]
    H --> J[Allow retry or send new OTP]
    I --> K[Show success message]
    J --> D
```

## API Endpoints

### Manual Attendance Routes

```
POST /api/attendance/manual/mark
- Mark attendance manually
- Request body: { }
- Response: { 
    success: boolean,
    message: string,
    data: {
      attendance: {
        id: number,
        employeeId: number,
        checkInTime: timestamp,
        method: "manual"
      }
    }
  }

POST /api/attendance/manual/otp/request
- Request OTP for attendance marking
- Request body: { method: "email" | "sms" }
- Response: { 
    success: boolean,
    message: string,
    data: {
      otpId: string,
      expiresAt: timestamp
    }
  }

POST /api/attendance/manual/otp/verify
- Verify OTP and mark attendance
- Request body: { 
    otpId: string,
    otpCode: string
  }
- Response: { 
    success: boolean,
    message: string,
    data: {
      attendance: {
        id: number,
        employeeId: number,
        checkInTime: timestamp,
        method: "manual_otp"
      } || null
    }
  }

POST /api/attendance/manual/admin-mark
- Mark attendance manually by admin (admin only)
- Request body: { 
    employeeId: number,
    date: string (YYYY-MM-DD),
    checkInTime: timestamp,
    checkOutTime: timestamp (optional)
  }
- Response: { 
    success: boolean,
    message: string,
    data: {
      attendance: {
        id: number,
        employeeId: number,
        checkInTime: timestamp,
        checkOutTime: timestamp || null,
        method: "manual_admin"
      }
    }
  }

GET /api/attendance/manual/history
- Get manual attendance history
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
          checkOutTime: timestamp || null,
          method: "manual" | "manual_otp" | "manual_admin"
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

### OTP Object
```javascript
{
  id: "uuid",
  employeeId: 123,
  otpCode: "123456",
  method: "email" | "sms",
  expiresAt: "2023-05-15T10:30:00Z",
  usedAt: "2023-05-15T10:25:30Z" || null,
  createdAt: "2023-05-15T10:20:00Z"
}
```

### Manual Attendance Record
```javascript
{
  id: 101,
  employeeId: 123,
  checkInTime: "2023-05-15T09:15:30Z",
  checkOutTime: "2023-05-15T17:30:00Z" || null,
  method: "manual" | "manual_otp" | "manual_admin",
  createdAt: "2023-05-15T09:15:30Z"
}
```

## Database Schema

### OTP Codes Table
```sql
CREATE TABLE otp_codes (
    id VARCHAR(36) PRIMARY KEY,
    employee_id INT NOT NULL,
    otp_code VARCHAR(6) NOT NULL,
    method ENUM('email', 'sms') NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    used_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    INDEX idx_employee_expires (employee_id, expires_at),
    INDEX idx_expires_at (expires_at)
);
```

## Security Considerations

### OTP Security
1. Short expiration time (5-10 minutes)
2. One-time use only
3. Secure generation of OTP codes
4. Rate limiting on OTP requests
5. Logging of OTP activities

### Manual Attendance Validation
1. Verify employee authentication
2. Check for duplicate attendance marks
3. Validate timestamps
4. Admin authorization for admin-marked attendance

### Data Protection
1. Encrypt sensitive data in transit
2. Implement access controls
3. Audit attendance marking activities
4. Comply with privacy regulations

## Error Handling

### Common Errors
- Duplicate attendance attempt
- OTP expired
- Invalid OTP code
- Unauthorized admin access
- Database connection errors

### Error Response Format
```json
{
  "success": false,
  "message": "Attendance already marked for today",
  "error": "ATTENDANCE_ALREADY_MARKED"
}
```

## Implementation Steps

1. Set up basic manual attendance endpoint
2. Implement duplicate attendance checking
3. Create OTP generation and validation system
4. Set up OTP delivery mechanisms (email/SMS)
5. Implement admin manual marking functionality
6. Add security measures and validation
7. Create API endpoints
8. Test manual attendance methods
9. Optimize user experience
10. Implement privacy protection measures

## Testing Scenarios

### Positive Cases
- Employee marks attendance manually
- OTP is generated and sent successfully
- Valid OTP marks attendance
- Admin marks attendance for employee

### Edge Cases
- Employee tries to mark attendance twice
- OTP expires before use
- Multiple OTP requests in short time
- Admin marking with invalid employee ID

### Error Cases
- Invalid OTP code entered
- Unauthorized admin access attempt
- Database unavailable during marking
- OTP delivery failure

## Performance Considerations

### OTP Processing
- Efficient OTP generation algorithms
- Caching of OTP codes
- Cleanup of expired OTPs

### Attendance Marking
- Fast attendance marking process
- Minimal processing time for validation
- Optimized database queries

## Integration Points

### Database Integration
- Store OTP codes with expiration dates
- Link attendance records to manual methods
- Query attendance history by manual method

### Authentication Integration
- Verify employee identity before marking attendance
- Admin access required for admin marking

### Reporting Integration
- Provide data for attendance reports
- Track manual attendance statistics

### Notification Integration
- Send OTP codes via email or SMS
- Notify admin of manual attendance marks