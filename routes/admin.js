const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/DashboardController');
const auth = require('../middlewares/auth');
const role = require('../middlewares/role');

// Admin only dashboard stats
router.get('/stats', auth, role(['admin']), dashboardController.getDashboardStats);

module.exports = router;
