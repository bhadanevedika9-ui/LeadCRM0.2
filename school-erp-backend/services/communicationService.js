const db = require('../models');
const { getPagination, formatPagination } = require('../utils/helperFunctions');

class CommunicationService {
    async logCommunication(tenantId, data, userId) {
        const log = await db.CommunicationLog.create({
            ...data,
            tenantId,
            createdBy: userId,
            updatedBy: userId,
        });
        return log;
    }

    async getHistory(tenantId, leadId, page = 1, limit = 10) {
        const { offset, limit: pageLimit } = getPagination(page, limit);
        const where = { tenantId, leadId, deletedAt: null };

        const { count, rows } = await db.CommunicationLog.findAndCountAll({
            where,
            offset,
            limit: pageLimit,
            include: [
                { model: db.Lead, as: 'lead' },
                { model: db.User, as: 'communicatedByUser', attributes: ['id', 'firstName', 'lastName'] },
            ],
            order: [['communicationDate', 'DESC']],
        });

        return formatPagination(rows, page, pageLimit, count);
    }

    async getCommuncationById(tenantId, id) {
        const comm = await db.CommunicationLog.findOne({
            where: { id, tenantId, deletedAt: null },
            include: [
                { model: db.Lead, as: 'lead' },
                { model: db.User, as: 'communicatedByUser' },
            ],
        });
        if (!comm) throw new Error('Communication not found');
        return comm;
    }

    async updateCommunication(tenantId, id, data, userId) {
        const comm = await db.CommunicationLog.findOne({
            where: { id, tenantId, deletedAt: null },
        });
        if (!comm) throw new Error('Communication not found');
        await comm.update({ ...data, updatedBy: userId });
        return comm;
    }

    async getTenantCommunications(tenantId, page = 1, limit = 10) {
        const { offset, limit: pageLimit } = getPagination(page, limit);

        const { count, rows } = await db.CommunicationLog.findAndCountAll({
            where: { tenantId, deletedAt: null },
            offset,
            limit: pageLimit,
            include: [
                { model: db.Lead, as: 'lead', attributes: ['id', 'refNo', 'studentFirstName', 'studentLastName'] },
                { model: db.User, as: 'communicatedByUser', attributes: ['id', 'firstName', 'lastName'] },
            ],
            order: [['communicationDate', 'DESC']],
        });

        return formatPagination(rows, page, pageLimit, count);
    }
}

module.exports = new CommunicationService();
