import axios from 'axios';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3000/api',
  timeout: 10000,
});

// Add a request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized, redirect to login
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  login: (email, password) => 
    api.post('/auth/login', { email, password }),
  
  adminLogin: (username, password) => 
    api.post('/auth/admin/login', { username, password }),
  
  logout: () => 
    api.post('/auth/logout')
};

// Employee endpoints
export const employeeAPI = {
  getProfile: () => 
    api.get('/employees/profile'),
  
  getAllEmployees: (params) => 
    api.get('/employees', { params }),
  
  getEmployeeById: (id) => 
    api.get(`/employees/${id}`),
  
  createEmployee: (data) => 
    api.post('/employees', data),
  
  updateEmployee: (id, data) => 
    api.put(`/employees/${id}`, data),
  
  deleteEmployee: (id) => 
    api.delete(`/employees/${id}`)
};

// Attendance endpoints
export const attendanceAPI = {
  markWifiAttendance: () => 
    api.post('/attendance/wifi/scan'),
  
  getUserAttendance: (params) => 
    api.get('/attendance/user', { params }),
  
  getAllAttendance: (params) => 
    api.get('/attendance/all', { params }),
  
  getTodaysAttendance: () => 
    api.get('/attendance/today'),
  
  markManualAttendance: () => 
    api.post('/attendance/manual')
};

// Leave endpoints
export const leaveAPI = {
  createLeaveRequest: (data) => 
    api.post('/leave/request', data),
  
  getUserLeaveRequests: (params) => 
    api.get('/leave/user', { params }),
  
  getAllLeaveRequests: (params) => 
    api.get('/leave/all', { params }),
  
  updateLeaveRequestStatus: (id, data) => 
    api.put(`/leave/${id}/status`, data),
  
  deleteLeaveRequest: (id) => 
    api.delete(`/leave/${id}`)
};

// Admin endpoints
export const adminAPI = {
  createAdmin: (data) => 
    api.post('/admin/create', data),
  
  getDashboardStats: () => 
    api.get('/admin/dashboard'),
  
  getAttendanceSummary: (params) => 
    api.get('/admin/reports/attendance', { params })
};

// Report endpoints
export const reportAPI = {
  getAttendanceReport: (params) => 
    api.get('/reports/attendance', { params }),
  
  getLateArrivalsReport: (params) => 
    api.get('/reports/late-arrivals', { params }),
  
  getLeaveRequestsReport: (params) => 
    api.get('/reports/leave-requests', { params }),
  
  exportAttendanceCSV: () => 
    api.get('/reports/export/attendance/csv', { responseType: 'blob' })
};

export default api;