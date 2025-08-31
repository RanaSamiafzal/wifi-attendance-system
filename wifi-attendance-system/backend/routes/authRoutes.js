const express = require('express');
const router = express.Router();
const { employeeLogin, adminLogin, logout } = require('../controllers/authController');

/**
 * @route   POST /api/auth/login
 * @desc    Employee login
 * @access  Public
 */
router.post('/login', employeeLogin);

/**
 * @route   POST /api/auth/admin/login
 * @desc    Admin login
 * @access  Public
 */
router.post('/admin/login', adminLogin);

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user (handled client-side by removing token)
 * @access  Private
 */
router.post('/logout', logout);

module.exports = router;