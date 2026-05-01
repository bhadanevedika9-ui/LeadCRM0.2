const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const authMiddleware = require('../middleware/authMiddleware');
const tenantMiddleware = require('../middleware/tenantMiddleware');

router.get('/enrollment-trend', authMiddleware, tenantMiddleware, dashboardController.getEnrollmentTrend);
router.get('/status-distribution', authMiddleware, tenantMiddleware, dashboardController.getStatusDistribution);
router.get('/inquiries-by-grade', authMiddleware, tenantMiddleware, dashboardController.getInquiriesByGrade);
router.get('/recent-activities', authMiddleware, tenantMiddleware, dashboardController.getRecentActivities);

module.exports = router;