const tenantMiddleware = (req, res, next) => {
    if (!req.user || !req.user.tenantId) {
        return res.status(400).json({ success: false, message: 'Tenant ID not found in token' });
    }
    req.tenantId = req.user.tenantId;
    next();
};

module.exports = tenantMiddleware;