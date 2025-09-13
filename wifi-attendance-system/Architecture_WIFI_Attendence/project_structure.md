# WiFi Based Attendance System - Project Structure

## Overview

This document outlines the file structure for the WiFi Based Attendance System. The project follows a standard Node.js application structure with separate directories for backend, frontend, and other resources.

## Directory Structure

```
wifi-attendance-system/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── employeeController.js
│   │   ├── attendanceController.js
│   │   ├── adminController.js
│   │   └── leaveController.js
│   ├── models/
│   │   ├── employeeModel.js
│   │   ├── attendanceModel.js
│   │   ├── adminModel.js
│   │   └── leaveModel.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── employeeRoutes.js
│   │   ├── attendanceRoutes.js
│   │   ├── adminRoutes.js
│   │   └── leaveRoutes.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── validationMiddleware.js
│   ├── utils/
│   │   ├── wifiScanner.js
│   │   ├── qrGenerator.js
│   │   ├── gpsValidator.js
│   │   └── dbHelper.js
│   ├── config/
│   │   ├── database.js
│   │   └── app.js
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── styles/
│   │   │   └── main.css
│   │   └── assets/
│   │       ├── images/
│   │       └── icons/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Sidebar.js
│   │   │   ├── AttendanceMarker.js
│   │   │   ├── AttendanceHistory.js
│   │   │   ├── LeaveRequestForm.js
│   │   │   └── ReportGenerator.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   ├── EmployeeDashboard.js
│   │   │   ├── AdminDashboard.js
│   │   │   └── NotFound.js
│   │   ├── services/
│   │   │   ├── api.js
│   │   │   └── authService.js
│   │   ├── utils/
│   │   │   └── helpers.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── database/
│   └── schema.sql
├── documentation/
│   ├── architecture.md
│   ├── user_manual.md
│   └── api_documentation.md
├── tests/
│   ├── unit/
│   └── integration/
├── .gitignore
├── README.md
└── package.json
```

## Backend Structure Details

### Controllers
- `authController.js`: Handle authentication logic (login, logout)
- `employeeController.js`: Handle employee-related operations
- `attendanceController.js`: Handle attendance marking and retrieval
- `adminController.js`: Handle admin-specific operations
- `leaveController.js`: Handle leave request operations

### Models
- `employeeModel.js`: Employee data model and database operations
- `attendanceModel.js`: Attendance data model and database operations
- `adminModel.js`: Admin data model and database operations
- `leaveModel.js`: Leave request data model and database operations

### Routes
- `authRoutes.js`: Authentication routes (login, logout)
- `employeeRoutes.js`: Employee-related routes
- `attendanceRoutes.js`: Attendance-related routes
- `adminRoutes.js`: Admin-specific routes
- `leaveRoutes.js`: Leave request routes

### Middleware
- `authMiddleware.js`: Authentication and authorization middleware
- `validationMiddleware.js`: Request validation middleware

### Utils
- `wifiScanner.js`: Wi-Fi network scanning functionality
- `qrGenerator.js`: QR code generation and scanning utilities
- `gpsValidator.js`: GPS location validation utilities
- `dbHelper.js`: Database helper functions

### Config
- `database.js`: Database configuration
- `app.js`: Express application configuration

## Frontend Structure Details

### Public
- `index.html`: Main HTML file
- `styles/`: CSS files
- `assets/`: Static assets (images, icons)

### Src
- `components/`: Reusable UI components
- `pages/`: Page components
- `services/`: API service files
- `utils/`: Utility functions
- `App.js`: Main application component
- `index.js`: Entry point

## Documentation
- `architecture.md`: System architecture documentation
- `user_manual.md`: User manual for employees and admins
- `api_documentation.md`: API endpoint documentation

## Tests
- `unit/`: Unit tests
- `integration/`: Integration tests