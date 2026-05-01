const { v4: uuidv4 } = require('uuid');

// Generate unique reference number
const generateRefNo = (prefix = 'REF') => {
    return `${prefix}-${Date.now()}-${uuidv4().substring(0, 8).toUpperCase()}`;
};

// Pagination helper
const getPagination = (page = 1, limit = 10) => {
    const offset = (page - 1) * limit;
    return { offset, limit };
};

// Format pagination response
const formatPagination = (data, page, limit, total) => {
    return {
        data,
        pagination: {
            page: parseInt(page),
            limit: parseInt(limit),
            total,
            pages: Math.ceil(total / limit),
        },
    };
};

// Get date range
const getDateRange = (days = 30) => {
    const endDate = new Date();
    const startDate = new Date(endDate);
    startDate.setDate(startDate.getDate() - days);
    return { startDate, endDate };
};

// Format date for database
const formatDateForDB = (date) => {
    return new Date(date).toISOString();
};

module.exports = {
    generateRefNo,
    getPagination,
    formatPagination,
    getDateRange,
    formatDateForDB,
};
