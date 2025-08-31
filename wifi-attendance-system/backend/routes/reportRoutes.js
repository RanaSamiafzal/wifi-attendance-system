const express = require('express');
const router = express.Router();
const { authorizeAdmin } = require('../middleware/authMiddleware');
const {
  getAttendanceReport,
  getLateArrivalsReport,
  getLeaveRequestsReport,
  exportAttendanceCSV
} = require('../controllers/reportController');

/**
 * @route   GET /api/reports/attendance
 * @desc    Get attendance report (admin only)
 * @access  Private (Admin)
 */
router.get('/attendance', authorizeAdmin, getAttendanceReport);

/**
 * @route   GET /api/reports/late-arrivals
 * @desc    Get late arrivals report (admin only)
 * @access  Private (Admin)
 */
router.get('/late-arrivals', authorizeAdmin, getLateArrivalsReport);

/**
 * @route   GET /api/reports/leave-requests
 * @desc    Get leave requests report (admin only)
 * @access  Private (Admin)
 */
router.get('/leave-requests', authorizeAdmin, getLeaveRequestsReport);

/**
 * @route   GET /api/reports/export/attendance/csv
 * @desc    Export attendance data as CSV (admin only)
 * @access  Private (Admin)
 */
router.get('/export/attendance/csv', authorizeAdmin, exportAttendanceCSV);

module.exports = router;