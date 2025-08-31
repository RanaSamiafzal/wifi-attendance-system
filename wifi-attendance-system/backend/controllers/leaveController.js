const leaveModel = require('../models/leaveModel');

/**
 * Create a new leave request
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const createLeaveRequest = async (req, res) => {
  try {
    const { start_date, end_date, reason } = req.body;
    
    // Validate input
    if (!start_date || !end_date || !reason) {
      return res.status(400).json({
        success: false,
        message: 'Start date, end date, and reason are required'
      });
    }
    
    // Validate date range
    if (new Date(start_date) > new Date(end_date)) {
      return res.status(400).json({
        success: false,
        message: 'Start date must be before end date'
      });
    }
    
    const leaveData = {
      employee_id: req.user.id,
      start_date,
      end_date,
      reason
    };
    
    const leaveRequest = await leaveModel.createLeaveRequest(leaveData);
    
    res.status(201).json({
      success: true,
      message: 'Leave request submitted successfully',
      data: {
        leaveRequest
      }
    });
  } catch (error) {
    console.error('Create leave request error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit leave request'
    });
  }
};

/**
 * Get leave requests for current user
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getUserLeaveRequests = async (req, res) => {
  try {
    const { status, startDate, endDate } = req.query;
    const filters = {};
    
    if (status) filters.status = status;
    if (startDate && endDate) {
      filters.startDate = startDate;
      filters.endDate = endDate;
    }
    
    const leaveRequests = await leaveModel.getLeaveRequestsByEmployeeId(req.user.id, filters);
    
    res.status(200).json({
      success: true,
      data: {
        leaveRequests
      }
    });
  } catch (error) {
    console.error('Get user leave requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve leave requests'
    });
  }
};

/**
 * Get all leave requests (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const getAllLeaveRequests = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { status, employeeId, department, startDate, endDate } = req.query;
    const filters = {};
    
    if (status) filters.status = status;
    if (employeeId) filters.employeeId = employeeId;
    if (department) filters.department = department;
    if (startDate && endDate) {
      filters.startDate = startDate;
      filters.endDate = endDate;
    }
    
    const leaveRequests = await leaveModel.getAllLeaveRequests(filters);
    
    res.status(200).json({
      success: true,
      data: {
        leaveRequests
      }
    });
  } catch (error) {
    console.error('Get all leave requests error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve leave requests'
    });
  }
};

/**
 * Update leave request status (admin only)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const updateLeaveRequestStatus = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin privileges required.'
      });
    }
    
    const { id } = req.params;
    const { status, remarks } = req.body;
    
    // Validate status
    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be either approved or rejected'
      });
    }
    
    // Check if leave request exists
    const existingLeaveRequest = await leaveModel.getLeaveRequestById(id);
    if (!existingLeaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }
    
    const updatedLeaveRequest = await leaveModel.updateLeaveRequestStatus(id, status, remarks);
    
    res.status(200).json({
      success: true,
      message: `Leave request ${status} successfully`,
      data: {
        leaveRequest: updatedLeaveRequest
      }
    });
  } catch (error) {
    console.error('Update leave request status error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update leave request status'
    });
  }
};

/**
 * Delete leave request (only pending requests can be deleted)
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 */
const deleteLeaveRequest = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Check if leave request exists and belongs to user
    const existingLeaveRequest = await leaveModel.getLeaveRequestById(id);
    if (!existingLeaveRequest) {
      return res.status(404).json({
        success: false,
        message: 'Leave request not found'
      });
    }
    
    if (existingLeaveRequest.employee_id !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. You can only delete your own leave requests.'
      });
    }
    
    // Only pending requests can be deleted
    if (existingLeaveRequest.status !== 'pending') {
      return res.status(400).json({
        success: false,
        message: 'Only pending leave requests can be deleted'
      });
    }
    
    const deleted = await leaveModel.deleteLeaveRequest(id);
    
    if (deleted) {
      res.status(200).json({
        success: true,
        message: 'Leave request deleted successfully'
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to delete leave request'
      });
    }
  } catch (error) {
    console.error('Delete leave request error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete leave request'
    });
  }
};

module.exports = {
  createLeaveRequest,
  getUserLeaveRequests,
  getAllLeaveRequests,
  updateLeaveRequestStatus,
  deleteLeaveRequest
};