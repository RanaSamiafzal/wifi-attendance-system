# Wi-Fi Based Attendance System - Technical Plan

## System Overview

This document outlines the technical plan for developing a Wi-Fi-based attendance system with multiple fallback protocols. The system will automatically mark attendance when employees connect to the office Wi-Fi network, with alternative methods available for edge cases.

## Technology Stack

- **Frontend**: HTML, CSS, JavaScript (with React.js for dynamic UI)
- **Backend**: Node.js with Express.js
- **Database**: MySQL
- **Wi-Fi Detection**: Local network scanning using Node.js modules
- **Deployment**: Local development environment

## System Architecture

```mermaid
graph TD
    A[User Interface] --> B[Express.js Server]
    B --> C[MySQL Database]
    B --> D[Wi-Fi Detection Module]
    B --> E[QR Code Module]
    B --> F[GPS Module]
    B --> G[Authentication Module]
    H[Admin Dashboard] --> B
    I[Employee Dashboard] --> B

    style A fill:#FFE4B5,stroke:#333
    style B fill:#87CEEB,stroke:#333
    style C fill:#98FB98,stroke:#333
    style D fill:#FFB6C1,stroke:#333
    style E fill:#FFB6C1,stroke:#333
    style F fill:#FFB6C1,stroke:#333
    style G fill:#FFB6C1,stroke:#333
    style H fill:#FFE4B5,stroke:#333
    style I fill:#FFE4B5,stroke:#333
```

## Database Design

### Database Schema (MySQL)

```sql
-- WiFi Based Attendance System Database Schema

-- Employees table
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id VARCHAR(20) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'employee') DEFAULT 'employee',
    department VARCHAR(50),
    position VARCHAR(50),
    mac_address VARCHAR(17),  -- Format: XX:XX:XX:XX:XX:XX
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Admins table
CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Attendance table
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    check_in_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    check_out_time TIMESTAMP NULL,
    method ENUM('wifi', 'qr', 'gps', 'manual') NOT NULL,
    ip_address VARCHAR(45),  -- Supports both IPv4 and IPv6
    mac_address VARCHAR(17),  -- Format: XX:XX:XX:XX:XX:XX
    location VARCHAR(255),    -- For GPS coordinates or location info
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE,
    INDEX idx_employee_date (employee_id, DATE(check_in_time)),
    INDEX idx_method (method)
);

-- Leave requests table
CREATE TABLE leave_requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    reason TEXT NOT NULL,
    status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

-- Departments table
CREATE TABLE departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Settings table
CREATE TABLE settings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(50) UNIQUE NOT NULL,
    setting_value TEXT,
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Entity Relationship Diagram

```mermaid
erDiagram
    EMPLOYEES {
        int id PK
        string employee_id
        string name
        string email
        string password
        string role
        string department
        string position
        string mac_address
        datetime created_at
        datetime updated_at
    }
    
    ATTENDANCE {
        int id PK
        int employee_id FK
        datetime check_in_time
        datetime check_out_time
        string method
        string ip_address
        string mac_address
        string location
        datetime created_at
    }
    
    LEAVE_REQUESTS {
        int id PK
        int employee_id FK
        date start_date
        date end_date
        string reason
        string status
        datetime created_at
        datetime updated_at
    }
    
    ADMINS {
        int id PK
        string username
        string email
        string password
        datetime created_at
        datetime updated_at
    }
    
    EMPLOYEES ||--o{ ATTENDANCE : "marks"
    EMPLOYEES ||--o{ LEAVE_REQUESTS : "requests"
```

## Core Modules

### 1. Authentication Module
- User login (Admin & Employee)
- Session management with JWT
- Password hashing

### 2. Wi-Fi Detection Module
- Network scanning to detect connected devices
- MAC address matching with employee records
- Automatic attendance marking

### 3. QR Code Module
- Daily QR code generation
- QR code scanning interface
- Attendance validation

### 4. GPS Module
- Browser-based geolocation
- Coordinate validation for remote workers
- Location-based attendance

### 5. Attendance Management
- Multiple attendance methods
- Attendance history tracking
- Late arrival detection

### 6. Leave Management
- Leave request submission
- Approval workflow
- Leave balance tracking

### 7. Reporting System
- Daily/weekly/monthly reports
- Late arrivals tracking
- Overtime calculation
- Export functionality (CSV, Excel, PDF)

## Workflow

### Employee Attendance Process

```mermaid
flowchart TD
    A[Employee connects to office Wi-Fi] --> B{Is MAC address registered?}
    B -- Yes --> C[Automatically mark attendance]
    B -- No --> D[Redirect to manual methods]
    D --> E[QR Code Scan]
    D --> F[GPS Location]
    D --> G[Manual Entry]
    C --> H[Show dashboard]
    E --> H
    F --> H
    G --> H
```

### Admin Management Process

```mermaid
flowchart TD
    A[Admin Login] --> B[Dashboard]
    B --> C[Employee Management]
    B --> D[Attendance Reports]
    B --> E[Leave Requests]
    B --> F[Settings]
    C --> C1[Add/Edit Employees]
    C --> C2[View Employee Details]
    D --> D1[Generate Reports]
    D --> D2[Export Data]
    E --> E1[View Requests]
    E --> E2[Approve/Deny]
    F --> F1[Configure Wi-Fi Settings]
    F --> F2[Manage Departments]
```

## Security Considerations

- JWT-based authentication
- Password hashing with bcrypt
- MAC address spoofing prevention
- Input validation and sanitization
- SQL injection prevention
- Rate limiting for API endpoints

## Development Phases

### Phase 1: Foundation
- Project setup and structure
- Database design and implementation
- Authentication system

### Phase 2: Core Features
- Wi-Fi detection module
- Attendance marking functionality
- Basic dashboard interfaces

### Phase 3: Additional Methods
- QR code implementation
- GPS-based attendance
- Manual entry options

### Phase 4: Management Features
- Admin panel
- Leave management system
- Reporting engine

### Phase 5: Polish and Deploy
- UI/UX improvements
- Testing and bug fixes
- Documentation
- Local deployment package

## File Structure

```
wifi-attendance-system/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── config/
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   └── index.html
├── database/
│   └── schema.sql
├── documentation/
│   ├── architecture.md
│   ├── user_manual.md
│   └── api_documentation.md
├── tests/
└── package.json