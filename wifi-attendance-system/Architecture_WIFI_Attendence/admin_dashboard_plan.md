# Admin Dashboard Plan

## Overview

This document outlines the implementation plan for the admin dashboard with employee management capabilities. This dashboard will provide administrators with tools to manage employees, view attendance reports, and handle leave requests.

## Dashboard Components

### Main Dashboard Sections

1. **Welcome Section**
   - Personal greeting with admin name
   - Current date and time
   - System status overview

2. **Employee Management**
   - List all employees
   - Add/edit/delete employees
   - Bulk operations
   - Employee search and filtering

3. **Attendance Monitoring**
   - Real-time attendance status
   - Wi-Fi connected devices
   - Attendance reports
   - Manual attendance overrides

4. **Leave Management**
   - View all leave requests
   - Approve/reject leave requests
   - Leave balance management
   - Leave policy configuration

5. **System Configuration**
   - Office location settings
   - Wi-Fi network configuration
   - Attendance policies
   - User roles and permissions

6. **Reports and Analytics**
   - Daily/weekly/monthly summaries
   - Late arrivals tracking
   - Overtime hours calculation
   - Export functionality

## UI Layout

### Dashboard Layout Structure

```mermaid
graph TD
    A[Admin Dashboard] --> B[Header]
    A --> C[Main Content]
    A --> D[Footer]
    
    B --> B1[Logo]
    B --> B2[Admin Profile]
    B --> B3[Navigation]
    
    C --> C1[Welcome Section]
    C --> C2[Employee Management]
    C --> C3[Attendance Monitoring]
    C --> C4[Leave Management]
    C --> C5[System Configuration]
    C --> C6[Reports and Analytics]
    
    D --> D1[Copyright]
    D --> D2[Version Info]
```

### Responsive Design

The dashboard will be fully responsive and work on:
- Desktop browsers
- Tablets
- Mobile devices

## API Endpoints

### Employee Management Routes

```
GET /api/admin/employees
- Get list of all employees
- Query parameters:
    - search: string (name, employee_id, email)
    - department: string
    - status: "active" | "inactive"
    - limit: number (default: 50)
    - offset: number (default: 0)
    - sortBy: "name" | "employee_id" | "department" | "created_at"
    - sortOrder: "asc" | "desc"
- Response: {
    success: boolean,
    data: {
      employees: [
        {
          id: number,
          employeeId: string,
          name: string,
          email: string,
          department: string,
          position: string,
          macAddress: string,
          status: "active" | "inactive",
          createdAt: timestamp
        }
      ],
      pagination: {
        total: number,
        limit: number,
        offset: number
      }
    }
  }

POST /api/admin/employees
- Create a new employee (admin only)
- Request body: {
    employeeId: string,
    name: string,
    email: string,
    password: string,
    department: string,
    position: string,
    macAddress: string (optional)
  }
- Response: {
    success: boolean,
    message: string,
    data: {
      employee: {
        id: number,
        employeeId: string,
        name: string,
        email: string,
        department: string,
        position: string,
        macAddress: string,
        status: "active"
      }
    }
  }

PUT /api/admin/employees/:id
- Update employee information (admin only)
- Path parameters: id (employee ID)
- Request body: {
    employeeId: string,
    name: string,
    email: string,
    department: string,
    position: string,
    macAddress: string,
    status: "active" | "inactive"
  }
- Response: {
    success: boolean,
    message: string,
    data: {
      employee: {
        id: number,
        employeeId: string,
        name: string,
        email: string,
        department: string,
        position: string,
        macAddress: string,
        status: "active" | "inactive"
      }
    }
  }

DELETE /api/admin/employees/:id
- Delete an employee (admin only)
- Path parameters: id (employee ID)
- Response: { success: boolean, message: string }

GET /api/admin/employees/:id
- Get detailed information for a specific employee (admin only)
- Path parameters: id (employee ID)
- Response: {
    success: boolean,
    data: {
      employee: {
        id: number,
        employeeId: string,
        name: string,
        email: string,
        department: string,
        position: string,
        macAddress: string,
        status: "active" | "inactive",
        createdAt: timestamp,
        updatedAt: timestamp
      },
      attendanceHistory: [
        {
          date: string (YYYY-MM-DD),
          checkInTime: timestamp,
          checkOutTime: timestamp || null,
          method: string
        }
      ],
      leaveHistory: [
        {
          startDate: date (YYYY-MM-DD),
          endDate: date (YYYY-MM-DD),
          reason: string,
          status: "pending" | "approved" | "rejected"
        }
      ]
    }
  }
```

