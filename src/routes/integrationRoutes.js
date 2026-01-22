/**
 * Integration routes
 * Maps integration endpoints to controllers
 */

const express = require('express');
const router = express.Router();
const { saveRestOperationController } = require('../controllers/integrationController');
const { createMenuController } = require('../controllers/menuController');

/**
 * POST /api/integration/create-rest-config
 * Create rest config endpoint
 */
router.post('/create-rest-config', saveRestOperationController);

/**
 * POST /api/integration/create-menu
 * Create menu endpoint - uploads Menu.NTGapps file
 */
router.post('/create-menu', createMenuController);

module.exports = router;
