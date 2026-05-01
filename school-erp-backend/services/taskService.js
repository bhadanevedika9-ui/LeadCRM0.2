const db = require('../models');
const { Op } = require('sequelize');
const { getPagination, formatPagination } = require('../utils/helperFunctions');

class TaskService {
    async createTask(tenantId, data, userId) {
        const task = await db.Task.create({
            ...data,
            tenantId,
            createdBy: userId,
            updatedBy: userId,
        });
        return task;
    }

    async getTasks(tenantId, filters = {}, page = 1, limit = 10) {
        const { offset, limit: pageLimit } = getPagination(page, limit);
        const where = { tenantId, deletedAt: null };
        if (filters.status) where.status = filters.status;
        if (filters.assignedToId) where.assignedToId = filters.assignedToId;
        if (filters.taskType) where.taskType = filters.taskType;

        const { count, rows } = await db.Task.findAndCountAll({
            where,
            offset,
            limit: pageLimit,
            include: [
                { model: db.User, as: 'assignedTo', attributes: ['id', 'firstName', 'lastName', 'email'] },
                { model: db.Lead, as: 'lead', attributes: ['id', 'studentFirstName', 'studentLastName'] },
            ],
            order: [['dueDate', 'ASC']],
        });

        return formatPagination(rows, page, pageLimit, count);
    }

    async getTaskById(tenantId, taskId) {
        const task = await db.Task.findOne({
            where: { id: taskId, tenantId, deletedAt: null },
            include: [
                { model: db.User, as: 'assignedTo' },
                { model: db.Lead, as: 'lead' },
            ],
        });
        if (!task) throw new Error('Task not found');
        return task;
    }

    async updateTask(tenantId, taskId, data, userId) {
        const task = await db.Task.findOne({
            where: { id: taskId, tenantId, deletedAt: null },
        });
        if (!task) throw new Error('Task not found');
        await task.update({ ...data, updatedBy: userId });
        return task;
    }

    async completeTask(tenantId, taskId, notes, userId) {
        const task = await db.Task.findOne({
            where: { id: taskId, tenantId, deletedAt: null },
        });
        if (!task) throw new Error('Task not found');
        await task.update({
            status: 'completed',
            completedDate: new Date(),
            completionNotes: notes,
            updatedBy: userId,
        });
        return task;
    }

    async deleteTask(tenantId, taskId, userId) {
        const task = await db.Task.findOne({
            where: { id: taskId, tenantId, deletedAt: null },
        });
        if (!task) throw new Error('Task not found');
        await task.update({ deletedAt: new Date(), updatedBy: userId });
        return { message: 'Task deleted' };
    }
}

module.exports = new TaskService();
