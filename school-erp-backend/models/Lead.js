module.exports = (sequelize, DataTypes) => {
    const Lead = sequelize.define('Lead', {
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
        refNo: {
            type: DataTypes.STRING(50),
            allowNull: false,
        },
        // Student details
        studentFirstName: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        studentLastName: {
            type: DataTypes.STRING(100),
            allowNull: false,
        },
        studentEmail: {
            type: DataTypes.STRING(255),
        },
        studentPhone: {
            type: DataTypes.STRING(20),
        },
        studentDOB: {
            type: DataTypes.DATE,
        },
        studentGender: {
            type: DataTypes.ENUM('male', 'female', 'other'),
        },
        applyingForGrade: {
            type: DataTypes.STRING(20),
        },
        // Father details
        fatherName: {
            type: DataTypes.STRING(255),
        },
        fatherEmail: {
            type: DataTypes.STRING(255),
        },
        fatherPhone: {
            type: DataTypes.STRING(20),
        },
        fatherOccupation: {
            type: DataTypes.STRING(255),
        },
        // Mother details
        motherName: {
            type: DataTypes.STRING(255),
        },
        motherEmail: {
            type: DataTypes.STRING(255),
        },
        motherPhone: {
            type: DataTypes.STRING(20),
        },
        motherOccupation: {
            type: DataTypes.STRING(255),
        },
        // Lead information
        leadSource: {
            type: DataTypes.ENUM('website', 'referral', 'social_media', 'advertisement', 'direct_contact', 'event', 'other'),
            allowNull: false,
        },
        assignedCounselorId: {
            type: DataTypes.INTEGER,
        },
        priority: {
            type: DataTypes.ENUM('low', 'medium', 'high'),
            defaultValue: 'medium',
        },
        status: {
            type: DataTypes.ENUM('new', 'contacted', 'qualified', 'tour_scheduled', 'application_started', 'submitted', 'under_review', 'accepted', 'enrolled', 'lost'),
            defaultValue: 'new',
        },
        tags: {
            type: DataTypes.JSON,
            defaultValue: [],
        },
        notes: {
            type: DataTypes.TEXT,
        },
        nextFollowUpDate: {
            type: DataTypes.DATE,
        },
        score: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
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
        tableName: 'leads',
        timestamps: true,
        paranoid: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['branchId'] },
            { fields: ['assignedCounselorId'] },
            { fields: ['status'] },
            { fields: ['leadSource'] },
            { fields: ['studentEmail'] },
        ],
    });

    return Lead;
};