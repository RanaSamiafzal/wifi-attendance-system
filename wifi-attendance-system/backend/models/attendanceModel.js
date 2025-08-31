const pool = require('../config/database');

/**
 * Create attendance record
 * @param {object} attendanceData - Attendance data
 * @returns {Promise<object>} - Created attendance record
 */
const createAttendance = async (attendanceData) => {
  const { employee_id, method, ip_address, mac_address, location } = attendanceData;
  
  const [result] = await pool.execute(
    'INSERT INTO attendance (employee_id, method, ip_address, mac_address, location) VALUES (?, ?, ?, ?, ?)',
    [employee_id, method, ip_address, mac_address, location]
  );
  
  return getAttendanceById(result.insertId);
};

/**
 * Get attendance record by ID
 * @param {number} id - Attendance record ID
 * @returns {Promise<object|null>} - Attendance record or null
 */
const getAttendanceById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT * FROM attendance WHERE id = ?',
    [id]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

/**
 * Get attendance records for an employee
 * @param {number} employeeId - Employee ID
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} - Array of attendance records
 */
const getAttendanceByEmployeeId = async (employeeId, filters = {}) => {
  let query = 'SELECT * FROM attendance WHERE employee_id = ?';
  const params = [employeeId];
  
  if (filters.startDate && filters.endDate) {
    query += ' AND DATE(check_in_time) BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  } else if (filters.startDate) {
    query += ' AND DATE(check_in_time) >= ?';
    params.push(filters.startDate);
  } else if (filters.endDate) {
    query += ' AND DATE(check_in_time) <= ?';
    params.push(filters.endDate);
  }
  
  query += ' ORDER BY check_in_time DESC';
  
  const [rows] = await pool.execute(query, params);
  return rows;
};

/**
 * Get attendance records for all employees
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} - Array of attendance records
 */
const getAllAttendance = async (filters = {}) => {
  let query = 'SELECT a.*, e.name as employee_name, e.employee_id as employee_code FROM attendance a JOIN employees e ON a.employee_id = e.id WHERE 1=1';
  const params = [];
  
  if (filters.employeeId) {
    query += ' AND a.employee_id = ?';
    params.push(filters.employeeId);
  }
  
  if (filters.startDate && filters.endDate) {
    query += ' AND DATE(a.check_in_time) BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  } else if (filters.startDate) {
    query += ' AND DATE(a.check_in_time) >= ?';
    params.push(filters.startDate);
  } else if (filters.endDate) {
    query += ' AND DATE(a.check_in_time) <= ?';
    params.push(filters.endDate);
  }
  
  if (filters.method) {
    query += ' AND a.method = ?';
    params.push(filters.method);
  }
  
  query += ' ORDER BY a.check_in_time DESC';
  
  const [rows] = await pool.execute(query, params);
  return rows;
};

/**
 * Get today's attendance status for an employee
 * @param {number} employeeId - Employee ID
 * @returns {Promise<object|null>} - Today's attendance record or null
 */
const getTodaysAttendance = async (employeeId) => {
  const today = new Date().toISOString().split('T')[0];
  
  const [rows] = await pool.execute(
    'SELECT * FROM attendance WHERE employee_id = ? AND DATE(check_in_time) = ? ORDER BY check_in_time DESC LIMIT 1',
    [employeeId, today]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

/**
 * Get late arrivals for a specific period
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} - Array of late arrival records
 */
const getLateArrivals = async (filters = {}) => {
  // This would require a more complex query with office start time settings
  // For now, we'll return an empty array
  return [];
};

/**
 * Get attendance summary for reports
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} - Attendance summary data
 */
const getAttendanceSummary = async (filters = {}) => {
  let query = `
    SELECT 
      DATE(check_in_time) as date,
      COUNT(*) as total_attendance,
      COUNT(CASE WHEN TIME(check_in_time) > '09:30:00' THEN 1 END) as late_arrivals
    FROM attendance 
    WHERE 1=1
  `;
  
  const params = [];
  
  if (filters.startDate && filters.endDate) {
    query += ' AND DATE(check_in_time) BETWEEN ? AND ?';
    params.push(filters.startDate, filters.endDate);
  }
  
  query += ' GROUP BY DATE(check_in_time) ORDER BY date DESC';
  
  const [rows] = await pool.execute(query, params);
  return rows;
};

module.exports = {
  createAttendance,
  getAttendanceById,
  getAttendanceByEmployeeId,
  getAllAttendance,
  getTodaysAttendance,
  getLateArrivals,
  getAttendanceSummary
};