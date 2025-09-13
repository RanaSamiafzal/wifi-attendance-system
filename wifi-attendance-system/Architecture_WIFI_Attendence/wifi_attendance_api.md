# Wi-Fi Based Attendance API Endpoints

## Overview

This document outlines the API endpoints for the Wi-Fi based attendance marking system. These endpoints will handle automatic attendance marking when employees connect to the office Wi-Fi network.

## API Endpoints

### Wi-Fi Attendance Routes

```
POST /api/attendance/wifi/scan
- Trigger a network scan and mark attendance for connected employees
- Request body: { force: boolean } (optional)
- Response: { 
    success: boolean,
    message: string,
    data: {
      scannedAt: timestamp,
      totalDevices: number,
      matchedEmployees: number,
      attendanceRecords: []
    }
  }

GET /api/attendance/wifi/status
- Get the current status of the Wi-Fi attendance system
- Response: {
    success: boolean,
    data: {
      isEnabled: boolean,
      lastScan: timestamp,
      nextScan: timestamp,
      scanInterval: number,
      connectedDevices: number,
      matchedEmployees: number
    }
  }

POST /api/attendance/wifi/toggle
- Enable or disable automatic Wi-Fi scanning
- Request body: { enabled: boolean }
- Response: { success: boolean, message: string }

GET /api/attendance/wifi/devices
- Get list of currently connected devices
- Query parameters: 
    - limit: number (default: 50)
    - offset: number (default: 0)
    - filter: string (filter by MAC/IP/employee)
- Response: {
    success: boolean,
    data: {
      devices: [
        {
          ipAddress: string,
          macAddress: string,
          hostname: string,
          vendor: string,
          connectedAt: timestamp,
          employee: {
            id: number,
            name: string,
            employeeId: string
          } || null
        }
      ],
      pagination: {
        total: number,
        limit: number,
        offset: number
      }
    }
  }

POST /api/attendance/wifi/manual
- Manually mark attendance for an employee by MAC address
- Request body: { 
    macAddress: string,
    employeeId: number (optional, if not provided will match from database)
  }
- Response: {
    success: boolean,
    message: string,
    data: {
      attendance: {
        id: number,
        employeeId: number,
        checkInTime: timestamp,
        method: "wifi",
        ipAddress: string,
        macAddress: string
      },
      employee: {
        id: number,
        name: string,
        employeeId: string
      }
    } || null
  }

GET /api/attendance/wifi/history
- Get attendance history for Wi-Fi based check-ins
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
          ipAddress: string,
          macAddress: string
        }
      ],
      pagination: {
        total: number,
        limit: number,
        offset: number
      }
    }
  }

DELETE /api/attendance/wifi/record/:id
- Delete a specific Wi-Fi attendance record (admin only)
- Path parameters: id (attendance record ID)
- Response: { success: boolean, message: string }
```

## Request/Response Examples

### POST /api/attendance/wifi/scan
**Request:**
```json
{
  "force": true
}
```

**Response:**
```json
{
  "success": true,
  "message": "Attendance marked for 5 employees",
  "data": {
    "scannedAt": "2023-05-15T10:30:00Z",
    "totalDevices": 12,
    "matchedEmployees": 5,
    "attendanceRecords": [
      {
        "id": 101,
        "employeeId": 123,
        "checkInTime": "2023-05-15T10:25:30Z",
        "method": "wifi",
        "ipAddress": "192.168.1.105",
        "macAddress": "00:1A:2B:3C:4D:5E"
      }
    ]
  }
}
```

### GET /api/attendance/wifi/devices
**Response:**
```json
{
  "success": true,
  "data": {
    "devices": [
      {
        "ipAddress": "192.168.1.105",
        "macAddress": "00:1A:2B:3C:4D:5E",
        "hostname": "Johns-iPhone",
        "vendor": "Apple Inc.",
        "connectedAt": "2023-05-15T10:20:00Z",
        "employee": {
          "id": 123,
          "name": "John Doe",
          "employeeId": "EMP001"
        }
      },
      {
        "ipAddress": "192.168.1.110",
        "macAddress": "00:2A:3B:4C:5D:6E",
        "hostname": "Janes-Laptop",
        "vendor": "Dell Inc.",
        "connectedAt": "2023-05-15T10:22:15Z",
        "employee": null
      }
    ],
    "pagination": {
      "total": 12,
      "limit": 50,
      "offset": 0
    }
  }
}
```

## Error Handling

### Common Error Responses

**400 Bad Request**
```json
{
  "success": false,
  "message": "Invalid MAC address format",
  "error": "INVALID_MAC_ADDRESS"
}
```

**401 Unauthorized**
```json
{
  "success": false,
  "message": "Authentication required",
  "error": "UNAUTHORIZED"
}
```

**403 Forbidden**
```json
{
  "success": false,
  "message": "Admin access required",
  "error": "FORBIDDEN"
}
```

**404 Not Found**
```json
{
  "success": false,
  "message": "Attendance record not found",
  "error": "RECORD_NOT_FOUND"
}
```

**500 Internal Server Error**
```json
{
  "success": false,
  "message": "Failed to scan network",
  "error": "NETWORK_SCAN_FAILED"
}
```

## Data Validation

### MAC Address Format
- Valid format: XX:XX:XX:XX:XX:XX
- Case insensitive
- Hyphens or colons as separators

### IP Address Format
- Valid IPv4 format: XXX.XXX.XXX.XXX
- Valid IPv6 format: XXXX:XXXX:XXXX:XXXX:XXXX:XXXX:XXXX:XXXX

### Date Format
- ISO 8601 format: YYYY-MM-DD
- Timestamps: YYYY-MM-DDTHH:MM:SSZ

## Rate Limiting

- Scan endpoint: 1 request per minute per user
- Device listing: 10 requests per minute per user
- Manual attendance: 5 requests per minute per user

## Security Considerations

### Authentication
- All endpoints require valid JWT token
- Admin endpoints require admin role
- Tokens must be refreshed periodically

### Input Sanitization
- All input data is sanitized
- MAC addresses are validated
- IP addresses are validated
- Dates are validated

### Data Privacy
- Employee personal information is only accessible to authorized users
- Attendance data is encrypted in transit
- Access logs are maintained for security auditing

## Implementation Notes

### Database Queries
- Efficient queries with proper indexing
- Pagination for large result sets
- Caching for frequently accessed data

### Performance Optimization
- Background processing for network scans
- Connection pooling for database access
- Response compression for large payloads

### Monitoring
- API usage logging
- Error rate tracking
- Performance metrics collection