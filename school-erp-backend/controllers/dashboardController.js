const dashboardService = require('../services/dashboardService');
const responseHandler = require('../utils/responseHandler');

const getEnrollmentTrend = async (req, res, next) => {
    try {
        const data = await dashboardService.getEnrollmentTrend(req.tenantId);
        responseHandler.success(res, data);
    } catch (error) {
        next(error);
    }
};

const getStatusDistribution = async (req, res, next) => {
    try {
        const data = await dashboardService.getStatusDistribution(req.tenantId);
        responseHandler.success(res, data);
    } catch (error) {
        next(error);
    }
};

const getInquiriesByGrade = async (req, res, next) => {
    try {
        const data = await dashboardService.getInquiriesByGrade(req.tenantId);
        responseHandler.success(res, data);
    } catch (error) {
        next(error);
    }
};

const getRecentActivities = async (req, res, next) => {
    try {
        const data = await dashboardService.getRecentActivities(req.tenantId);
        responseHandler.success(res, data);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getEnrollmentTrend,
    getStatusDistribution,
    getInquiriesByGrade,
    getRecentActivities,
};