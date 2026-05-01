module.exports = (sequelize, DataTypes) => {
    const School = sequelize.define('School', {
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
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING(255),
            allowNull: false,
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
        principalName: {
            type: DataTypes.STRING(255),
        },
        principalEmail: {
            type: DataTypes.STRING(255),
        },
        principalPhone: {
            type: DataTypes.STRING(20),
        },
        establishedYear: {
            type: DataTypes.INTEGER,
        },
        affiliationNo: {
            type: DataTypes.STRING(50),
        },
        boardOfEducation: {
            type: DataTypes.STRING(255),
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
        tableName: 'schools',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['email'] },
        ],
    });

    return School;
};
