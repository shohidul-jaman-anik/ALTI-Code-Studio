// ============================================================================
// INFRASTRUCTURE LAYER - Database Repository
// ============================================================================

// modules/securityAuditAgent/InfrastructureLayer/database/repositories/securityRepository.js
import { CodeReview } from '../schemas/codeReviewSchema.js';
import { SecurityAudit } from '../schemas/securityAuditSchema.js';
import { ThreatModel } from '../schemas/threatModelSchema.js';
import { Vulnerability } from '../schemas/vulnerabilitySchema.js';

// Vulnerability operations
const saveVulnerability = async vulnerability => {
  const doc = new Vulnerability(vulnerability);
  return await doc.save();
};

const getVulnerabilitiesByAudit = async auditId => {
  return await Vulnerability.find({ auditId }).sort({
    severity: 1,
    cvssScore: -1,
  });
};

const getVulnerabilitiesByProject = async (projectName, filters = {}) => {
  const query = { projectName, ...filters };
  return await Vulnerability.find(query).sort({ cvssScore: -1 });
};

const updateVulnerabilityStatus = async (
  vulnerabilityId,
  status,
  updateData = {},
) => {
  return await Vulnerability.findOneAndUpdate(
    { vulnerabilityId },
    { status, ...updateData, updatedAt: new Date() },
    { new: true },
  );
};

const getVulnerabilityStats = async projectName => {
  const stats = await Vulnerability.aggregate([
    { $match: { projectName } },
    {
      $group: {
        _id: '$severity',
        count: { $sum: 1 },
        avgCvss: { $avg: '$cvssScore' },
      },
    },
  ]);

  return stats.reduce((acc, stat) => {
    acc[stat._id] = {
      count: stat.count,
      avgCvss: stat.avgCvss ? stat.avgCvss.toFixed(1) : 0,
    };
    return acc;
  }, {});
};

// Security Audit operations
const saveSecurityAudit = async audit => {
  const doc = new SecurityAudit(audit);
  return await doc.save();
};

const getSecurityAuditById = async auditId => {
  return await SecurityAudit.findOne({ auditId });
};

const getAuditsByProject = async (projectName, limit = 10) => {
  return await SecurityAudit.find({ projectName })
    .sort({ createdAt: -1 })
    .limit(limit);
};

const updateSecurityAudit = async (auditId, updateData) => {
  return await SecurityAudit.findOneAndUpdate(
    { auditId },
    { ...updateData, updatedAt: new Date() },
    { new: true },
  );
};

const getAuditTrends = async (projectName, days = 30) => {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);

  return await SecurityAudit.find({
    projectName,
    createdAt: { $gte: startDate },
  }).sort({ createdAt: 1 });
};

// Threat Model operations
const saveThreatModel = async threatModel => {
  const doc = new ThreatModel(threatModel);
  return await doc.save();
};

const getThreatModelById = async threatModelId => {
  return await ThreatModel.findOne({ threatModelId });
};

const getThreatModelsByProject = async projectName => {
  return await ThreatModel.find({ projectName }).sort({ createdAt: -1 });
};

// Code Review operations
const saveCodeReview = async review => {
  const doc = new CodeReview(review);
  return await doc.save();
};

const getCodeReviewById = async reviewId => {
  return await CodeReview.findOne({ reviewId });
};

const getCodeReviewsByProject = async (projectName, limit = 20) => {
  return await CodeReview.find({ projectName })
    .sort({ createdAt: -1 })
    .limit(limit);
};

const securityRepository = {
  saveVulnerability,
  getVulnerabilitiesByAudit,
  getVulnerabilitiesByProject,
  updateVulnerabilityStatus,
  getVulnerabilityStats,
  saveSecurityAudit,
  getSecurityAuditById,
  getAuditsByProject,
  updateSecurityAudit,
  getAuditTrends,
  saveThreatModel,
  getThreatModelById,
  getThreatModelsByProject,
  saveCodeReview,
  getCodeReviewById,
  getCodeReviewsByProject,
};

export { securityRepository };
