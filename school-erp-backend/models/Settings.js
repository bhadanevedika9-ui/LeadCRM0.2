module.exports = (sequelize, DataTypes) => {
    const Settings = sequelize.define('Settings', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        tenantId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        branchId: {
            type: DataTypes.INTEGER,
        },
        settingKey: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        settingValue: {
            type: DataTypes.TEXT,
        },
        category: {
            type: DataTypes.ENUM('branding', 'email', 'sms', 'communication', 'lead_pipeline', 'roles_permissions', 'notifications', 'general'),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        createdBy: {
            type: DataTypes.INTEGER,
        },
        updatedBy: {
            type: DataTypes.INTEGER,
        },
    }, {
        tableName: 'settings',
        timestamps: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['settingKey'] },
            { fields: ['category'] },
        ],
    });

    return Settings;
};
