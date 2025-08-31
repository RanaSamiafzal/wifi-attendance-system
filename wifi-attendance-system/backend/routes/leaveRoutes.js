const express = require('express');
const router = express.Router();
const { authenticate, authorizeAdmin } = require('../middleware/authMiddleware');
const {
  createLeaveRequest,
  getUserLeaveRequests,
  getAllLeaveRequests,
  updateLeaveRequestStatus,
  deleteLeaveRequest
} = require('../controllers/leaveController');

/**
 * @route   POST /api/leave/request
 * @desc    Create a new leave request
 * @access  Private
 */
router.post('/request', authenticate, createLeaveRequest);

/**
 * @route   GET /api/leave/user
 * @desc    Get leave requests for current user
 * @access  Private
 */
router.get('/user', authenticate, getUserLeaveRequests);

/**
 * @route   GET /api/leave/all
 * @desc    Get all leave requests (admin only)
 * @access  Private (Admin)
 */
router.get('/all', authorizeAdmin, getAllLeaveRequests);

/**
 * @route   PUT /api/leave/:id/status
 * @desc    Update leave request status (admin only)
 * @access  Private (Admin)
 */
router.put('/:id/status', authorizeAdmin, updateLeaveRequestStatus);

/**
 * @route   DELETE /api/leave/:id
 * @desc    Delete leave request (only pending requests)
 * @access  Private
 */
router.delete('/:id', authenticate, deleteLeaveRequest);

module.exports = router;