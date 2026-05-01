module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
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
        },
        branchId: {
            type: DataTypes.INTEGER,
        },
        roleId: {
            type: DataTypes.INTEGER,
        },
        firstName: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        lastName: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING(20),
        },
        profileImage: {
            type: DataTypes.STRING(500),
        },
        role: {
            type: DataTypes.ENUM('super_admin', 'school_admin', 'counselor', 'front_desk', 'marketing', 'finance'),
            allowNull: false,
            defaultValue: 'counselor',
        },
        permissions: {
            type: DataTypes.JSON,
            defaultValue: [],
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
        lastLogin: {
            type: DataTypes.DATE,
        },
        passwordResetToken: {
            type: DataTypes.STRING(500),
        },
        passwordResetExpires: {
            type: DataTypes.DATE,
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
        tableName: 'users',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['email'] },
            { fields: ['role'] },
        ],
    });

    return User;
};