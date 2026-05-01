const { Sequelize } = require('sequelize');
const sequelize = require('../config/db');

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

// Import all models
db.Tenant = require('./Tenant')(sequelize, Sequelize.DataTypes);
db.School = require('./School')(sequelize, Sequelize.DataTypes);
db.Branch = require('./Branch')(sequelize, Sequelize.DataTypes);
db.Role = require('./Role')(sequelize, Sequelize.DataTypes);
db.Permission = require('./Permission')(sequelize, Sequelize.DataTypes);
db.User = require('./User')(sequelize, Sequelize.DataTypes);
db.Lead = require('./Lead')(sequelize, Sequelize.DataTypes);
db.LeadTag = require('./LeadTag')(sequelize, Sequelize.DataTypes);
db.Activity = require('./Activity')(sequelize, Sequelize.DataTypes);
db.Application = require('./Application')(sequelize, Sequelize.DataTypes);
db.Document = require('./Document')(sequelize, Sequelize.DataTypes);
db.Task = require('./Task')(sequelize, Sequelize.DataTypes);
db.CommunicationLog = require('./CommunicationLog')(sequelize, Sequelize.DataTypes);
db.DashboardSnapshot = require('./DashboardSnapshot')(sequelize, Sequelize.DataTypes);
db.Settings = require('./Settings')(sequelize, Sequelize.DataTypes);
db.NotificationTemplate = require('./NotificationTemplate')(sequelize, Sequelize.DataTypes);
db.AuditLog = require('./AuditLog')(sequelize, Sequelize.DataTypes);

// ==================== TENANT ASSOCIATIONS ====================
db.Tenant.hasMany(db.School, { foreignKey: 'tenantId', as: 'schools', onDelete: 'CASCADE' });
db.School.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Branch, { foreignKey: 'tenantId', as: 'branches', onDelete: 'CASCADE' });
db.Branch.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.User, { foreignKey: 'tenantId', as: 'users', onDelete: 'CASCADE' });
db.User.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Role, { foreignKey: 'tenantId', as: 'roles', onDelete: 'CASCADE' });
db.Role.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Permission, { foreignKey: 'tenantId', as: 'permissions', onDelete: 'CASCADE' });
db.Permission.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Lead, { foreignKey: 'tenantId', as: 'leads', onDelete: 'CASCADE' });
db.Lead.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Task, { foreignKey: 'tenantId', as: 'tasks', onDelete: 'CASCADE' });
db.Task.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.CommunicationLog, { foreignKey: 'tenantId', as: 'communications', onDelete: 'CASCADE' });
db.CommunicationLog.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Application, { foreignKey: 'tenantId', as: 'applications', onDelete: 'CASCADE' });
db.Application.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Document, { foreignKey: 'tenantId', as: 'documents', onDelete: 'CASCADE' });
db.Document.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Activity, { foreignKey: 'tenantId', as: 'activities', onDelete: 'CASCADE' });
db.Activity.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.DashboardSnapshot, { foreignKey: 'tenantId', as: 'dashboardSnapshots', onDelete: 'CASCADE' });
db.DashboardSnapshot.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.Settings, { foreignKey: 'tenantId', as: 'settings', onDelete: 'CASCADE' });
db.Settings.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.NotificationTemplate, { foreignKey: 'tenantId', as: 'notificationTemplates', onDelete: 'CASCADE' });
db.NotificationTemplate.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

db.Tenant.hasMany(db.AuditLog, { foreignKey: 'tenantId', as: 'auditLogs', onDelete: 'CASCADE' });
db.AuditLog.belongsTo(db.Tenant, { foreignKey: 'tenantId', as: 'tenant' });

// ==================== SCHOOL ASSOCIATIONS ====================
db.School.hasMany(db.Branch, { foreignKey: 'schoolId', as: 'branches', onDelete: 'CASCADE' });
db.Branch.belongsTo(db.School, { foreignKey: 'schoolId', as: 'school' });

db.School.hasMany(db.User, { foreignKey: 'schoolId', as: 'users', onDelete: 'SET NULL' });
db.User.belongsTo(db.School, { foreignKey: 'schoolId', as: 'school' });

