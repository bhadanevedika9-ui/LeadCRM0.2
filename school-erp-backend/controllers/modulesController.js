const appService = require('./applicationService');
const taskService = require('./taskService');
const commService = require('./communicationService');
const settingsService = require('./settingsService');
const reportService = require('./reportService');
const { sendSuccess, catchAsync } = require('../utils/responseHandler');

// Application Controller
const createApplication = catchAsync(async (req, res) => {
    const app = await appService.createApplication(req.tenantId, req.body, req.user.id);
    sendSuccess(res, 'Application created', app, 201);
});

const getApplications = catchAsync(async (req, res) => {
    const result = await appService.getApplications(req.tenantId, req.query, req.query.page, req.query.limit);
    sendSuccess(res, 'Applications fetched', result);
});

const getApplicationById = catchAsync(async (req, res) => {
    const app = await appService.getApplicationById(req.tenantId, req.params.id);
    sendSuccess(res, 'Application fetched', app);
});

const updateApplication = catchAsync(async (req, res) => {
    const app = await appService.updateApplication(req.tenantId, req.params.id, req.body, req.user.id);
    sendSuccess(res, 'Application updated', app);
});

const deleteApplication = catchAsync(async (req, res) => {
    const result = await appService.deleteApplication(req.tenantId, req.params.id, req.user.id);
    sendSuccess(res, result.message);
});

// Task Controller
const createTask = catchAsync(async (req, res) => {
    const task = await taskService.createTask(req.tenantId, req.body, req.user.id);
    sendSuccess(res, 'Task created', task, 201);
});

const getTasks = catchAsync(async (req, res) => {
    const result = await taskService.getTasks(req.tenantId, req.query, req.query.page, req.query.limit);
    sendSuccess(res, 'Tasks fetched', result);
});

const getTaskById = catchAsync(async (req, res) => {
    const task = await taskService.getTaskById(req.tenantId, req.params.id);
    sendSuccess(res, 'Task fetched', task);
});

const updateTask = catchAsync(async (req, res) => {
    const task = await taskService.updateTask(req.tenantId, req.params.id, req.body, req.user.id);
    sendSuccess(res, 'Task updated', task);
});

const completeTask = catchAsync(async (req, res) => {
    const task = await taskService.completeTask(req.tenantId, req.params.id, req.body.notes, req.user.id);
    sendSuccess(res, 'Task completed', task);
});

const deleteTask = catchAsync(async (req, res) => {
    const result = await taskService.deleteTask(req.tenantId, req.params.id, req.user.id);
    sendSuccess(res, result.message);
});

// Communication Controller
const logCommunication = catchAsync(async (req, res) => {
    const log = await commService.logCommunication(req.tenantId, req.body, req.user.id);
    sendSuccess(res, 'Communication logged', log, 201);
});

const getCommunicationHistory = catchAsync(async (req, res) => {
    const result = await commService.getHistory(req.tenantId, req.params.leadId, req.query.page, req.query.limit);
    sendSuccess(res, 'History fetched', result);
});

const getTenantCommunications = catchAsync(async (req, res) => {
    const result = await commService.getTenantCommunications(req.tenantId, req.query.page, req.query.limit);
    sendSuccess(res, 'Communications fetched', result);
});

// Settings Controller
const getSetting = catchAsync(async (req, res) => {
    const setting = await settingsService.getSetting(req.tenantId, req.params.key);
    sendSuccess(res, 'Setting fetched', setting);
});

const getSettings = catchAsync(async (req, res) => {
    const settings = await settingsService.getSettings(req.tenantId, req.query.category);
    sendSuccess(res, 'Settings fetched', settings);
});

const saveSetting = catchAsync(async (req, res) => {
    const { settingKey, settingValue, category } = req.body;
    const setting = await settingsService.saveSetting(req.tenantId, settingKey, settingValue, category, req.user.id);
    sendSuccess(res, 'Setting saved', setting);
});

// Reports Controller
const getLeadSourceROI = catchAsync(async (req, res) => {
    const roi = await reportService.getLeadSourceROI(req.tenantId, req.query.days);
    sendSuccess(res, 'Lead source ROI', roi);
});

const getConversionFunnel = catchAsync(async (req, res) => {
    const funnel = await reportService.getConversionFunnel(req.tenantId);
    sendSuccess(res, 'Conversion funnel', funnel);
});

const getCounselorPerformance = catchAsync(async (req, res) => {
    const performance = await reportService.getCounselorPerformance(req.tenantId, req.query.days);
    sendSuccess(res, 'Counselor performance', performance);
});

const getBranchComparison = catchAsync(async (req, res) => {
    const comparison = await reportService.getBranchComparison(req.tenantId);
    sendSuccess(res, 'Branch comparison', comparison);
});

const getMonthlyRevenue = catchAsync(async (req, res) => {
    const revenue = await reportService.getMonthlyRevenue(req.tenantId, req.query.days);
    sendSuccess(res, 'Monthly revenue', revenue);
});

module.exports = {
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    deleteApplication,
    createTask,
    getTasks,
    getTaskById,
    updateTask,
    completeTask,
    deleteTask,
    logCommunication,
    getCommunicationHistory,
    getTenantCommunications,
    getSetting,
    getSettings,
    saveSetting,
    getLeadSourceROI,
    getConversionFunnel,
    getCounselorPerformance,
    getBranchComparison,
    getMonthlyRevenue,
};
