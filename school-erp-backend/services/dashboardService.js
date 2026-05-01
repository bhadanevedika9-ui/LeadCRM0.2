const { Lead, Activity, Sequelize } = require('../models');

const getEnrollmentTrend = async (tenantId) => {
    const data = await Lead.findAll({
        where: { tenantId },
        attributes: [
            [Sequelize.fn('DATE_TRUNC', 'month', Sequelize.col('createdAt')), 'month'],
            [Sequelize.fn('COUNT', Sequelize.col('id')), 'inquiries'],
            [Sequelize.fn('SUM', Sequelize.literal('CASE WHEN status = \'Admitted\' THEN 1 ELSE 0 END')), 'enrolled'],
        ],
        group: [Sequelize.fn('DATE_TRUNC', 'month', Sequelize.col('createdAt'))],
        order: [[Sequelize.fn('DATE_TRUNC', 'month', Sequelize.col('createdAt')), 'ASC']],
        raw: true,
    });

    return data.map(item => ({
        month: new Date(item.month).toLocaleString('default', { month: 'short' }),
        inquiries: parseInt(item.inquiries),
        enrolled: parseInt(item.enrolled),
    }));
};

const getStatusDistribution = async (tenantId) => {
    const data = await Lead.findAll({
        where: { tenantId },
        attributes: [
            'status',
            [Sequelize.fn('COUNT', Sequelize.col('id')), 'value'],
        ],
        group: ['status'],
        raw: true,
    });

    return data.map(item => ({
        name: item.status,
        value: parseInt(item.value),
    }));
};

const getInquiriesByGrade = async (tenantId) => {
    const data = await Lead.findAll({
        where: { tenantId },
        attributes: [
            'grade',
            [Sequelize.fn('COUNT', Sequelize.col('id')), 'count'],
        ],
        group: ['grade'],
        raw: true,
    });

    return data.map(item => ({
        grade: item.grade,
        count: parseInt(item.count),
    }));
};

const getRecentActivities = async (tenantId) => {
    const activities = await Activity.findAll({
        where: { tenantId },
        include: [{
            model: Lead,
            attributes: ['studentFirstName', 'studentLastName'],
            as: 'lead',
        }],
        order: [['createdAt', 'DESC']],
        limit: 10,
    });

    return activities.map(activity => {
        const timeDiff = Date.now() - new Date(activity.createdAt);
        const minutesAgo = Math.floor(timeDiff / 60000);
        return {
            name: `${activity.lead.studentFirstName} ${activity.lead.studentLastName}`,
            description: activity.description,
            time: `${minutesAgo} minutes ago`,
            status: activity.status,
            type: activity.type,
        };
    });
};

module.exports = {
    getEnrollmentTrend,
    getStatusDistribution,
    getInquiriesByGrade,
    getRecentActivities,
};