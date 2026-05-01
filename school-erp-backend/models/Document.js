module.exports = (sequelize, DataTypes) => {
    const Document = sequelize.define('Document', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        tenantId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        applicationId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        leadId: {
            type: DataTypes.INTEGER,
        },
        documentType: {
            type: DataTypes.ENUM('birth_certificate', 'report_card', 'transfer_certificate', 'character_certificate', 'medical_certificate', 'photograph', 'id_proof', 'address_proof', 'other'),
            allowNull: false,
        },
        fileName: {
            type: DataTypes.STRING(255),
            allowNull: false,
        },
        filePath: {
            type: DataTypes.STRING(500),
            allowNull: false,
        },
        fileSize: {
            type: DataTypes.INTEGER,
        },
        mimeType: {
            type: DataTypes.STRING(50),
        },
        uploadedDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        verificationStatus: {
            type: DataTypes.ENUM('pending', 'verified', 'rejected'),
            defaultValue: 'pending',
        },
        verificationDate: {
            type: DataTypes.DATE,
        },
        verificationNotes: {
            type: DataTypes.TEXT,
        },
        verifiedBy: {
            type: DataTypes.INTEGER,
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
        tableName: 'documents',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['applicationId'] },
            { fields: ['leadId'] },
            { fields: ['documentType'] },
        ],
    });

    return Document;
};
