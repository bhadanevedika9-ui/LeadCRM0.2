module.exports = (sequelize, DataTypes) => {
    const Application = sequelize.define('Application', {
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
        branchId: {
            type: DataTypes.INTEGER,
        },
        refNo: {
            type: DataTypes.STRING(50),
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('draft', 'submitted', 'under_review', 'accepted', 'rejected', 'waitlisted'),
            defaultValue: 'draft',
        },
        formData: {
            type: DataTypes.JSON,
            defaultValue: {},
        },
        documents: {
            type: DataTypes.JSON,
            defaultValue: [],
        },
        paymentStatus: {
            type: DataTypes.ENUM('pending', 'completed', 'failed'),
            defaultValue: 'pending',
        },
        paymentAmount: {
            type: DataTypes.DECIMAL(10, 2),
        },
        paymentDate: {
            type: DataTypes.DATE,
        },
        paymentMethod: {
            type: DataTypes.STRING(50),
        },
        transactionId: {
            type: DataTypes.STRING(100),
        },
        interviewDate: {
            type: DataTypes.DATE,
        },
        interviewTime: {
            type: DataTypes.STRING(10),
        },
        interviewStatus: {
            type: DataTypes.ENUM('scheduled', 'completed', 'no_show', 'rescheduled'),
        },
        interviewNotes: {
            type: DataTypes.TEXT,
        },
        interviewScore: {
            type: DataTypes.DECIMAL(5, 2),
        },
        admissionDecision: {
            type: DataTypes.ENUM('pending', 'accepted', 'rejected', 'waitlisted'),
            defaultValue: 'pending',
        },
        admissionDecisionDate: {
            type: DataTypes.DATE,
        },
        admissionNotes: {
            type: DataTypes.TEXT,
        },
        submittedDate: {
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
        tableName: 'applications',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['leadId'] },
            { fields: ['status'] },
            { fields: ['paymentStatus'] },
        ],
    });

    return Application;
};