### Attendance Monitoring Routes

```
GET /api/admin/attendance/status
- Get real-time attendance status
- Query parameters:
    - date: date (YYYY-MM-DD, default: today)
    - department: string (optional)
- Response: {
    success: boolean,
    data: {
      date: string (YYYY-MM-DD),
      totalEmployees: number,
      present: number,
      absent: number,
      late: number,
      onLeave: number,
      notMarked: number,
      details: [
        {
          employeeId: number,
          name: string,
          employeeIdCode: string,
          status: "present" | "absent" | "late" | "on_leave" | "not_marked",
          checkInTime: timestamp || null,
          method: string || null
        }
      ]
    }
  }

GET /api/admin/attendance/devices
- Get currently connected Wi-Fi devices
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
      ]
    }
  }

POST /api/admin/attendance/manual/:employeeId
- Manually mark attendance for an employee (admin only)
- Path parameters: employeeId (employee ID)
- Request body: {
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

DELETE /api/admin/attendance/record/:id
- Delete an attendance record (admin only)
- Path parameters: id (attendance record ID)
- Response: { success: boolean, message: string }
```

### Leave Management Routes

```
GET /api/admin/leave/requests
- Get all leave requests
- Query parameters:
    - status: "pending" | "approved" | "rejected"
    - startDate: date (YYYY-MM-DD)
    - endDate: date (YYYY-MM-DD)
    - employeeId: number (optional)
    - limit: number (default: 50)
    - offset: number (default: 0)
- Response: {
    success: boolean,
    data: {
      leaves: [
        {
          id: number,
          employeeId: number,
          employeeName: string,
          employeeIdCode: string,
          startDate: date (YYYY-MM-DD),
          endDate: date (YYYY-MM-DD),
          reason: string,
          status: "pending" | "approved" | "rejected",
          createdAt: timestamp
        }
      ],
      pagination: {
        total: number,
        limit: number,
        offset: number
      }
    }
  }

PUT /api/admin/leave/requests/:id
- Update leave request status (approve/reject)
- Path parameters: id (leave request ID)
- Request body: {
    status: "approved" | "rejected",
    remarks: string (optional)
  }
- Response: {
    success: boolean,
    message: string,
    data: {
      leave: {
        id: number,
        employeeId: number,
        startDate: date (YYYY-MM-DD),
        endDate: date (YYYY-MM-DD),
        reason: string,
        status: "approved" | "rejected",
        remarks: string || null,
        createdAt: timestamp,
        updatedAt: timestamp
      }
    }
  }

GET /api/admin/leave/balance/:employeeId
- Get leave balance for an employee
- Path parameters: employeeId (employee ID)
- Response: {
    success: boolean,
    data: {
      employeeId: number,
      annual: number,
      sick: number,
      casual: number,
      used: {
        annual: number,
        sick: number,
        casual: number
      }
    }
  }

PUT /api/admin/leave/balance/:employeeId
- Update leave balance for an employee (admin only)
- Path parameters: employeeId (employee ID)
- Request body: {
    annual: number,
    sick: number,
    casual: number
  }
- Response: {
    success: boolean,
    message: string,
    data: {
      leaveBalance: {
        employeeId: number,
        annual: number,
        sick: number,
        casual: number
      }
    }
  }
```

### System Configuration Routes

