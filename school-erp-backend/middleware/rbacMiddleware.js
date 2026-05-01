// RBAC (Role-Based Access Control) middleware
const rbacMiddleware = (requiredRoles = []) => {
    return (req, res, next) => {
        try {
            if (!req.user) {
                return res.status(401).json({
                    success: false,
                    message: 'User not authenticated',
                    error: 'Authentication required',
                });
            }

            if (requiredRoles.length === 0) {
                return next(); // No role restriction
            }

            if (!requiredRoles.includes(req.user.role)) {
                return res.status(403).json({
                    success: false,
                    message: 'Insufficient permissions',
                    error: `Required role: ${requiredRoles.join(' or ')}`,
                });
            }

            next();
        } catch (error) {
            return res.status(500).json({
                success: false,
                message: 'Error in RBAC middleware',
                error: error.message,
            });
        }
    };
};

module.exports = rbacMiddleware;
