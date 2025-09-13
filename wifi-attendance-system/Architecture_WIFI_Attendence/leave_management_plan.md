# Leave Management System Plan

## Overview

This document outlines the implementation plan for the leave request and approval system. This feature will allow employees to request time off and administrators to approve or reject these requests.

## System Components

### Leave Types

1. **Annual Leave**
   - Regular vacation time
   - Accrued based on employment duration

2. **Sick Leave**
   - For illness or medical appointments
   - Limited days per year

3. **Casual Leave**
   - For personal emergencies or events
   - Limited days per year

4. **Maternity/Paternity Leave**
   - For new parents
   - Extended duration

5. **Unpaid Leave**
   - Leave without pay
   - Requires special approval

### Leave Status

1. **Pending**
   - Newly submitted leave request
   - Awaiting approval

2. **Approved**
   - Leave request accepted
   - Attendance marked as on leave

3. **Rejected**
   - Leave request denied
   - Employee notified of rejection

## Workflow

### Employee Leave Request Process

```mermaid
flowchart TD
    A[Employee submits leave request] --> B[Validate request data]
    B --> C[Check leave balance]
    C --> D{Sufficient balance?}
    D -- Yes --> E[Save request as pending]
    D -- No --> F[Show insufficient balance error]
    E --> G[Notify admin of new request]
    F --> H[Show error to employee]
    G --> I[Show success message to employee]
```

### Admin Leave Approval Process

```mermaid
flowchart TD
    A[Admin views leave requests] --> B[Select request to process]
    B --> C[Review request details]
    C --> D{Approve or Reject?}
    D -- Approve --> E[Update request status to approved]
    D -- Reject --> F[Update request status to rejected]
    E --> G[Update leave balance]
    F --> G
    G --> H[Notify employee of decision]
    H --> I[Show confirmation to admin]
```

## API Endpoints

### Employee Leave Routes

```
POST /api/employee/leave/request
- Submit a new leave request
- Request body: {
    leaveType: "annual" | "sick" | "casual" | "maternity" | "paternity" | "unpaid",
    startDate: date (YYYY-MM-DD),
    endDate: date (YYYY-MM-DD),
    reason: string,
    attachment: string (base64 encoded file, optional)
  }
- Response: {
    success: boolean,
    message: string,
    data: {
      leaveRequest: {
        id: number,
        employeeId: number,
        leaveType: string,
        startDate: date (YYYY-MM-DD),
        endDate: date (YYYY-MM-DD),
        reason: string,
        status: "pending",
        createdAt: timestamp
      }
    }
  }

GET /api/employee/leave/history
- Get employee leave request history
- Query parameters:
    - status: "pending" | "approved" | "rejected"
    - startDate: date (YYYY-MM-DD)
    - endDate: date (YYYY-MM-DD)
    - limit: number (default: 50)
    - offset: number (default: 0)
- Response: {
    success: boolean,
    data: {
      leaves: [
        {
          id: number,
          leaveType: string,
          startDate: date (YYYY-MM-DD),
          endDate: date (YYYY-MM-DD),
          reason: string,
          status: "pending" | "approved" | "rejected",
          remarks: string || null,
          createdAt: timestamp,
          updatedAt: timestamp
        }
      ],
      pagination: {
        total: number,
        limit: number,
        offset: number
      }
    }
  }

DELETE /api/employee/leave/request/:id
- Cancel a pending leave request
- Path parameters: id (leave request ID)
- Response: { success: boolean, message: string }
```

### Admin Leave Routes

```
GET /api/admin/leave/requests
- Get all leave requests (admin only)
- Query parameters:
    - status: "pending" | "approved" | "rejected"
    - startDate: date (YYYY-MM-DD)
    - endDate: date (YYYY-MM-DD)
    - employeeId: number (optional)
    - department: string (optional)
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
          department: string,
          leaveType: string,
          startDate: date (YYYY-MM-DD),
          endDate: date (YYYY-MM-DD),
          reason: string,
          attachment: string (file URL, optional),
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
        leaveType: string,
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

GET /api/admin/leave/requests/:id
- Get detailed information for a specific leave request
- Path parameters: id (leave request ID)
- Response: {
    success: boolean,
    data: {
      leave: {
        id: number,
        employeeId: number,
        employeeName: string,
        employeeIdCode: string,
        department: string,
        leaveType: string,
        startDate: date (YYYY-MM-DD),
        endDate: date (YYYY-MM-DD),
        reason: string,
        attachment: string (file URL, optional),
        status: "pending" | "approved" | "rejected",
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
      maternity: number,
      paternity: number,
      unpaid: number,
      used: {
        annual: number,
        sick: number,
        casual: number,
        maternity: number,
        paternity: number
      }
    }
  }

PUT /api/admin/leave/balance/:employeeId
- Update leave balance for an employee (admin only)
- Path parameters: employeeId (employee ID)
- Request body: {
    annual: number,
    sick: number,
    casual: number,
    maternity: number,
    paternity: number
  }
- Response: {
    success: boolean,
    message: string,
    data: {
      leaveBalance: {
        employeeId: number,
        annual: number,
        sick: number,
        casual: number,
        maternity: number,
        paternity: number
      }
    }
  }
```

