module.exports = (sequelize, DataTypes) => {
    const CommunicationLog = sequelize.define('CommunicationLog', {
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
        communicationType: {
            type: DataTypes.ENUM('email', 'call', 'sms', 'whatsapp', 'in_person', 'video_call'),
            allowNull: false,
        },
        direction: {
            type: DataTypes.ENUM('incoming', 'outgoing'),
            allowNull: false,
        },
        from: {
            type: DataTypes.STRING(255),
        },
        to: {
            type: DataTypes.STRING(255),
        },
        subject: {
            type: DataTypes.STRING(255),
        },
        message: {
            type: DataTypes.TEXT,
        },
        duration: {
            type: DataTypes.INTEGER, // in seconds for calls
        },
        status: {
            type: DataTypes.ENUM('pending', 'sent', 'delivered', 'failed', 'completed'),
            defaultValue: 'completed',
        },
        outcome: {
            type: DataTypes.STRING(255),
        },
        notes: {
            type: DataTypes.TEXT,
        },
        attachments: {
            type: DataTypes.JSON,
            defaultValue: [],
        },
        communicatedBy: {
            type: DataTypes.INTEGER,
        },
        communicationDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        nextFollowUpDate: {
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
        tableName: 'communication_logs',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['leadId'] },
            { fields: ['communicationType'] },
            { fields: ['communicationDate'] },
        ],
    });

    return CommunicationLog;
};
