const { body, param, query, validationResult } = require('express-validator');

// Auth validators
const validateRegister = [
    body('schoolName').trim().notEmpty().withMessage('School name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
    body('firstName').trim().notEmpty().withMessage('First name is required'),
    body('lastName').trim().notEmpty().withMessage('Last name is required'),
];

const validateLogin = [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
];

const validateRefreshToken = [
    body('refreshToken').notEmpty().withMessage('Refresh token is required'),
];

const validateForgotPassword = [
    body('email').isEmail().withMessage('Valid email is required'),
];

const validateResetPassword = [
    body('token').notEmpty().withMessage('Reset token is required'),
    body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
];

// Handle validation errors middleware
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
    validateRegister,
    validateLogin,
    validateRefreshToken,
    validateForgotPassword,
    validateResetPassword,
    handleValidationErrors,
};
