const authService = require('./authService');
const { sendSuccess, sendError, catchAsync } = require('../utils/responseHandler');

class AuthController {
    // Register school
    registerSchool = catchAsync(async (req, res) => {
        const result = await authService.registerSchool(req.body);
        sendSuccess(res, 'School registered successfully', result, 201);
    });

    // Login
    login = catchAsync(async (req, res) => {
        const { email, password } = req.body;
        const result = await authService.login(email, password);
        sendSuccess(res, 'Login successful', result, 200);
    });

    // Refresh token
    refreshToken = catchAsync(async (req, res) => {
        const { refreshToken } = req.body;
        const result = await authService.refreshToken(refreshToken);
        sendSuccess(res, 'Token refreshed', result, 200);
    });

    // Get current user
    getCurrentUser = catchAsync(async (req, res) => {
        const user = await authService.getCurrentUser(req.user.id);
        sendSuccess(res, 'User fetched', user, 200);
    });

    // Logout (client-side token deletion, backend just responds)
    logout = catchAsync(async (req, res) => {
        sendSuccess(res, 'Logged out successfully', null, 200);
    });

    // Forgot password
    forgotPassword = catchAsync(async (req, res) => {
        const { email } = req.body;
        const result = await authService.forgotPassword(email);
        sendSuccess(res, 'Password reset link sent', result, 200);
    });

    // Reset password
    resetPassword = catchAsync(async (req, res) => {
        const { token, password } = req.body;
        const result = await authService.resetPassword(token, password);
        sendSuccess(res, 'Password reset successfully', result, 200);
    });
}

module.exports = new AuthController();
