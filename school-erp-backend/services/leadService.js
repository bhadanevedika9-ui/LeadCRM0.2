const db = require('../models');
const { Op } = require('sequelize');
const { generateRefNo, getPagination, formatPagination, getDateRange } = require('../utils/helperFunctions');

class LeadService {
    // Create lead
    async createLead(tenantId, data, userId) {
        try {
            const lead = await db.Lead.create({
                ...data,
                tenantId,
                refNo: generateRefNo('LEAD'),
                createdBy: userId,
                updatedBy: userId,
            });

            return lead;
        } catch (error) {
            throw new Error(`Failed to create lead: ${error.message}`);
        }
    }

    // Get all leads with filters and pagination
    async getLeads(tenantId, filters = {}, page = 1, limit = 10) {
        try {
            const { offset, limit: pageLimit } = getPagination(page, limit);
            const where = { tenantId, deletedAt: null };

            // Apply filters
            if (filters.status) where.status = filters.status;
            if (filters.priority) where.priority = filters.priority;
            if (filters.leadSource) where.leadSource = filters.leadSource;
            if (filters.assignedCounselorId) where.assignedCounselorId = filters.assignedCounselorId;
            if (filters.searchTerm) {
                where[Op.or] = [
                    { studentFirstName: { [Op.iLike]: `%${filters.searchTerm}%` } },
                    { studentLastName: { [Op.iLike]: `%${filters.searchTerm}%` } },
                    { studentEmail: { [Op.iLike]: `%${filters.searchTerm}%` } },
                    { refNo: { [Op.iLike]: `%${filters.searchTerm}%` } },
                ];
            }

            const { count, rows } = await db.Lead.findAndCountAll({
                where,
                offset,
                limit: pageLimit,
                include: [
                    { model: db.User, as: 'assignedCounselor', attributes: ['id', 'firstName', 'lastName', 'email'] },
                    { model: db.Branch, as: 'branch', attributes: ['id', 'name'] },
                    { model: db.LeadTag, as: 'tags' },
                ],
                order: [['createdAt', 'DESC']],
            });

            return formatPagination(rows, page, pageLimit, count);
        } catch (error) {
            throw new Error(`Failed to get leads: ${error.message}`);
        }
    }

    // Get lead by ID
    async getLeadById(tenantId, leadId) {
        try {
            const lead = await db.Lead.findOne({
                where: { id: leadId, tenantId, deletedAt: null },
                include: [
                    { model: db.User, as: 'assignedCounselor' },
                    { model: db.Branch, as: 'branch' },
                    { model: db.LeadTag, as: 'tags' },
                    { model: db.Activity, as: 'activities' },
                    { model: db.Task, as: 'tasks' },
                    { model: db.CommunicationLog, as: 'communications' },
                    { model: db.Application, as: 'applications' },
                ],
            });

            if (!lead) {
                throw new Error('Lead not found');
            }

            return lead;
        } catch (error) {
            throw new Error(error.message);
        }
    }

    // Update lead
    async updateLead(tenantId, leadId, data, userId) {
        try {
            const lead = await db.Lead.findOne({
                where: { id: leadId, tenantId, deletedAt: null },
            });

            if (!lead) {
                throw new Error('Lead not found');
            }

            await lead.update({ ...data, updatedBy: userId });
            return lead;
        } catch (error) {
            throw new Error(error.message);
        }
    }

    // Delete lead (soft delete)
    async deleteLead(tenantId, leadId, userId) {
        try {
            const lead = await db.Lead.findOne({
                where: { id: leadId, tenantId, deletedAt: null },
            });

            if (!lead) {
                throw new Error('Lead not found');
            }

            await lead.update({ deletedAt: new Date(), updatedBy: userId });
            return { message: 'Lead deleted successfully' };
        } catch (error) {
            throw new Error(error.message);
        }
    }

    // Get leads by status
    async getLeadsByStatus(tenantId, status, page = 1, limit = 10) {
        try {
            const { offset, limit: pageLimit } = getPagination(page, limit);

            const { count, rows } = await db.Lead.findAndCountAll({
                where: { tenantId, status, deletedAt: null },
                offset,
                limit: pageLimit,
                order: [['createdAt', 'DESC']],
            });

            return formatPagination(rows, page, pageLimit, count);
        } catch (error) {
            throw new Error(error.message);
        }
    }

    // Get lead conversion funnel
    async getConversionFunnel(tenantId, days = 30) {
        try {
            const { startDate, endDate } = getDateRange(days);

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

            const funnel = {};

            for (const status of statuses) {
                const count = await db.Lead.count({
                    where: {
                        tenantId,
                        status,
                        createdAt: { [Op.between]: [startDate, endDate] },
                        deletedAt: null,
                    },
                });
                funnel[status] = count;
            }

            return funnel;
        } catch (error) {
            throw new Error(error.message);
        }
    }
}

module.exports = new LeadService();
