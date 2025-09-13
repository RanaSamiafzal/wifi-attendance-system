# Wi-Fi Detection Module Plan

## Overview

This document outlines the implementation plan for the Wi-Fi detection module in the WiFi Based Attendance System. The module will automatically detect when employees connect to the office Wi-Fi network and mark their attendance accordingly.

## Technical Approach

### Network Scanning Method

We'll use ARP (Address Resolution Protocol) scanning to discover devices on the local network. This approach allows us to:

1. Identify all devices currently connected to the network
2. Extract MAC addresses of connected devices
3. Match MAC addresses with registered employees
4. Automatically mark attendance for matched employees

### Required Libraries

For Node.js implementation, we'll use:
- `node-arp`: To retrieve ARP table entries
- `netmask`: To determine network range
- `ping`: To verify device connectivity

### Implementation Strategy

1. Configure network parameters (subnet, gateway)
2. Scan network for connected devices
3. Extract MAC addresses from ARP table
4. Match MAC addresses with employee records
5. Mark attendance for matched employees
6. Handle edge cases and errors

## System Workflow

### Wi-Fi Attendance Process

```mermaid
flowchart TD
    A[Start Network Scan] --> B[Retrieve ARP Table]
    B --> C[Extract Connected Devices]
    C --> D[Filter by Office Network]
    D --> E[Get MAC Addresses]
    E --> F[Match with Employee Records]
    F --> G{Match Found?}
    G -- Yes --> H[Mark Attendance]
    G -- No --> I[Log Unknown Device]
    H --> J[Update Attendance Record]
    I --> J
    J --> K[End]
```

## Data Structures

### Device Object
```javascript
{
  ipAddress: "192.168.1.105",
  macAddress: "00:1A:2B:3C:4D:5E",
  vendor: "Apple Inc.",
  lastSeen: "2023-05-15T10:30:00Z",
  hostname: "Johns-iPhone"
}
```

### Attendance Record
```javascript
{
  employeeId: 123,
  checkInTime: "2023-05-15T10:30:00Z",
  method: "wifi",
  ipAddress: "192.168.1.105",
  macAddress: "00:1A:2B:3C:4D:5E",
  location: "Office Network"
}
```

## API Endpoints

### Wi-Fi Attendance Routes

```
POST /api/attendance/wifi/check
- Check current Wi-Fi connections and mark attendance
- Request body: { force: boolean }
- Response: { processed: number, marked: number, errors: [] }

GET /api/attendance/wifi/devices
- Get list of currently connected devices
- Response: { devices: [], timestamp: "" }

POST /api/attendance/wifi/manual
- Manually trigger attendance for a specific MAC address
- Request body: { macAddress: "" }
- Response: { success: boolean, employee: {} }
```

## Configuration Settings

### Network Configuration
```javascript
{
  networkInterface: "eth0",  // Network interface to scan
  subnet: "192.168.1.0/24",  // Network subnet
  gateway: "192.168.1.1",    // Gateway IP
  scanInterval: 300000,      // Scan interval in milliseconds (5 minutes)
  timeout: 5000              // Scan timeout in milliseconds
}
```

## Security Considerations

### MAC Address Spoofing Prevention
1. Implement IP-MAC binding validation
2. Track device connection patterns
3. Flag suspicious activities
4. Require periodic re-authentication

### Network Security
1. Limit network scanning to office subnet only
2. Implement proper error handling
3. Sanitize all input data
4. Log all scanning activities

## Error Handling

### Common Errors
- Network interface not found
- Permission denied for network scanning
- Database connection failures
- MAC address not found in employee records
- Duplicate attendance marking

### Error Response Format
```json
{
  "success": false,
  "message": "Error description",
  "error": "ERROR_CODE",
  "details": {}
}
```

## Implementation Steps

1. Set up network scanning environment
2. Implement ARP table retrieval
3. Create device matching algorithm
4. Develop attendance marking logic
5. Add configuration management
6. Implement security measures
7. Create API endpoints
8. Add logging and monitoring
9. Test with various network scenarios
10. Optimize performance

## Testing Scenarios

### Positive Cases
- Employee connects to office Wi-Fi
- Multiple employees connect simultaneously
- Employee reconnects after disconnection
- Device with registered MAC address connects

### Edge Cases
- Unknown device connects to network
- Employee device MAC address not registered
- Network scanning timeout
- Database unavailable during scan
- Duplicate attendance attempt

### Error Cases
- Invalid network configuration
- Insufficient permissions for network scanning
- Network interface not available
- Database connection failure

## Performance Considerations

### Optimization Strategies
1. Cache employee MAC address mappings
2. Limit scanning frequency to prevent network congestion
3. Use efficient data structures for device matching
4. Implement background scanning with job queues
5. Add pagination for large device lists

### Resource Management
1. Monitor memory usage during scans
2. Limit concurrent network operations
3. Implement proper cleanup of resources
4. Handle large ARP tables efficiently

## Integration Points

### Database Integration
- Query employee records by MAC address
- Insert attendance records
- Update employee last seen information

### Authentication Integration
- Verify admin permissions for manual triggers
- Log scanning activities with user context

### Reporting Integration
- Provide data for attendance reports
- Track Wi-Fi based attendance statistics