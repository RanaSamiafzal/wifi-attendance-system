#!/bin/bash

# Script to start both backend and frontend servers for local development

echo "Starting WiFi Based Attendance System development servers..."

# Start backend server in background
echo "Starting backend server..."
cd backend
npm run dev &
BACKEND_PID=$!
cd ..

# Start frontend server in background
echo "Starting frontend server..."
cd frontend
npm start &
FRONTEND_PID=$!
cd ..

# Function to kill background processes on exit
cleanup() {
    echo "Stopping development servers..."
    kill $BACKEND_PID $FRONTEND_PID
    exit 0
}

# Trap exit signals to cleanup processes
trap cleanup SIGINT SIGTERM

# Wait for processes to complete
wait $BACKEND_PID $FRONTEND_PID