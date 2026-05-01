const db = require('../models');
const { Op } = require('sequelize');
const { getDateRange } = require('../utils/helperFunctions');

class ReportService {
    async getLeadSourceROI(tenantId, days = 90) {
        const { startDate, endDate } = getDateRange(days);

        const data = await db.Lead.findAll({
            where: {
                tenantId,
                createdAt: { [Op.between]: [startDate, endDate] },
                deletedAt: null,
            },
            attributes: [
                'leadSource',
                [db.sequelize.fn('COUNT', db.sequelize.col('id')), 'totalLeads'],
            ],
            group: ['leadSource'],
            raw: true,
        });

        const result = {};
        for (const item of data) {
            const enrolled = await db.Lead.count({
                where: {
                    tenantId,
                    leadSource: item.leadSource,
                    status: 'enrolled',
                    createdAt: { [Op.between]: [startDate, endDate] },
                    deletedAt: null,
                },
            });
            result[item.leadSource] = {
                totalLeads: parseInt(item.totalLeads),
                enrolledLeads: enrolled,
                conversionRate: (enrolled / parseInt(item.totalLeads) * 100).toFixed(2),
            };
        }

        return result;
    }

    async getConversionFunnel(tenantId) {
        const funnel = {};
        const statuses = [
            'new',
            'contacted',
            'qualified',
            'tour_scheduled',
            'application_started',
            'submitted',
            'under_review',
            'accepted',
            'enrolled',
        ];

        for (const status of statuses) {
            funnel[status] = await db.Lead.count({
                where: { tenantId, status, deletedAt: null },
            });
        }

        return funnel;
    }

    async getCounselorPerformance(tenantId, days = 30) {
        const { startDate, endDate } = getDateRange(days);

        const counselors = await db.User.findAll({
            where: { tenantId, role: 'counselor', deletedAt: null },
            attributes: ['id', 'firstName', 'lastName'],
        });

        const performance = [];
        for (const counselor of counselors) {
            const leadsAssigned = await db.Lead.count({
                where: {
                    assignedCounselorId: counselor.id,
                    createdAt: { [Op.between]: [startDate, endDate] },
                    deletedAt: null,
                },
            });
            const leadsEnrolled = await db.Lead.count({
                where: {
                    assignedCounselorId: counselor.id,
                    status: 'enrolled',
                    createdAt: { [Op.between]: [startDate, endDate] },
                    deletedAt: null,
                },
            });

            performance.push({
                counselorId: counselor.id,
                counselorName: `${counselor.firstName} ${counselor.lastName}`,
                leadsAssigned,
                leadsEnrolled,
                conversionRate: leadsAssigned > 0 ? (leadsEnrolled / leadsAssigned * 100).toFixed(2) : 0,
            });
        }

        return performance;
    }

    async getBranchComparison(tenantId) {
        const branches = await db.Branch.findAll({
            where: { tenantId, deletedAt: null },
            attributes: ['id', 'name'],
        });

        const comparison = [];
        for (const branch of branches) {
            const totalLeads = await db.Lead.count({
                where: { branchId: branch.id, deletedAt: null },
            });
            const enrolledLeads = await db.Lead.count({
                where: { branchId: branch.id, status: 'enrolled', deletedAt: null },
            });

            comparison.push({
                branchId: branch.id,
                branchName: branch.name,
                totalLeads,
                enrolledLeads,
                conversionRate: totalLeads > 0 ? (enrolledLeads / totalLeads * 100).toFixed(2) : 0,
            });
        }

        return comparison;
    }

    async getMonthlyRevenue(tenantId, days = 90) {
        const { startDate, endDate } = getDateRange(days);

        const data = await db.Application.findAll({
            where: {
                tenantId,
                paymentStatus: 'completed',
                paymentDate: { [Op.between]: [startDate, endDate] },
                deletedAt: null,
            },
            attributes: [
                [db.sequelize.fn('DATE', db.sequelize.col('paymentDate')), 'date'],
                [db.sequelize.fn('SUM', db.sequelize.col('paymentAmount')), 'revenue'],
            ],
            group: [db.sequelize.fn('DATE', db.sequelize.col('paymentDate'))],
            raw: true,
        });

        return data.map(d => ({
            date: d.date,
            revenue: parseFloat(d.revenue) || 0,
        }));
    }
}

module.exports = new ReportService();
