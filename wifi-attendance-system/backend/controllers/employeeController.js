const employeeModel = require('../models/employeeModel');
const attendanceModel = require('../models/attendanceModel');

/**
 * Get current employee profile
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getProfile = async (req, res) => {
  try {
    const employee = await employeeModel.getEmployeeById(req.user.id);
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: {
        employee
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve profile'
    });
  }
};

/**
 * Get all employees (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getAllEmployees = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { search, department } = req.query;
    const filters = {};
    
    if (search) filters.search = search;
    if (department) filters.department = department;
    
    const employees = await employeeModel.getAllEmployees(filters);
    
    res.status(200).json({
      success: true,
      data: {
        employees
      }
    });
  } catch (error) {
    console.error('Get all employees error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve employees'
    });
  }
};

/**
 * Get employee by ID (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getEmployeeById = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { id } = req.params;
    const employee = await employeeModel.getEmployeeById(id);
    
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }
    
    // Get employee's attendance history
    const attendanceHistory = await attendanceModel.getAttendanceByEmployeeId(id);
    
    res.status(200).json({
      success: true,
      data: {
        employee,
        attendanceHistory
      }
    });
  } catch (error) {
    console.error('Get employee by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve employee'
    });
  }
};

/**
 * Create new employee (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const createEmployee = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const employeeData = req.body;
    
    // Check if employee with same email or employee_id already exists
    const existingEmployee = await employeeModel.getEmployeeByEmail(employeeData.email);
    if (existingEmployee) {
      return res.status(400).json({
        success: false,
        message: 'Employee with this email already exists'
      });
    }
    
    const newEmployee = await employeeModel.createEmployee(employeeData);
    
    res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: {
        employee: newEmployee
      }
    });
  } catch (error) {
    console.error('Create employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create employee'
    });
  }
};

/**
 * Update employee (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const updateEmployee = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { id } = req.params;
    const employeeData = req.body;
    
    // Check if employee exists
    const existingEmployee = await employeeModel.getEmployeeById(id);
    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }
    
    const updatedEmployee = await employeeModel.updateEmployee(id, employeeData);
    
    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: {
        employee: updatedEmployee
      }
    });
  } catch (error) {
    console.error('Update employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update employee'
    });
  }
};

/**
 * Delete employee (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const deleteEmployee = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { id } = req.params;
    
    // Check if employee exists
    const existingEmployee = await employeeModel.getEmployeeById(id);
    if (!existingEmployee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found'
      });
    }
    
    const deleted = await employeeModel.deleteEmployee(id);
    
    if (deleted) {
      res.status(200).json({
        success: true,
        message: 'Employee deleted successfully'
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to delete employee'
      });
    }
  } catch (error) {
    console.error('Delete employee error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete employee'
    });
  }
};

module.exports = {
  getProfile,
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
};