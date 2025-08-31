# WiFi Based Attendance System

A modern attendance tracking system that automatically marks attendance when employees connect to the office WiFi network, with alternative methods for edge cases.

## Features

- **WiFi Based Attendance**: Automatically marks attendance when employees connect to office WiFi
- **Alternative Methods**: QR code scanning, GPS location, and manual entry
- **Employee Dashboard**: View attendance history and request leaves
- **Admin Dashboard**: Manage employees, view reports, and approve leave requests
- **Reporting System**: Generate attendance reports with export functionality
- **Security**: JWT authentication with role-based access control

## Technology Stack

### Backend
- Node.js with Express.js
- MySQL database
- JWT for authentication
- bcryptjs for password hashing

### Frontend
- React.js
- React Router for navigation
- Axios for API calls

## Project Structure

```
wifi-attendance-system/
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── utils/
│   ├── config/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── database/
│   └── schema.sql
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MySQL database
- npm or yarn package manager

### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file with your database configuration:
   ```
   DB_HOST=localhost
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=attendance_db
   JWT_SECRET=your_jwt_secret
   ```

4. Set up the database using the schema in `database/schema.sql`

5. Start the backend server:
   ```
   npm start
   ```
   or for development with auto-restart:
   ```
   npm run dev
   ```

### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file with the backend API URL:
   ```
   REACT_APP_API_URL=http://localhost:3000/api
   ```

4. Start the frontend development server:
   ```
   npm start
   ```

5. Build for production:
   ```
   npm run build
   ```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Employee login
- `POST /api/auth/admin/login` - Admin login
- `POST /api/auth/logout` - Logout

### Employee
- `GET /api/employees/profile` - Get employee profile
- `GET /api/employees` - Get all employees (admin only)
- `GET /api/employees/:id` - Get employee by ID (admin only)
- `POST /api/employees` - Create employee (admin only)
- `PUT /api/employees/:id` - Update employee (admin only)
- `DELETE /api/employees/:id` - Delete employee (admin only)

### Attendance
- `POST /api/attendance/wifi/scan` - Scan network and mark attendance (admin only)
- `GET /api/attendance/user` - Get attendance records for current user
- `GET /api/attendance/all` - Get all attendance records (admin only)
- `GET /api/attendance/today` - Get today's attendance status
- `POST /api/attendance/manual` - Mark manual attendance

### Leave
- `POST /api/leave/request` - Create leave request
- `GET /api/leave/user` - Get leave requests for current user
- `GET /api/leave/all` - Get all leave requests (admin only)
- `PUT /api/leave/:id/status` - Update leave request status (admin only)
- `DELETE /api/leave/:id` - Delete leave request

### Admin
- `POST /api/admin/create` - Create admin user (admin only)
- `GET /api/admin/dashboard` - Get admin dashboard statistics
- `GET /api/admin/reports/attendance` - Get attendance summary

### Reports
- `GET /api/reports/attendance` - Get attendance report
- `GET /api/reports/late-arrivals` - Get late arrivals report
- `GET /api/reports/leave-requests` - Get leave requests report
- `GET /api/reports/export/attendance/csv` - Export attendance data as CSV

## Database Schema

The database schema is defined in `database/schema.sql` and includes tables for:
- Employees
- Admins
- Attendance records
- Leave requests
- Departments
- Settings

## Security Features

- JWT token authentication
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- Rate limiting (to be implemented)

## Testing

Run backend tests:
```
cd backend
npm test
```

## Deployment

For production deployment:
1. Build the frontend:
   ```
   cd frontend
   npm run build
   ```

2. Serve the built files with a web server (e.g., Nginx, Apache)

3. Ensure the backend API is accessible from the frontend

4. Configure environment variables for production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, please open an issue on the GitHub repository.