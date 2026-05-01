module.exports = (sequelize, DataTypes) => {
    const Activity = sequelize.define('Activity', {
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
            allowNull: false,
        },
        activityType: {
            type: DataTypes.ENUM('call', 'email', 'meeting', 'campus_tour', 'interview', 'application_update', 'status_change', 'note', 'document_upload', 'task_creation'),
            allowNull: false,
        },
        title: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
        details: {
            type: DataTypes.JSON,
            defaultValue: {},
        },
        status: {
            type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'cancelled'),
            defaultValue: 'completed',
        },
        performedBy: {
            type: DataTypes.INTEGER,
        },
        activityDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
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
        tableName: 'activities',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['leadId'] },
            { fields: ['activityType'] },
            { fields: ['activityDate'] },
        ],
    });

    return Activity;
};