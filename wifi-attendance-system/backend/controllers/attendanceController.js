const attendanceModel = require('../models/attendanceModel');
const employeeModel = require('../models/employeeModel');
const { markAttendanceForConnectedDevices } = require('../utils/wifiScanner');

/**
 * Mark attendance via Wi-Fi scanning
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const markWifiAttendance = async (req, res) => {
  try {
    // Check if user is admin (only admins can trigger Wi-Fi scanning)
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    // Mark attendance for connected devices
    const result = await markAttendanceForConnectedDevices();
    
    res.status(200).json({
      success: true,
      message: `Attendance marked for ${result.matchedEmployees} employees`,
      data: result
    });
  } catch (error) {
    console.error('Wi-Fi attendance marking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark attendance via Wi-Fi scanning'
    });
  }
};

/**
 * Get attendance records for current user
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getUserAttendance = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const filters = {};
    
    if (startDate && endDate) {
      filters.startDate = startDate;
      filters.endDate = endDate;
    }
    
    const attendanceRecords = await attendanceModel.getAttendanceByEmployeeId(req.user.id, filters);
    
    res.status(200).json({
      success: true,
      data: {
        attendance: attendanceRecords
      }
    });
  } catch (error) {
    console.error('Get user attendance error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve attendance records'
    });
  }
};

/**
 * Get attendance records (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getAllAttendance = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { employeeId, startDate, endDate, method } = req.query;
    const filters = {};
    
    if (employeeId) filters.employeeId = employeeId;
    if (startDate && endDate) {
      filters.startDate = startDate;
      filters.endDate = endDate;
    }
    if (method) filters.method = method;
    
    const attendanceRecords = await attendanceModel.getAllAttendance(filters);
    
    res.status(200).json({
      success: true,
      data: {
        attendance: attendanceRecords
      }
    });
  } catch (error) {
    console.error('Get all attendance error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve attendance records'
    });
  }
};

/**
 * Get today's attendance status for current user
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getTodaysAttendance = async (req, res) => {
  try {
    const attendanceRecord = await attendanceModel.getTodaysAttendance(req.user.id);
    
    res.status(200).json({
      success: true,
      data: {
        attendance: attendanceRecord
      }
    });
  } catch (error) {
    console.error('Get today\'s attendance error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve today\'s attendance status'
    });
  }
};

/**
 * Manual attendance marking
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const markManualAttendance = async (req, res) => {
  try {
    // Check if attendance already marked today
    const existingAttendance = await attendanceModel.getTodaysAttendance(req.user.id);
    
    if (existingAttendance) {
      return res.status(400).json({
        success: false,
        message: 'Attendance already marked for today'
      });
    }
    
    // Mark attendance
    const attendanceData = {
      employee_id: req.user.id,
      method: 'manual',
      ip_address: req.ip,
      mac_address: null,
      location: null
    };
    
    const attendanceRecord = await attendanceModel.createAttendance(attendanceData);
    
    res.status(200).json({
      success: true,
      message: 'Attendance marked successfully',
      data: {
        attendance: attendanceRecord
      }
    });
  } catch (error) {
    console.error('Manual attendance marking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to mark attendance'
    });
  }
};

module.exports = {
  markWifiAttendance,
  getUserAttendance,
  getAllAttendance,
  getTodaysAttendance,
  markManualAttendance
};
