const express = require('express');
const router = express.Router();
const { authenticate, authorizeAdmin } = require('../middleware/authMiddleware');
const {
  getProfile,
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee
} = require('../controllers/employeeController');

/**
 * @route   GET /api/employees/profile
 * @desc    Get current employee profile
 * @access  Private
 */
router.get('/profile', authenticate, getProfile);

/**
 * @route   GET /api/employees
 * @desc    Get all employees (admin only)
 * @access  Private (Admin)
 */
router.get('/', authorizeAdmin, getAllEmployees);

/**
 * @route   GET /api/employees/:id
 * @desc    Get employee by ID (admin only)
 * @access  Private (Admin)
 */
router.get('/:id', authorizeAdmin, getEmployeeById);

/**
 * @route   POST /api/employees
 * @desc    Create new employee (admin only)
 * @access  Private (Admin)
 */
router.post('/', authorizeAdmin, createEmployee);

/**
 * @route   PUT /api/employees/:id
 * @desc    Update employee (admin only)
 * @access  Private (Admin)
 */
router.put('/:id', authorizeAdmin, updateEmployee);

/**
 * @route   DELETE /api/employees/:id
 * @desc    Delete employee (admin only)
 * @access  Private (Admin)
 */
router.delete('/:id', authorizeAdmin, deleteEmployee);

module.exports = router;