const express = require('express');
const leadController = require('../controllers/leadController');
const authMiddleware = require('../middleware/authMiddleware');
const tenantMiddleware = require('../middleware/tenantMiddleware');
const rbacMiddleware = require('../middleware/rbacMiddleware');
const { validateCreateLead, validateUpdateLead, validateLeadId, handleValidationErrors } = require('../validators/modulesValidator');

const router = express.Router();

// All lead routes require auth and tenant middleware
router.use(authMiddleware, tenantMiddleware);

// Create lead (school_admin, counselor, front_desk, marketing)
router.post(
    '/',
    rbacMiddleware(['school_admin', 'counselor', 'front_desk', 'marketing']),
    validateCreateLead,
    handleValidationErrors,
    leadController.createLead
);

// Get all leads
router.get('/', leadController.getLeads);

// Get lead by ID
router.get('/:id', validateLeadId, handleValidationErrors, leadController.getLeadById);

// Update lead
router.put(
    '/:id',
    validateLeadId,
    validateUpdateLead,
    handleValidationErrors,
    rbacMiddleware(['school_admin', 'counselor']),
    leadController.updateLead
);

// Delete lead
router.delete('/:id', validateLeadId, handleValidationErrors, rbacMiddleware(['school_admin']), leadController.deleteLead);

// Get leads by status
router.get('/status/:status', leadController.getLeadsByStatus);

// Get conversion funnel
router.get('/funnel/conversion', leadController.getConversionFunnel);

module.exports = router;
