module.exports = (sequelize, DataTypes) => {
    const LeadTag = sequelize.define('LeadTag', {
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
        tagName: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        color: {
            type: DataTypes.STRING(20),
            defaultValue: '#007bff',
        },
        createdBy: {
            type: DataTypes.INTEGER,
        },
    }, {
        tableName: 'lead_tags',
        timestamps: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['leadId'] },
            { fields: ['tagName'] },
        ],
    });

    return LeadTag;
};
