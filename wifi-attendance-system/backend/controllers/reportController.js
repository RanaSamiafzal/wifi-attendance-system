const attendanceModel = require('../models/attendanceModel');
const employeeModel = require('../models/employeeModel');
const leaveModel = require('../models/leaveModel');

/**
 * Get attendance report
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getAttendanceReport = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { startDate, endDate, employeeId, department } = req.query;
    const filters = {};
    
    if (startDate && endDate) {
      filters.startDate = startDate;
      filters.endDate = endDate;
    }
    
    if (employeeId) filters.employeeId = employeeId;
    
    const attendanceRecords = await attendanceModel.getAllAttendance(filters);
    
    // Filter by department if specified
    let filteredRecords = attendanceRecords;
    if (department) {
      filteredRecords = attendanceRecords.filter(record => record.department === department);
    }
    
    res.status(200).json({
      success: true,
      data: {
        attendance: filteredRecords
      }
    });
  } catch (error) {
    console.error('Get attendance report error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve attendance report'
    });
  }
};

/**
 * Get late arrivals report
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getLateArrivalsReport = async (req, res) => {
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
    
    const lateArrivals = await attendanceModel.getLateArrivals(filters);
    
    res.status(200).json({
      success: true,
      data: {
        lateArrivals
      }
    });
  } catch (error) {
    console.error('Get late arrivals report error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve late arrivals report'
    });
  }
};

/**
 * Get leave requests report
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getLeaveRequestsReport = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { startDate, endDate, status, department } = req.query;
    const filters = {};
    
    if (startDate && endDate) {
      filters.startDate = startDate;
      filters.endDate = endDate;
    }
    
    if (status) filters.status = status;
    if (department) filters.department = department;
    
    const leaveRequests = await leaveModel.getAllLeaveRequests(filters);
    
    res.status(200).json({
      success: true,
      data: {
        leaveRequests
      }
    });
  } catch (error) {
    console.error('Get leave requests report error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve leave requests report'
    });
  }
};

/**
 * Export attendance data as CSV
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const exportAttendanceCSV = async (req, res) => {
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
    
    const attendanceRecords = await attendanceModel.getAllAttendance(filters);
    
    // Generate CSV content
    let csvContent = 'Employee ID,Employee Name,Check-in Time,Check-out Time,Method,IP Address,MAC Address,Location\n';
    
    attendanceRecords.forEach(record => {
      csvContent += `${record.employee_code},${record.employee_name},${record.check_in_time},${record.check_out_time || ''},${record.method},${record.ip_address || ''},${record.mac_address || ''},${record.location || ''}\n`;
    });
    
    res.header('Content-Type', 'text/csv');
    res.attachment('attendance_report.csv');
    res.status(200).send(csvContent);
  } catch (error) {
    console.error('Export attendance CSV error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to export attendance data'
    });
  }
};

module.exports = {
  getAttendanceReport,
  getLateArrivalsReport,
  getLeaveRequestsReport,
  exportAttendanceCSV
};