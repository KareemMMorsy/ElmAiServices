/**
 * Authentication routes
 * Maps authentication endpoints to controllers
 */

const express = require('express');
const router = express.Router();
const { loginController } = require('../controllers/authController');

/**
 * POST /api/auth/login
 * Login endpoint
 */
router.post('/login', loginController);

module.exports = router;
