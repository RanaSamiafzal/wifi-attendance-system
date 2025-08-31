const pool = require('../config/database');
const { hashPassword } = require('../utils/authUtils');

/**
 * Create a new admin
 * @param {object} adminData - Admin data
 * @returns {Promise<object>} - Created admin
 */
const createAdmin = async (adminData) => {
  const { username, email, password } = adminData;
  
  // Hash the password
  const hashedPassword = await hashPassword(password);
  
  const [result] = await pool.execute(
    'INSERT INTO admins (username, email, password) VALUES (?, ?, ?)',
    [username, email, hashedPassword]
  );
  
  return { id: result.insertId, ...adminData };
};

/**
 * Get admin by username
 * @param {string} username - Admin username
 * @returns {Promise<object|null>} - Admin object or null
 */
const getAdminByUsername = async (username) => {
  const [rows] = await pool.execute(
    'SELECT * FROM admins WHERE username = ?',
    [username]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

/**
 * Get admin by ID
 * @param {number} id - Admin ID
 * @returns {Promise<object|null>} - Admin object or null
 */
const getAdminById = async (id) => {
  const [rows] = await pool.execute(
    'SELECT id, username, email, created_at FROM admins WHERE id = ?',
    [id]
  );
  
  return rows.length > 0 ? rows[0] : null;
};

module.exports = {
  createAdmin,
  getAdminByUsername,
  getAdminById
};