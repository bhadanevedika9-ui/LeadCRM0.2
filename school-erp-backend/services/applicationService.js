const db = require('../models');
const { Op } = require('sequelize');
const { generateRefNo, getPagination, formatPagination } = require('../utils/helperFunctions');

class ApplicationService {
    async createApplication(tenantId, data, userId) {
        const application = await db.Application.create({
            ...data,
            tenantId,
            refNo: generateRefNo('APP'),
            createdBy: userId,
            updatedBy: userId,
        });
        return application;
    }

    async getApplications(tenantId, filters = {}, page = 1, limit = 10) {
        const { offset, limit: pageLimit } = getPagination(page, limit);
        const where = { tenantId, deletedAt: null };
        if (filters.status) where.status = filters.status;
        if (filters.paymentStatus) where.paymentStatus = filters.paymentStatus;
        if (filters.leadId) where.leadId = filters.leadId;

        const { count, rows } = await db.Application.findAndCountAll({
            where,
            offset,
            limit: pageLimit,
            include: [
                { model: db.Lead, as: 'lead', attributes: ['id', 'studentFirstName', 'studentLastName', 'studentEmail'] },
                { model: db.Document, as: 'documents' },
            ],
            order: [['createdAt', 'DESC']],
        });

        return formatPagination(rows, page, pageLimit, count);
    }

    async getApplicationById(tenantId, applicationId) {
        const app = await db.Application.findOne({
            where: { id: applicationId, tenantId, deletedAt: null },
            include: [
                { model: db.Lead, as: 'lead' },
                { model: db.Document, as: 'documents' },
            ],
        });
        if (!app) throw new Error('Application not found');
        return app;
    }

    async updateApplication(tenantId, applicationId, data, userId) {
        const app = await db.Application.findOne({
            where: { id: applicationId, tenantId, deletedAt: null },
        });
        if (!app) throw new Error('Application not found');
        await app.update({ ...data, updatedBy: userId });
        return app;
    }

    async deleteApplication(tenantId, applicationId, userId) {
        const app = await db.Application.findOne({
            where: { id: applicationId, tenantId, deletedAt: null },
        });
        if (!app) throw new Error('Application not found');
        await app.update({ deletedAt: new Date(), updatedBy: userId });
        return { message: 'Application deleted' };
    }
}

module.exports = new ApplicationService();