## Database Schema

### Leave Requests Table
```sql
CREATE TABLE leave_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    leave_type ENUM('annual', 'sick', 'casual', 'maternity', 'paternity', 'unpaid') NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason TEXT NOT NULL,
    attachment VARCHAR(255),  -- File path or URL
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    INDEX idx_employee_status (employee_id, status),
    INDEX idx_status (status),
    INDEX idx_date_range (start_date, end_date)
);
```

### Leave Balances Table
```sql
CREATE TABLE leave_balances (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT UNIQUE NOT NULL,
    annual INT DEFAULT 0,
    sick INT DEFAULT 0,
    casual INT DEFAULT 0,
    maternity INT DEFAULT 0,
    paternity INT DEFAULT 0,
    unpaid INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);
```

## UI Components

### Employee Leave Request Form

1. **Leave Type Selection**
   - Dropdown with available leave types
   - Display of remaining balance for each type

2. **Date Selection**
   - Start date picker
   - End date picker
   - Validation for date ranges

3. **Reason Field**
   - Text area for leave reason
   - Character limit enforcement

4. **Attachment Upload**
   - File upload component (optional)
   - Supported file types: PDF, JPG, PNG
   - File size limit: 5MB

5. **Submit/Cancel Buttons**
   - Submit button to send request
   - Cancel button to discard form

### Leave History View

1. **Leave List**
   - Table showing past leave requests
   - Color-coded status indicators
   - Sortable columns

2. **Filter Options**
   - Filter by leave type
   - Filter by status
   - Filter by date range

3. **Detailed View**
   - Modal or page showing leave details
   - Attachment preview
   - Admin remarks display

### Admin Leave Management

1. **Leave Requests Dashboard**
   - Table showing all pending requests
   - Quick approve/reject buttons
   - Detailed view link

2. **Leave Request Details**
   - Full request information
   - Attachment preview
   - Approval/rejection form

3. **Leave Balance Management**
   - View and edit employee leave balances
   - Bulk update capability
   - History tracking

## Security Considerations

### Data Access
1. Employees can only view their own leave requests
2. Admins can view all leave requests
3. Proper authentication for all endpoints
4. Role-based access control

### File Security
1. Validate file types and sizes
2. Store attachments securely
3. Limit access to attachments
4. Scan files for malware

### Privacy Protection
1. Only display necessary employee information
2. Mask sensitive data when appropriate
3. Comply with data protection regulations
4. Audit access logs

## Error Handling

### Common Errors
- Insufficient leave balance
- Invalid date ranges
- Duplicate leave requests
- File upload errors
- Unauthorized access

### Error Response Format
```json
{
  "success": false,
  "message": "Insufficient annual leave balance",
  "error": "INSUFFICIENT_LEAVE_BALANCE"
}
```

## Implementation Steps

1. Design leave request UI components
2. Create leave request data models
3. Implement leave balance tracking
4. Add leave request submission logic
5. Create admin leave approval workflow
6. Implement file attachment handling
7. Add validation for leave dates and balances
8. Create API endpoints
9. Add notification system for leave status changes
10. Test leave management functionality

## Testing Scenarios

### Positive Cases
- Employee submits valid leave request
- Admin approves leave request
- Leave balance updates correctly
- Notifications sent successfully

### Edge Cases
- Leave request spanning multiple months
- Overlapping leave requests
- Leave request with attachment
- Multiple leave types in same period

### Error Cases
- Insufficient leave balance
- Invalid date ranges
- Unauthorized access attempts
- File upload failures
- Database connection errors

## Performance Considerations

### Data Loading
- Efficient queries for leave data
- Pagination for large data sets
- Caching of leave balances
- Indexing of frequently queried fields

### File Handling
- Optimized file storage
- Efficient file retrieval
- Thumbnail generation for previews
- Cleanup of old attachments

## Integration Points

### Authentication Integration
- Verify employee/admin identity
- Control access to leave features
- Display personalized leave information

### Attendance System Integration
- Mark attendance as "on leave" for approved requests
- Prevent attendance marking during leave periods
- Update attendance reports with leave data

### Notification Integration
- Email notifications for leave requests
- Email notifications for leave status changes
- In-app notifications for pending actions

### Reporting Integration
- Provide data for leave reports
- Track leave usage statistics
- Support data export