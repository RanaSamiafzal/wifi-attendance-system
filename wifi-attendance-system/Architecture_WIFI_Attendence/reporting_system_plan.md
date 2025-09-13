# Reporting System Plan

## Overview

This document outlines the implementation plan for the reporting system in the WiFi Based Attendance System. The reporting system will provide comprehensive analytics on attendance patterns, late arrivals, and overtime hours.

## Report Types

### Daily Summary Reports

1. **Attendance Summary**
   - Total employees
   - Present count
   - Absent count
   - Late arrivals count
   - On leave count

2. **Department-wise Summary**
   - Attendance statistics by department
   - Present/absent/late breakdown per department

### Late Arrivals Reports

1. **Individual Late Arrivals**
   - Employee-specific late arrival history
   - Frequency and patterns of lateness

2. **Department Late Arrivals**
   - Department-wise late arrival statistics
   - Comparison with company averages

3. **Late Arrival Trends**
   - Daily/weekly/monthly trends
   - Peak late arrival times

### Overtime Reports

1. **Individual Overtime**
   - Employee-specific overtime history
   - Total overtime hours per period

2. **Department Overtime**
   - Department-wise overtime statistics
   - Comparison with company averages

3. **Overtime Trends**
   - Daily/weekly/monthly trends
   - Peak overtime hours

## Data Aggregation

### Key Metrics

1. **Attendance Rate**
   - (Present Days / Working Days) * 100

2. **Late Arrival Rate**
   - (Late Arrival Days / Present Days) * 100

3. **Overtime Rate**
   - (Overtime Hours / Total Working Hours) * 100

4. **Absenteeism Rate**
   - (Absent Days / Working Days) * 100

### Time Calculations

1. **Working Hours**
   - Difference between check-in and check-out times
   - Excludes break times if configured

2. **Late Arrival Calculation**
   - Compare check-in time with office start time
   - Mark as late if check-in time > office start time + threshold

3. **Overtime Calculation**
   - Compare working hours with standard hours
   - Mark as overtime if working hours > standard hours + threshold

## API Endpoints

### Report Generation Routes

```
GET /api/reports/daily-summary
- Get daily attendance summary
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
      attendanceRate: number,
      details: [
        {
          employeeId: number,
          name: string,
          employeeIdCode: string,
          department: string,
          status: "present" | "absent" | "late" | "on_leave",
          checkInTime: timestamp || null,
          checkOutTime: timestamp || null,
          workingHours: string (HH:MM) || null,
          method: string || null
        }
      ]
    }
  }

GET /api/reports/late-arrivals
- Get late arrivals report
- Query parameters:
    - startDate: date (YYYY-MM-DD)
    - endDate: date (YYYY-MM-DD)
    - department: string (optional)
    - employeeId: number (optional)
    - sortBy: "date" | "frequency" | "department"
    - sortOrder: "asc" | "desc"
- Response: {
    success: boolean,
    data: {
      period: {
        startDate: date (YYYY-MM-DD),
        endDate: date (YYYY-MM-DD)
      },
      totalLateArrivals: number,
      lateArrivalRate: number,
      employees: [
        {
          employeeId: number,
          name: string,
          employeeIdCode: string,
          department: string,
          lateCount: number,
          lateDates: [
            {
              date: string (YYYY-MM-DD),
              checkInTime: timestamp,
              lateBy: string (HH:MM)
            }
          ]
        }
      ]
    }
  }

GET /api/reports/overtime
- Get overtime report
- Query parameters:
    - startDate: date (YYYY-MM-DD)
    - endDate: date (YYYY-MM-DD)
    - department: string (optional)
    - employeeId: number (optional)
    - sortBy: "date" | "hours" | "department"
    - sortOrder: "asc" | "desc"
- Response: {
    success: boolean,
    data: {
      period: {
        startDate: date (YYYY-MM-DD),
        endDate: date (YYYY-MM-DD)
      },
      totalOvertimeHours: number,
      overtimeRate: number,
      employees: [
        {
          employeeId: number,
          name: string,
          employeeIdCode: string,
          department: string,
          overtimeHours: number,
          overtimeDates: [
            {
              date: string (YYYY-MM-DD),
              workingHours: string (HH:MM),
              overtimeHours: string (HH:MM)
            }
          ]
        }
      ]
    }
  }

GET /api/reports/attendance-summary
- Get attendance summary report
- Query parameters:
    - startDate: date (YYYY-MM-DD)
    - endDate: date (YYYY-MM-DD)
    - department: string (optional)
    - groupBy: "day" | "week" | "month"
- Response: {
    success: boolean,
    data: {
      period: {
        startDate: date (YYYY-MM-DD),
        endDate: date (YYYY-MM-DD)
      },
      totalWorkingDays: number,
      attendanceStats: [
        {
          period: string (date/week/month),
          totalEmployees: number,
          present: number,
          absent: number,
          late: number,
          attendanceRate: number,
          lateArrivalRate: number
        }
      ]
    }
  }

GET /api/reports/leave-summary
- Get leave summary report
- Query parameters:
    - startDate: date (YYYY-MM-DD)
    - endDate: date (YYYY-MM-DD)
    - department: string (optional)
    - leaveType: string (optional)
- Response: {
    success: boolean,
    data: {
      period: {
        startDate: date (YYYY-MM-DD),
        endDate: date (YYYY-MM-DD)
      },
      totalLeaveRequests: number,
      approvedLeaves: number,
      rejectedLeaves: number,
      pendingLeaves: number,
      leaveStats: [
        {
          employeeId: number,
          name: string,
          employeeIdCode: string,
          department: string,
          leaveType: string,
          leaveDays: number
        }
      ]
    }
  }
```

## Database Schema

### Report Views

We'll create database views to optimize report generation:

