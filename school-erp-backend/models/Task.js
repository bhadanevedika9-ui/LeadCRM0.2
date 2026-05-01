module.exports = (sequelize, DataTypes) => {
    const Task = sequelize.define('Task', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        tenantId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        leadId: {
            type: DataTypes.INTEGER,
        },
        assignedToId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        assignedById: {
            type: DataTypes.INTEGER,
        },
        title: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
        taskType: {
            type: DataTypes.ENUM('follow_up', 'call', 'email', 'meeting', 'tour', 'other'),
            allowNull: false,
        },
        priority: {
            type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
            defaultValue: 'medium',
        },
        status: {
            type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'cancelled'),
            defaultValue: 'pending',
        },
        dueDate: {
            type: DataTypes.DATE,
            allowNull: false,
        },
        reminderDate: {
            type: DataTypes.DATE,
        },
        reminderSent: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        completedDate: {
            type: DataTypes.DATE,
        },
        completionNotes: {
            type: DataTypes.TEXT,
        },
        outcome: {
            type: DataTypes.STRING(255),
        },
        createdBy: {
            type: DataTypes.INTEGER,
        },
        updatedBy: {
            type: DataTypes.INTEGER,
        },
        deletedAt: {
            type: DataTypes.DATE,
            allowNull: true,
        },
    }, {
        tableName: 'tasks',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['leadId'] },
            { fields: ['assignedToId'] },
            { fields: ['status'] },
            { fields: ['dueDate'] },
        ],
    });

    return Task;
};
