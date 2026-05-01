const leadService = require('./leadService');
const { sendSuccess, sendError, catchAsync } = require('../utils/responseHandler');

class LeadController {
    // Create lead
    createLead = catchAsync(async (req, res) => {
        const lead = await leadService.createLead(req.tenantId, req.body, req.user.id);
        sendSuccess(res, 'Lead created successfully', lead, 201);
    });

    // Get all leads
    getLeads = catchAsync(async (req, res) => {
        const { page = 1, limit = 10, status, priority, searchTerm, leadSource, assignedCounselorId } = req.query;
        const filters = { status, priority, leadSource, assignedCounselorId, searchTerm };
        const result = await leadService.getLeads(req.tenantId, filters, page, limit);
        sendSuccess(res, 'Leads fetched', result);
    });

    // Get lead by ID
    getLeadById = catchAsync(async (req, res) => {
        const lead = await leadService.getLeadById(req.tenantId, req.params.id);
        sendSuccess(res, 'Lead fetched', lead);
    });

    // Update lead
    updateLead = catchAsync(async (req, res) => {
        const lead = await leadService.updateLead(req.tenantId, req.params.id, req.body, req.user.id);
        sendSuccess(res, 'Lead updated successfully', lead);
    });

    // Delete lead
    deleteLead = catchAsync(async (req, res) => {
        const result = await leadService.deleteLead(req.tenantId, req.params.id, req.user.id);
        sendSuccess(res, result.message, null);
    });

    // Get leads by status
    getLeadsByStatus = catchAsync(async (req, res) => {
        const { status, page = 1, limit = 10 } = req.query;
        const result = await leadService.getLeadsByStatus(req.tenantId, status, page, limit);
        sendSuccess(res, 'Leads fetched by status', result);
    });

    // Get conversion funnel
    getConversionFunnel = catchAsync(async (req, res) => {
        const { days = 30 } = req.query;
        const funnel = await leadService.getConversionFunnel(req.tenantId, days);
        sendSuccess(res, 'Conversion funnel', funnel);
    });
}

module.exports = new LeadController();
