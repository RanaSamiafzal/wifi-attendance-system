# WiFi Based Attendance System - Deployment Guide

This guide provides detailed instructions on how to set up and run the WiFi Based Attendance System locally for development and testing purposes.

## Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js** (v14 or higher) - [Download Node.js](https://nodejs.org/)
2. **MySQL** database server - [Download MySQL](https://dev.mysql.com/downloads/mysql/)
3. **npm** (comes with Node.js) or **yarn** package manager
4. **Git** (optional, for version control)

## Database Setup

### 1. Install MySQL

If you don't have MySQL installed, download and install it from the official website. During installation, set a root password.

### 2. Create Database

Open a terminal or MySQL command line client and execute the following commands:

```sql
-- Create the database
CREATE DATABASE attendance_db;

-- Create a dedicated user for the application (optional but recommended)
CREATE USER 'attendance_user'@'localhost' IDENTIFIED BY 'secure_password';

-- Grant privileges to the user
GRANT ALL PRIVILEGES ON attendance_db.* TO 'attendance_user'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;
```

### 3. Initialize Database Schema

Execute the database schema to create the required tables:

```bash
# Navigate to the project directory
cd wifi-attendance-system

# Connect to MySQL and run the schema
mysql -u root -p attendance_db < database/schema.sql
```

If you're using the dedicated user:

```bash
mysql -u attendance_user -p attendance_db < database/schema.sql
```

### 4. (Optional) Seed Sample Data

To populate the database with sample data for testing:

```bash
mysql -u root -p attendance_db < database/seed-data.sql
```

## Backend Setup

### 1. Install Dependencies

Navigate to the backend directory and install the required packages:

```bash
cd wifi-attendance-system/backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `backend` directory with your database configuration:

```bash
# Create .env file
touch .env
```

Add the following content to the `.env` file (adjust values as needed):

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=attendance_user  # or root
DB_PASSWORD=secure_password  # or your root password
DB_NAME=attendance_db

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=24h

# Wi-Fi Scanner Configuration
WIFI_INTERFACE=eth0
OFFICE_SUBNET=192.168.1.0/24
OFFICE_GATEWAY=192.168.1.1
SCAN_INTERVAL=300000
```

### 3. Start Backend Server

For development with auto-restart:

```bash
npm run dev
```

For production:

```bash
npm start
```

The backend server will start on `http://localhost:3000`.

## Frontend Setup

### 1. Install Dependencies

Open a new terminal window, navigate to the frontend directory and install the required packages:

```bash
cd wifi-attendance-system/frontend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `frontend` directory:

```bash
# Create .env file
touch .env
```

Add the following content to the `.env` file:

```env
REACT_APP_API_URL=http://localhost:3000/api
```

### 3. Start Frontend Development Server

```bash
npm start
```

The frontend development server will start on `http://localhost:3001` (or the next available port).

## Using the Start Script

The project includes a convenient script to start both the backend and frontend servers simultaneously:

### 1. Make the script executable (if not already):

```bash
cd wifi-attendance-system
chmod +x start-dev.sh
```

### 2. Run the script:

```bash
./start-dev.sh
```

This will start both servers in the background and display their output. To stop both servers, press `Ctrl+C`.

## Accessing the Application

Once both servers are running:

1. Open your web browser
2. Navigate to `http://localhost:3001` (or the port shown in the terminal for the frontend)
3. You should see the login page of the WiFi Based Attendance System

### Default Login Credentials

If you seeded the database with sample data, you can use these credentials:

**Admin Login:**
- Username: `admin`
- Password: `admin` (You should change this in a production environment)

**Employee Logins:**
- Email: `john.doe@example.com`, Password: `john` (Employee ID: EMP001)
- Email: `jane.smith@example.com`, Password: `jane` (Employee ID: EMP002)
- Email: `robert.johnson@example.com`, Password: `robert` (Employee ID: EMP003)
- Email: `emily.williams@example.com`, Password: `emily` (Employee ID: EMP004)
- Email: `michael.brown@example.com`, Password: `michael` (Employee ID: EMP005)

Note: The sample passwords are placeholders. In a real application, you would need to hash the passwords properly.

## Building for Production

To create a production build of the frontend:

```bash
cd wifi-attendance-system/frontend
npm run build
```

This will create a `build` directory with the optimized production files.

## Deployment with the Deploy Script

The project includes a deployment script that prepares the application for production:

### 1. Make the script executable (if not already):

```bash
cd wifi-attendance-system
chmod +x deploy.sh
```

### 2. Run the script:

```bash
./deploy.sh
```

This will:
- Build the frontend
- Create a deployment package in the `deployment` directory
- Include all necessary files for production deployment

### 3. Start the Production Application

Navigate to the deployment directory and run the start script:

```bash
cd deployment
chmod +x start.sh
./start.sh
```

## Troubleshooting

### Common Issues and Solutions

1. **Port already in use:**
   - Change the PORT value in the backend `.env` file
   - The frontend will automatically use the next available port

2. **Database connection failed:**
   - Verify database credentials in the backend `.env` file
   - Ensure MySQL server is running
   - Check if the database and user exist

3. **Frontend not connecting to backend:**
   - Verify the `REACT_APP_API_URL` in the frontend `.env` file
   - Ensure the backend server is running
   - Check for CORS issues (should be handled by the backend)

4. **Permission denied when running scripts:**
   - Make the scripts executable: `chmod +x script-name.sh`

5. **Missing dependencies:**
   - Run `npm install` in both backend and frontend directories

## Next Steps

After successfully running the application locally, you can:

1. Explore the admin dashboard to manage employees and view reports
2. Test the different attendance methods (manual, QR code, GPS)
3. Review the code structure to understand how the system works
4. Modify the system to add new features or customize existing ones
5. Deploy to a cloud platform for production use

## Support

For additional help, refer to:
- The `README.md` file for general project information
- The `SUMMARY.md` file for a comprehensive overview of the project
- The documentation in the `documentation` directory (if available)