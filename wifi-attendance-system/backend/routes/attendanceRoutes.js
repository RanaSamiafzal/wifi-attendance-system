const express = require('express');
const router = express.Router();
const { authenticate, authorizeAdmin } = require('../middleware/authMiddleware');
const {
  markWifiAttendance,
  getUserAttendance,
  getAllAttendance,
  getTodaysAttendance,
  markManualAttendance
} = require('../controllers/attendanceController');

/**
 * @route   POST /api/attendance/wifi/scan
 * @desc    Scan network and mark attendance for connected employees (admin only)
 * @access  Private (Admin)
 */
router.post('/wifi/scan', authorizeAdmin, markWifiAttendance);

/**
 * @route   GET /api/attendance/user
 * @desc    Get attendance records for current user
 * @access  Private
 */
router.get('/user', authenticate, getUserAttendance);

/**
 * @route   GET /api/attendance/all
 * @desc    Get all attendance records (admin only)
 * @access  Private (Admin)
 */
router.get('/all', authorizeAdmin, getAllAttendance);

/**
 * @route   GET /api/attendance/today
 * @desc    Get today's attendance status for current user
 * @access  Private
 */
router.get('/today', authenticate, getTodaysAttendance);

/**
 * @route   POST /api/attendance/manual
 * @desc    Mark manual attendance for current user
 * @access  Private
 */
router.post('/manual', authenticate, markManualAttendance);

module.exports = router;