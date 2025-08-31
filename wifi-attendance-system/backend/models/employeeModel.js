const pool = require('../config/database');
const { hashPassword } = require('../utils/authUtils');

/**
 * Create a new employee
 * @param {object} employeeData - Employee data
 * @returns {Promise<object>} - Created employee
 */
const createEmployee = async (employeeData) => {
  const { employee_id, name, email, password, department, position, mac_address } = employeeData;
  
  // Hash the password
  const hashedPassword = await hashPassword(password);
  
  const [result] = await pool.execute(
    'INSERT INTO employees (employee_id, name, email, password, department, position, mac_address) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [employee_id, name, email, hashedPassword, department, position, mac_address]
  );
  
  return { id: result.insertId, ...employeeData };
};

/**
 * Get employee by email
 * @param {string} email - Employee email
 * @returns {Promise<object|null>} - Employee object or null
 */
const getEmployeeByEmail = async (email) => {
  const [rows] = await pool.execute(
    'SELECT * FROM employees WHERE email = ?',
    [email]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

/**
 * Get employee by ID
 * @param {number} id - Employee ID
 * @returns {Promise<object|null>} - Employee object or null
 */
const getEmployeeById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT id, employee_id, name, email, department, position, mac_address, created_at FROM employees WHERE id = ?',
    [id]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

/**
 * Get all employees with optional filters
 * @param {object} filters - Filter options
 * @returns {Promise<Array>} - Array of employees
 */
const getAllEmployees = async (filters = {}) => {
  let query = 'SELECT id, employee_id, name, email, department, position, mac_address, created_at FROM employees WHERE 1=1';
  const params = [];
  
  if (filters.search) {
    query += ' AND (name LIKE ? OR employee_id LIKE ? OR email LIKE ?)';
    params.push(`%${filters.search}%`, `%${filters.search}%`, `%${filters.search}%`);
  }
  
  if (filters.department) {
    query += ' AND department = ?';
    params.push(filters.department);
  }
  
  const [rows] = await pool.execute(query, params);
  return rows;
};

/**
 * Update employee information
 * @param {number} id - Employee ID
 * @param {object} employeeData - Employee data to update
 * @returns {Promise<object>} - Updated employee
 */
const updateEmployee = async (id, employeeData) => {
  const { employee_id, name, email, department, position, mac_address } = employeeData;
  
  const [result] = await pool.execute(
    'UPDATE employees SET employee_id = ?, name = ?, email = ?, department = ?, position = ?, mac_address = ? WHERE id = ?',
    [employee_id, name, email, department, position, mac_address, id]
  );
  
  if (result.affectedRows === 0) {
    throw new Error('Employee not found');
  }
  
  return await getEmployeeById(id);
};

/**
 * Delete employee
 * @param {number} id - Employee ID
 * @returns {Promise<boolean>} - True if deleted
 */
const deleteEmployee = async (id) => {
  const [result] = await pool.execute(
    'DELETE FROM employees WHERE id = ?',
    [id]
  );
  
  return result.affectedRows > 0;
};

module.exports = {
  createEmployee,
  getEmployeeByEmail,
  getEmployeeById,
  getAllEmployees,
  updateEmployee,
  deleteEmployee
};