// ==================== BRANCH ASSOCIATIONS ====================
db.Branch.hasMany(db.Lead, { foreignKey: 'branchId', as: 'leads', onDelete: 'SET NULL' });
db.Lead.belongsTo(db.Branch, { foreignKey: 'branchId', as: 'branch' });

db.Branch.hasMany(db.Application, { foreignKey: 'branchId', as: 'applications', onDelete: 'SET NULL' });
db.Application.belongsTo(db.Branch, { foreignKey: 'branchId', as: 'branch' });

db.Branch.hasMany(db.Task, { foreignKey: 'branchId', as: 'tasks', onDelete: 'SET NULL' });

db.Branch.hasMany(db.DashboardSnapshot, { foreignKey: 'branchId', as: 'dashboardSnapshots', onDelete: 'CASCADE' });
db.DashboardSnapshot.belongsTo(db.Branch, { foreignKey: 'branchId', as: 'branch' });

// ==================== ROLE ASSOCIATIONS ====================
db.Role.hasMany(db.User, { foreignKey: 'roleId', as: 'users', onDelete: 'SET NULL' });
db.User.belongsTo(db.Role, { foreignKey: 'roleId', as: 'role_data' });

// ==================== USER ASSOCIATIONS ====================
db.User.hasMany(db.Lead, { foreignKey: 'assignedCounselorId', as: 'assignedLeads' });
db.Lead.belongsTo(db.User, { foreignKey: 'assignedCounselorId', as: 'assignedCounselor' });

db.User.hasMany(db.Task, { foreignKey: 'assignedToId', as: 'assignedTasks' });
db.Task.belongsTo(db.User, { foreignKey: 'assignedToId', as: 'assignedTo' });

db.User.hasMany(db.Task, { foreignKey: 'assignedById', as: 'createdTasks' });
db.Task.belongsTo(db.User, { foreignKey: 'assignedById', as: 'assignedBy' });

db.User.hasMany(db.CommunicationLog, { foreignKey: 'communicatedBy', as: 'communications' });
db.CommunicationLog.belongsTo(db.User, { foreignKey: 'communicatedBy', as: 'communicatedByUser' });

db.User.hasMany(db.Activity, { foreignKey: 'performedBy', as: 'performedActivities' });
db.Activity.belongsTo(db.User, { foreignKey: 'performedBy', as: 'performedByUser' });

// ==================== LEAD ASSOCIATIONS ====================
db.Lead.hasMany(db.LeadTag, { foreignKey: 'leadId', as: 'tags', onDelete: 'CASCADE' });
db.LeadTag.belongsTo(db.Lead, { foreignKey: 'leadId', as: 'lead' });

db.Lead.hasMany(db.Activity, { foreignKey: 'leadId', as: 'activities', onDelete: 'CASCADE' });
db.Activity.belongsTo(db.Lead, { foreignKey: 'leadId', as: 'lead' });

db.Lead.hasMany(db.Task, { foreignKey: 'leadId', as: 'tasks', onDelete: 'CASCADE' });
db.Task.belongsTo(db.Lead, { foreignKey: 'leadId', as: 'lead' });

db.Lead.hasMany(db.CommunicationLog, { foreignKey: 'leadId', as: 'communications', onDelete: 'CASCADE' });
db.CommunicationLog.belongsTo(db.Lead, { foreignKey: 'leadId', as: 'lead' });

db.Lead.hasMany(db.Application, { foreignKey: 'leadId', as: 'applications', onDelete: 'CASCADE' });
db.Application.belongsTo(db.Lead, { foreignKey: 'leadId', as: 'lead' });

db.Lead.hasMany(db.Document, { foreignKey: 'leadId', as: 'documents', onDelete: 'CASCADE' });
db.Document.belongsTo(db.Lead, { foreignKey: 'leadId', as: 'lead' });

// ==================== APPLICATION ASSOCIATIONS ====================
db.Application.hasMany(db.Document, { foreignKey: 'applicationId', as: 'documents', onDelete: 'CASCADE' });
db.Document.belongsTo(db.Application, { foreignKey: 'applicationId', as: 'application' });

module.exports = db;
