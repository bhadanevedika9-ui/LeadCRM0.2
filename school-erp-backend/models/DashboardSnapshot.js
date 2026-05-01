module.exports = (sequelize, DataTypes) => {
    const DashboardSnapshot = sequelize.define('DashboardSnapshot', {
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
        totalInquiries: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        conversionRate: {
            type: DataTypes.DECIMAL(5, 2),
            defaultValue: 0,
        },
        activeLeads: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        enrolledStudents: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        callsMade: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        emailsSent: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        toursScheduled: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        enrollmentTrend: {
            type: DataTypes.JSON,
            defaultValue: [],
        },
        statusDistribution: {
            type: DataTypes.JSON,
            defaultValue: {},
        },
        inquiriesByGrade: {
            type: DataTypes.JSON,
            defaultValue: {},
        },
        snapshotDate: {
            type: DataTypes.DATE,
            defaultValue: DataTypes.NOW,
        },
        createdBy: {
            type: DataTypes.INTEGER,
        },
        updatedBy: {
            type: DataTypes.INTEGER,
        },
    }, {
        tableName: 'dashboard_snapshots',
        timestamps: true,
        indexes: [
            { fields: ['tenantId'] },
            { fields: ['branchId'] },
            { fields: ['snapshotDate'] },
        ],
    });

    return DashboardSnapshot;
};
