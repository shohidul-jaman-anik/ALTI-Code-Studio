// ============================================================================
// INTERFACE LAYER - Controllers
// ============================================================================

// modules/securityAuditAgent/InterfaceLayer/securityController.js
import { analyzeSpecificVuln } from '../ApplicationLayer/useCases/analyzeSpecificVuln.js';
import { auditCodebase } from '../ApplicationLayer/useCases/auditCodebase.js';
import { createThreatModel } from '../ApplicationLayer/useCases/createThreatModel.js';
import { planPentest } from '../ApplicationLayer/useCases/planPentest.js';
import { reviewCode } from '../ApplicationLayer/useCases/reviewCode.js';

const handleAuditCodebase = async (req, res) => {
  try {
    const { projectPath, config = {} } = req.body;

    if (!projectPath) {
      return res.status(400).json({
        success: false,
        error: 'projectPath is required',
      });
    }

    const result = await auditCodebase(projectPath, config);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleAnalyzeVulnerability = async (req, res) => {
  try {
    const { code, vulnerabilityType } = req.body;

    if (!code || !vulnerabilityType) {
      return res.status(400).json({
        success: false,
        error: 'code and vulnerabilityType are required',
      });
    }

    const result = await analyzeSpecificVuln(code, vulnerabilityType);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleCreateThreatModel = async (req, res) => {
  try {
    const { systemArchitecture } = req.body;

    if (!systemArchitecture) {
      return res.status(400).json({
        success: false,
        error: 'systemArchitecture is required',
      });
    }

    const result = await createThreatModel(systemArchitecture);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleReviewCode = async (req, res) => {
  try {
    const { code, language = 'javascript' } = req.body;

    if (!code) {
      return res.status(400).json({
        success: false,
        error: 'code is required',
      });
    }

    const result = await reviewCode(code, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handlePlanPentest = async (req, res) => {
  try {
    const { application, scope = [] } = req.body;

    if (!application) {
      return res.status(400).json({
        success: false,
        error: 'application details are required',
      });
    }

    const result = await planPentest(application, scope);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// ============================================================================
// ADDITIONAL CONTROLLER ENDPOINTS FOR DB QUERIES
// ============================================================================

const handleGetAuditHistory = async (req, res) => {
  try {
    const { projectName } = req.params;
    const limit = parseInt(req.query.limit) || 10;

    const audits = await securityRepository.getAuditsByProject(
      projectName,
      limit,
    );

    res.json({
      success: true,
      data: audits,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleGetVulnerabilities = async (req, res) => {
  try {
    const { projectName } = req.params;
    const { severity, status, type } = req.query;

    const filters = {};
    if (severity) filters.severity = severity;
    if (status) filters.status = status;
    if (type) filters.type = type;

    const vulnerabilities =
      await securityRepository.getVulnerabilitiesByProject(
        projectName,
        filters,
      );
    const stats = await securityRepository.getVulnerabilityStats(projectName);

    res.json({
      success: true,
      data: {
        vulnerabilities,
        stats,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleUpdateVulnerability = async (req, res) => {
  try {
    const { vulnerabilityId } = req.params;
    const { status, assignedTo, notes, dueDate } = req.body;

    const updateData = {};
    if (status) updateData.status = status;
    if (assignedTo) updateData.assignedTo = assignedTo;
    if (notes) updateData.notes = notes;
    if (dueDate) updateData.dueDate = new Date(dueDate);

    if (status === 'fixed') {
      updateData.fixedAt = new Date();
    }

    const updated = await securityRepository.updateVulnerabilityStatus(
      vulnerabilityId,
      status,
      updateData,
    );

    res.json({
      success: true,
      data: updated,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleGetAuditTrends = async (req, res) => {
  try {
    const { projectName } = req.params;
    const days = parseInt(req.query.days) || 30;

    const trends = await securityRepository.getAuditTrends(projectName, days);

    res.json({
      success: true,
      data: trends,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleGetThreatModels = async (req, res) => {
  try {
    const { projectName } = req.params;

    const threatModels =
      await securityRepository.getThreatModelsByProject(projectName);

    res.json({
      success: true,
      data: threatModels,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleGetCodeReviews = async (req, res) => {
  try {
    const { projectName } = req.params;
    const limit = parseInt(req.query.limit) || 20;

    const reviews = await securityRepository.getCodeReviewsByProject(
      projectName,
      limit,
    );

    res.json({
      success: true,
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

// Update controller exports
const securityController = {
  handleAuditCodebase,
  handleAnalyzeVulnerability,
  handleCreateThreatModel,
  handleReviewCode,
  handlePlanPentest,
  handleGetAuditHistory,
  handleGetVulnerabilities,
  handleUpdateVulnerability,
  handleGetAuditTrends,
  handleGetThreatModels,
  handleGetCodeReviews,
};

export { securityController };
