module.exports = (sequelize, DataTypes) => {
    const Role = sequelize.define('Role', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        tenantId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        description: {
            type: DataTypes.TEXT,
        },
        permissions: {
            type: DataTypes.JSON,
            defaultValue: [],
        },
        isSystem: {
            type: DataTypes.BOOLEAN,
            defaultValue: false, // System roles cannot be deleted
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
        deletedAt: {
            type: DataTypes.DATE,
            allowNull: true,
        },
    }, {
        tableName: 'roles',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['name'] },
        ],
    });

    return Role;
};
