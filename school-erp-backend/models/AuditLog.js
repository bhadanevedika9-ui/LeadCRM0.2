module.exports = (sequelize, DataTypes) => {
    const AuditLog = sequelize.define('AuditLog', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        tenantId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        userId: {
            type: DataTypes.INTEGER,
        },
        action: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        entity: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        entityId: {
            type: DataTypes.INTEGER,
        },
        oldValues: {
            type: DataTypes.JSON,
        },
        newValues: {
            type: DataTypes.JSON,
        },
        ipAddress: {
            type: DataTypes.STRING(50),
        },
        userAgent: {
            type: DataTypes.TEXT,
        },
        status: {
            type: DataTypes.ENUM('success', 'failure'),
            defaultValue: 'success',
        },
    }, {
        tableName: 'audit_logs',
        timestamps: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['userId'] },
            { fields: ['entity'] },
            { fields: ['createdAt'] },
        ],
    });

    return AuditLog;
};
