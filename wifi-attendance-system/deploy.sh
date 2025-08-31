#!/bin/bash

# Script to build and deploy the WiFi Based Attendance System

echo "Building WiFi Based Attendance System for deployment..."

# Build frontend
echo "Building frontend..."
cd frontend
npm run build
cd ..

# Create deployment package
echo "Creating deployment package..."
mkdir -p deployment
cp -r backend deployment/
cp -r database deployment/
cp README.md deployment/
cp start-dev.sh deployment/

# Create a simple start script for production
cat > deployment/start.sh << 'EOF'
#!/bin/bash

# Production start script

echo "Starting WiFi Based Attendance System..."

# Start backend server
cd backend
npm start &
BACKEND_PID=$!
cd ..

echo "WiFi Based Attendance System started successfully!"
echo "Backend PID: $BACKEND_PID"
echo "Frontend build is in frontend/build directory"

# Function to kill background processes on exit
cleanup() {
    echo "Stopping WiFi Based Attendance System..."
    kill $BACKEND_PID
    exit 0
}

# Trap exit signals to cleanup processes
trap cleanup SIGINT SIGTERM

# Wait for processes to complete
wait $BACKEND_PID
EOF

chmod +x deployment/start.sh

echo "Deployment package created successfully in deployment/ directory"
echo "To start the application, run: cd deployment && ./start.sh"