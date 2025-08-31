const { getEmployeeByEmail } = require('../models/employeeModel');
const { getAdminByUsername } = require('../models/adminModel');
const { comparePassword, generateToken } = require('../utils/authUtils');

/**
 * Employee login
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const employeeLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    
    // Get employee by email
    const employee = await getEmployeeByEmail(email);
    
    if (!employee) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Compare passwords
    const isPasswordValid = await comparePassword(password, employee.password);
    
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Generate JWT token
    const token = generateToken({ id: employee.id, role: 'employee' });
    
    // Remove password from response
    delete employee.password;
    
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: employee
      }
    });
  } catch (error) {
    console.error('Employee login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

/**
 * Admin login
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;
    
    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }
    
    // Get admin by username
    const admin = await getAdminByUsername(username);
    
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Compare passwords
    const isPasswordValid = await comparePassword(password, admin.password);
    
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }
    
    // Generate JWT token
    const token = generateToken({ id: admin.id, role: 'admin' });
    
    // Remove password from response
    delete admin.password;
    
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        admin
      }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

/**
 * Logout
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const logout = (req, res) => {
  // For JWT, logout is handled client-side by removing the token
  res.status(200).json({
    success: true,
    message: 'Logout successful'
  });
};

module.exports = {
  employeeLogin,
  adminLogin,
  logout
};