```sql
-- Daily attendance summary view
CREATE VIEW daily_attendance_summary AS
SELECT 
    DATE(check_in_time) as date,
    employee_id,
    check_in_time,
    check_out_time,
    method,
    TIMESTAMPDIFF(MINUTE, check_in_time, check_out_time) as working_minutes,
    CASE 
        WHEN check_in_time > ADDTIME(DATE(check_in_time), 
            SEC_TO_TIME((SELECT office_start_time FROM settings LIMIT 1) * 60)) 
        THEN 'late' 
        ELSE 'present' 
    END as status
FROM attendance 
WHERE check_out_time IS NOT NULL;

-- Overtime calculation view
CREATE VIEW overtime_summary AS
SELECT 
    DATE(check_in_time) as date,
    employee_id,
    TIMESTAMPDIFF(MINUTE, check_in_time, check_out_time) as working_minutes,
    (SELECT standard_hours FROM settings LIMIT 1) * 60 as standard_minutes,
    CASE 
        WHEN TIMESTAMPDIFF(MINUTE, check_in_time, check_out_time) > 
            ((SELECT standard_hours FROM settings LIMIT 1) * 60 + 
             (SELECT overtime_threshold FROM settings LIMIT 1)) 
        THEN TIMESTAMPDIFF(MINUTE, check_in_time, check_out_time) - 
            (SELECT standard_hours FROM settings LIMIT 1) * 60 
        ELSE 0 
    END as overtime_minutes
FROM attendance 
WHERE check_out_time IS NOT NULL;
```

## UI Components

### Report Dashboard

1. **Report Selection Panel**
   - Dropdown to select report type
   - Date range picker
   - Department filter
   - Employee filter

2. **Report Display Area**
   - Tabular data display
   - Chart visualization
   - Export options

3. **Summary Cards**
   - Key metrics display
   - Percentage indicators
   - Trend arrows

### Chart Components

1. **Attendance Rate Chart**
   - Line chart showing attendance rate over time
   - Comparison with targets

2. **Late Arrivals Chart**
   - Bar chart showing late arrivals by department
   - Trend line for late arrival frequency

3. **Overtime Chart**
   - Stacked bar chart showing overtime by department
   - Comparison with standard hours

4. **Leave Usage Chart**
   - Pie chart showing leave types distribution
   - Trend analysis

### Filter Components

1. **Date Range Selector**
   - Predefined ranges (Today, This Week, This Month, Custom)
   - Calendar pickers for start/end dates

2. **Department Filter**
   - Multi-select dropdown
   - "All Departments" option

3. **Employee Filter**
   - Searchable employee list
   - "All Employees" option

4. **Report Type Selector**
   - Dropdown with report types
   - Description of each report

## Data Visualization

### Chart Types

1. **Line Charts**
   - Attendance trends over time
   - Late arrival patterns
   - Overtime trends

2. **Bar Charts**
   - Department-wise comparisons
   - Attendance summary
   - Leave usage by type

3. **Pie Charts**
   - Attendance distribution (present/absent/late)
   - Leave type distribution

4. **Heat Maps**
   - Attendance patterns by day/time
   - Late arrival frequency

## Report Generation Workflow

### Report Request Process

```mermaid
flowchart TD
    A[User requests report] --> B[Validate parameters]
    B --> C[Query database]
    C --> D[Aggregate data]
    D --> E[Format data for display]
    E --> F[Generate charts]
    F --> G[Return report data]
    G --> H[Display in UI]
```

### Data Aggregation Process

```mermaid
flowchart TD
    A[Start aggregation] --> B[Get attendance records]
    B --> C[Calculate working hours]
    C --> D[Identify late arrivals]
    D --> E[Calculate overtime]
    E --> F[Group by period/department]
    F --> G[Calculate statistics]
    G --> H[Store in report cache]
    H --> I[Return aggregated data]
```

## Security Considerations

### Data Access
1. Employees can only view their own reports
2. Admins can view all reports
3. Proper authentication for all endpoints
4. Role-based access control

### Report Security
1. Validate report parameters
2. Limit data access based on user role
3. Audit report generation activities
4. Prevent unauthorized data export

## Error Handling

### Common Errors
- Invalid date ranges
- Database connection errors
- Insufficient permissions
- Report generation timeouts

### Error Response Format
```json
{
  "success": false,
  "message": "Invalid date range specified",
  "error": "INVALID_DATE_RANGE"
}
```

## Implementation Steps

1. Design report UI components
2. Create database views for efficient querying
3. Implement data aggregation logic
4. Add report generation algorithms
5. Create chart visualization components
6. Implement filters and sorting
7. Create API endpoints
8. Add caching for report data
9. Optimize database queries
10. Test reporting functionality

## Testing Scenarios

### Positive Cases
- Daily summary report generates correctly
- Late arrivals report shows accurate data
- Overtime report calculates correctly
- Charts display properly

### Edge Cases
- Reports with no data
- Large data sets in reports
- Cross-department reports
- Multi-period reports

### Error Cases
- Invalid date ranges
- Database unavailable
- Unauthorized access attempts
- Report generation failures

## Performance Considerations

### Data Aggregation
- Efficient database queries
- Use of database views
- Caching of frequently accessed reports
- Background processing for large reports

### Chart Rendering
- Optimized chart libraries
- Lazy loading of charts
- Efficient data transformation
- Minimal DOM updates

## Integration Points

### Attendance System Integration
- Access attendance records
- Calculate working hours
- Identify late arrivals
- Determine overtime

### Employee Management Integration
- Get employee details
- Filter by department
- Access leave data

### Dashboard Integration
- Display summary statistics
- Show trends and patterns
- Enable data export

### Notification Integration
- Scheduled report generation
- Automated report distribution
- Alert on attendance anomalies