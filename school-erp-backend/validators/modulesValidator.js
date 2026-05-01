const { body, param, validationResult } = require('express-validator');

// Lead validators
const validateCreateLead = [
    body('studentFirstName').trim().notEmpty().withMessage('Student first name is required'),
    body('studentLastName').trim().notEmpty().withMessage('Student last name is required'),
    body('applyingForGrade').notEmpty().withMessage('Grade is required'),
    body('leadSource').isIn(['website', 'referral', 'social_media', 'advertisement', 'direct_contact', 'event', 'other']).withMessage('Invalid lead source'),
    body('fatherName').optional().trim(),
    body('motherName').optional().trim(),
    body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
];

const validateUpdateLead = [
    body('studentFirstName').optional().trim(),
    body('studentLastName').optional().trim(),
    body('status').optional().isIn(['new', 'contacted', 'qualified', 'tour_scheduled', 'application_started', 'submitted', 'under_review', 'accepted', 'enrolled', 'lost']).withMessage('Invalid status'),
    body('priority').optional().isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
];

const validateLeadId = [
    param('id').isInt().withMessage('Lead ID must be a valid number'),
];

// Application validators
const validateCreateApplication = [
    body('leadId').isInt().withMessage('Lead ID is required'),
    body('formData').optional().isObject().withMessage('Form data must be an object'),
];

const validateUpdateApplication = [
    body('status').optional().isIn(['draft', 'submitted', 'under_review', 'accepted', 'rejected', 'waitlisted']).withMessage('Invalid status'),
    body('paymentStatus').optional().isIn(['pending', 'completed', 'failed']).withMessage('Invalid payment status'),
];

const validateApplicationId = [
    param('id').isInt().withMessage('Application ID must be a valid number'),
];

// Task validators
const validateCreateTask = [
    body('title').trim().notEmpty().withMessage('Task title is required'),
    body('taskType').isIn(['follow_up', 'call', 'email', 'meeting', 'tour', 'other']).withMessage('Invalid task type'),
    body('dueDate').isISO8601().withMessage('Valid due date is required'),
    body('assignedToId').isInt().withMessage('Assigned to ID is required'),
];

const validateUpdateTask = [
    body('status').optional().isIn(['pending', 'in_progress', 'completed', 'cancelled']).withMessage('Invalid status'),
    body('priority').optional().isIn(['low', 'medium', 'high', 'urgent']).withMessage('Invalid priority'),
];

const validateTaskId = [
    param('id').isInt().withMessage('Task ID must be a valid number'),
];

// Communication validators
const validateCommunication = [
    body('leadId').isInt().withMessage('Lead ID is required'),
    body('communicationType').isIn(['email', 'call', 'sms', 'whatsapp', 'in_person', 'video_call']).withMessage('Invalid communication type'),
    body('direction').isIn(['incoming', 'outgoing']).withMessage('Invalid direction'),
    body('message').trim().notEmpty().withMessage('Message is required'),
];

const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: errors.array().map(err => ({
                field: err.param,
                message: err.msg,
            })),
        });
    }
    next();
};

module.exports = {
    validateCreateLead,
    validateUpdateLead,
    validateLeadId,
    validateCreateApplication,
    validateUpdateApplication,
    validateApplicationId,
    validateCreateTask,
    validateUpdateTask,
    validateTaskId,
    validateCommunication,
    handleValidationErrors,
};
