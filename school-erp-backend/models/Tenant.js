module.exports = (sequelize, DataTypes) => {
    const Tenant = sequelize.define('Tenant', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
        },
        phone: {
            type: DataTypes.STRING(20),
        },
        website: {
            type: DataTypes.STRING(255),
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
        logo: {
            type: DataTypes.STRING(500),
        },
        branding: {
            type: DataTypes.JSON,
            defaultValue: {
                primaryColor: '#007bff',
                secondaryColor: '#6c757d',
                fontFamily: 'Arial, sans-serif',
            },
        },
        subscriptionStatus: {
            type: DataTypes.ENUM('active', 'inactive', 'suspended', 'cancelled'),
            defaultValue: 'active',
        },
        subscriptionTier: {
            type: DataTypes.ENUM('basic', 'professional', 'enterprise'),
            defaultValue: 'basic',
        },
        taxId: {
            type: DataTypes.STRING(50),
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
        tableName: 'tenants',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['email'] },
            { fields: ['subscriptionStatus'] },
        ],
    });

    return Tenant;
};