```
GET /api/admin/config
- Get system configuration (admin only)
- Response: {
    success: boolean,
    data: {
      officeLocation: {
        latitude: number,
        longitude: number,
        radius: number,
        address: string
      },
      wifiSettings: {
        networkInterface: string,
        subnet: string,
        gateway: string,
        scanInterval: number
      },
      attendancePolicies: {
        officeStartTime: string (HH:MM),
        officeEndTime: string (HH:MM),
        lateThreshold: number (minutes)
      }
    }
  }

PUT /api/admin/config
- Update system configuration (admin only)
- Request body: {
    officeLocation: {
      latitude: number,
      longitude: number,
      radius: number,
      address: string
    },
    wifiSettings: {
      networkInterface: string,
      subnet: string,
      gateway: string,
      scanInterval: number
    },
    attendancePolicies: {
      officeStartTime: string (HH:MM),
      officeEndTime: string (HH:MM),
      lateThreshold: number (minutes)
    }
  }
- Response: { success: boolean, message: string }

POST /api/admin/config/qr-generate
- Generate QR code for attendance (admin only)
- Request body: { date: string (YYYY-MM-DD, optional) }
- Response: {
    success: boolean,
    message: string,
    data: {
      qrCode: string (base64 encoded image),
      expiresAt: timestamp
    }
  }
```

## Data Visualization

### Charts and Graphs

1. **Attendance Overview**
   - Pie chart showing present/absent/late/on leave statistics
   - Bar chart comparing daily attendance

2. **Department-wise Attendance**
   - Stacked bar chart showing attendance by department
   - Comparison over time periods

3. **Late Arrivals Tracking**
   - Line chart showing late arrivals trend
   - Department-wise comparison

4. **Leave Requests Status**
   - Pie chart showing approved/pending/rejected leaves
   - Monthly leave request volume

## User Interaction Features

### Quick Actions

1. **Employee Management**
   - Add new employee button
   - Bulk import/export employees
   - Edit employee details

2. **Attendance Actions**
   - Trigger Wi-Fi scan manually
   - Mark attendance for employee
   - View connected devices

3. **Leave Management**
   - Quick approve/reject buttons
   - Filter by leave status
   - View leave details

4. **System Configuration**
   - Update office location
   - Configure Wi-Fi settings
   - Set attendance policies

### Filters and Search

1. **Employee Filters**
   - Search by name, ID, email
   - Filter by department
   - Filter by status (active/inactive)

2. **Attendance Filters**
   - Filter by date range
   - Filter by attendance method
   - Filter by status (present, late, absent)

3. **Leave Filters**
   - Filter by leave status
   - Filter by date range
   - Filter by employee or department

## Security Considerations

### Admin Access Control
1. Only admins can access dashboard
2. Role-based permissions for different admin types
3. Activity logging for all admin actions
4. Two-factor authentication for admin login

### Data Protection
1. Encrypt sensitive employee data
2. Secure data transmission
3. Audit trails for all modifications
4. Comply with data protection regulations

## Error Handling

### Common Errors
- Unauthorized access
- Invalid employee data
- Database connection errors
- Configuration validation errors

### Error Display
- User-friendly error messages
- Clear indication of what went wrong
- Suggestions for resolution
- Option to retry or contact support

## Implementation Steps

1. Design admin dashboard UI layout
2. Create employee management components
3. Implement attendance monitoring views
4. Add leave management functionality
5. Create system configuration panels
6. Implement reporting and analytics
7. Add data visualization components
8. Implement filters and search
9. Add responsive design
10. Test admin dashboard functionality

## Testing Scenarios

### Positive Cases
- Admin dashboard loads with correct data
- Employee management functions work
- Attendance monitoring displays correctly
- Leave requests can be approved/rejected

### Edge Cases
- Large number of employees
- High volume of attendance records
- Multiple pending leave requests
- Invalid configuration values

### Error Cases
- Unauthorized access attempts
- Database unavailable
- Invalid employee data
- Configuration save failures

## Performance Considerations

### Data Loading
- Efficient queries for employee data
- Pagination for large data sets
- Caching of configuration data
- Real-time updates for monitoring

### UI Performance
- Optimized rendering of charts
- Efficient filtering and sorting
- Minimal re-renders
- Progressive loading of components

## Integration Points

### Authentication Integration
- Verify admin identity
- Display personalized dashboard
- Control access to admin features

### Employee Management Integration
- CRUD operations for employees
- Bulk import/export functionality
- Employee status management

### Attendance System Integration
- View all attendance records
- Manual attendance marking
- Wi-Fi device monitoring

### Leave Management Integration
- View and process leave requests
- Leave balance management
- Leave policy configuration

### Reporting Integration
- Generate comprehensive reports
- Export data in various formats
- Analytics dashboard