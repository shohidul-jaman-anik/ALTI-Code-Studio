// modules/securityAuditAgent/security.Agent.route.js
import express from 'express';
import { securityController } from './InterfaceLayer/securityController.js';

const router = express.Router();

// Security audit operations
router.post('/audit', securityController.handleAuditCodebase);
router.post(
  '/analyze-vulnerability',
  securityController.handleAnalyzeVulnerability,
);
router.post('/threat-model', securityController.handleCreateThreatModel);
router.post('/code-review', securityController.handleReviewCode);
router.post('/pentest-plan', securityController.handlePlanPentest);

// Database query operations
router.get('/audits/:projectName', securityController.handleGetAuditHistory);
router.get(
  '/vulnerabilities/:projectName',
  securityController.handleGetVulnerabilities,
);
router.put(
  '/vulnerabilities/:vulnerabilityId',
  securityController.handleUpdateVulnerability,
);
router.get('/trends/:projectName', securityController.handleGetAuditTrends);
router.get(
  '/threat-models/:projectName',
  securityController.handleGetThreatModels,
);
router.get(
  '/code-reviews/:projectName',
  securityController.handleGetCodeReviews,
);

export const securityAgentRoutes = router;
