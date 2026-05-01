const express = require('express');
const controllers = require('../controllers/modulesController');
const authMiddleware = require('../middleware/authMiddleware');
const tenantMiddleware = require('../middleware/tenantMiddleware');
const rbacMiddleware = require('../middleware/rbacMiddleware');

const router = express.Router();

// All routes require auth and tenant middleware
router.use(authMiddleware, tenantMiddleware);

// ===== APPLICATIONS ROUTES =====
router.post('/applications', rbacMiddleware(['school_admin', 'counselor']), controllers.createApplication);
router.get('/applications', controllers.getApplications);
router.get('/applications/:id', controllers.getApplicationById);
router.put('/applications/:id', rbacMiddleware(['school_admin', 'counselor']), controllers.updateApplication);
router.delete('/applications/:id', rbacMiddleware(['school_admin']), controllers.deleteApplication);

// ===== TASKS ROUTES =====
router.post('/tasks', rbacMiddleware(['school_admin', 'counselor', 'front_desk']), controllers.createTask);
router.get('/tasks', controllers.getTasks);
router.get('/tasks/:id', controllers.getTaskById);
router.put('/tasks/:id', controllers.updateTask);
router.post('/tasks/:id/complete', controllers.completeTask);
router.delete('/tasks/:id', rbacMiddleware(['school_admin']), controllers.deleteTask);

// ===== COMMUNICATION ROUTES =====
router.post('/communication/log', controllers.logCommunication);
router.get('/communication/history/:leadId', controllers.getCommunicationHistory);
router.get('/communication/all', controllers.getTenantCommunications);

// ===== SETTINGS ROUTES =====
router.get('/settings/:key', controllers.getSetting);
router.get('/settings', controllers.getSettings);
router.post('/settings', rbacMiddleware(['school_admin']), controllers.saveSetting);

// ===== REPORTS ROUTES =====
router.get('/reports/lead-source-roi', controllers.getLeadSourceROI);
router.get('/reports/conversion-funnel', controllers.getConversionFunnel);
router.get('/reports/counselor-performance', controllers.getCounselorPerformance);
router.get('/reports/branch-comparison', controllers.getBranchComparison);
router.get('/reports/monthly-revenue', controllers.getMonthlyRevenue);

module.exports = router;
