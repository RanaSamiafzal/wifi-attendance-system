const express = require('express');
const router = express.Router();
const { authorizeAdmin } = require('../middleware/authMiddleware');
const {
  createAdmin,
  getDashboardStats,
  getAttendanceSummary
} = require('../controllers/adminController');

/**
 * @route   POST /api/admin/create
 * @desc    Create a new admin user (admin only)
 * @access  Private (Admin)
 */
router.post('/create', authorizeAdmin, createAdmin);

/**
 * @route   GET /api/admin/dashboard
 * @desc    Get admin dashboard statistics
 * @access  Private (Admin)
 */
router.get('/dashboard', authorizeAdmin, getDashboardStats);

/**
 * @route   GET /api/admin/reports/attendance
 * @desc    Get attendance summary for reports
 * @access  Private (Admin)
 */
router.get('/reports/attendance', authorizeAdmin, getAttendanceSummary);

module.exports = router;