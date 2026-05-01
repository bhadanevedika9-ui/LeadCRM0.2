module.exports = (sequelize, DataTypes) => {
    const Branch = sequelize.define('Branch', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        tenantId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        schoolId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        code: {
            type: DataTypes.STRING(50),
            allowNull: false,
        },
        address: {
            type: DataTypes.TEXT,
        },
        city: {
            type: DataTypes.STRING(100),
        },
        state: {
            type: DataTypes.STRING(100),
        },
        country: {
            type: DataTypes.STRING(100),
        },
        zipCode: {
            type: DataTypes.STRING(20),
        },
        phone: {
            type: DataTypes.STRING(20),
        },
        email: {
            type: DataTypes.STRING(255),
        },
        managerName: {
            type: DataTypes.STRING(255),
        },
        managerEmail: {
            type: DataTypes.STRING(255),
        },
        managerPhone: {
            type: DataTypes.STRING(20),
        },
        capacity: {
            type: DataTypes.INTEGER,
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
        tableName: 'branches',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['schoolId'] },
        ],
    });

    return Branch;
};
