const adminModel = require('../models/adminModel');
const employeeModel = require('../models/employeeModel');
const attendanceModel = require('../models/attendanceModel');
const leaveModel = require('../models/leaveModel');

/**
 * Create a new admin user (super admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const createAdmin = async (req, res) => {
  try {
    // In a real application, you would check if the requesting user is a super admin
    // For now, we'll allow any admin to create new admins
    
    const { username, email, password } = req.body;
    
    // Validate input
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username, email, and password are required'
      });
    }
    
    // Check if admin with same username or email already exists
    const existingAdmin = await adminModel.getAdminByUsername(username);
    if (existingAdmin) {
      return res.status(400).json({
        success: false,
        message: 'Admin with this username already exists'
      });
    }
    
    const adminData = { username, email, password };
    const newAdmin = await adminModel.createAdmin(adminData);
    
    // Remove password from response
    delete newAdmin.password;
    
    res.status(201).json({
      success: true,
      message: 'Admin created successfully',
      data: {
        admin: newAdmin
      }
    });
  } catch (error) {
    console.error('Create admin error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create admin'
    });
  }
};

/**
 * Get dashboard statistics (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getDashboardStats = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    // Get total employees
    const employees = await employeeModel.getAllEmployees();
    const totalEmployees = employees.length;
    
    // Get today's attendance
    const today = new Date().toISOString().split('T')[0];
    const todaysAttendance = await attendanceModel.getAllAttendance({
      startDate: today,
      endDate: today
    });
    
    // Count present employees
    const presentEmployees = new Set(todaysAttendance.map(record => record.employee_id)).size;
    
    // Get pending leave requests
    const pendingLeaves = await leaveModel.getAllLeaveRequests({ status: 'pending' });
    
    res.status(200).json({
      success: true,
      data: {
        totalEmployees,
        presentEmployees,
        absentEmployees: totalEmployees - presentEmployees,
        pendingLeaves: pendingLeaves.length
      }
    });
  } catch (error) {
    console.error('Get dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve dashboard statistics'
    });
  }
};

/**
 * Get attendance summary for reports
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getAttendanceSummary = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { startDate, endDate } = req.query;
    const filters = {};
    
    if (startDate && endDate) {
      filters.startDate = startDate;
      filters.endDate = endDate;
    }
    
    const summary = await attendanceModel.getAttendanceSummary(filters);
    
    res.status(200).json({
      success: true,
      data: {
        summary
      }
    });
  } catch (error) {
    console.error('Get attendance summary error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve attendance summary'
    });
  }
};

module.exports = {
  createAdmin,
  getDashboardStats,
  getAttendanceSummary
};