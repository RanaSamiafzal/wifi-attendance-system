const pool = require('../config/database');

/**
 * Create a new leave request
 * @param {object} leaveData - Leave request data
 * @returns {Promise<object>} - Created leave request
 */
const createLeaveRequest = async (leaveData) => {
  const { employee_id, start_date, end_date, reason } = leaveData;
  
  const [result] = await pool.execute(
    'INSERT INTO leave_requests (employee_id, start_date, end_date, reason) VALUES (?, ?, ?, ?)',
    [employee_id, start_date, end_date, reason]
  );
  
  return getLeaveRequestById(result.insertId);
};

/**
 * Get leave request by ID
 * @param {number} id - Leave request ID
 * @returns {Promise<object|null>} - Leave request or null
 */
const getLeaveRequestById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT * FROM leave_requests WHERE id = ?',
    [id]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

/**
 * Get leave requests for an employee
 * @param {number} employeeId - Employee ID
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} - Array of leave requests
 */
const getLeaveRequestsByEmployeeId = async (employeeId, filters = {}) => {
  let query = 'SELECT * FROM leave_requests WHERE employee_id = ?';
  const params = [employeeId];
  
  if (filters.status) {
    query += ' AND status = ?';
    params.push(filters.status);
  }
  
  if (filters.startDate && filters.endDate) {
    query += ' AND start_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }
  
  query += ' ORDER BY created_at DESC';
  
  const [rows] = await pool.execute(query, params);
  return rows;
};

/**
 * Get all leave requests with employee details
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} - Array of leave requests with employee details
 */
const getAllLeaveRequests = async (filters = {}) => {
  let query = `
    SELECT 
      lr.*, 
      e.name as employee_name, 
      e.employee_id as employee_code,
      e.department
    FROM leave_requests lr 
    JOIN employees e ON lr.employee_id = e.id 
    WHERE 1=1
  `;
  
  const params = [];
  
  if (filters.status) {
    query += ' AND lr.status = ?';
    params.push(filters.status);
  }
  
  if (filters.employeeId) {
    query += ' AND lr.employee_id = ?';
    params.push(filters.employeeId);
  }
  
  if (filters.department) {
    query += ' AND e.department = ?';
    params.push(filters.department);
  }
  
  if (filters.startDate && filters.endDate) {
    query += ' AND lr.start_date BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }
  
  query += ' ORDER BY lr.created_at DESC';
  
  const [rows] = await pool.execute(query, params);
  return rows;
};

/**
 * Update leave request status
 * @param {number} id - Leave request ID
 * @param {string} status - New status
 * @param {string} remarks - Remarks (optional)
 * @returns {Promise<object>} - Updated leave request
 */
const updateLeaveRequestStatus = async (id, status, remarks = null) => {
  const [result] = await pool.execute(
    'UPDATE leave_requests SET status = ?, remarks = ? WHERE id = ?',
    [status, remarks, id]
  );
  
  if (result.affectedRows === 0) {
    throw new Error('Leave request not found');
  }
  
  return await getLeaveRequestById(id);
};

/**
 * Delete leave request
 * @param {number} id - Leave request ID
 * @returns {Promise<boolean>} - True if deleted
 */
const deleteLeaveRequest = async (id) => {
  const [result] = await pool.execute(
    'DELETE FROM leave_requests WHERE id = ? AND status = "pending"',
    [id]
  );
  
  return result.affectedRows > 0;
};

module.exports = {
  createLeaveRequest,
  getLeaveRequestById,
  getLeaveRequestsByEmployeeId,
  getAllLeaveRequests,
  updateLeaveRequestStatus,
  deleteLeaveRequest
};