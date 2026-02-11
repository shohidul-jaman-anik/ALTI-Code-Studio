// modules/securityAuditAgent/DomainLayer/factories/securityFactory.js
import { v4 as uuidv4 } from 'uuid';

const createVulnerability = ({
  type,
  severity,
  title,
  description,
  location,
  impact,
  exploitability,
  remediation,
  cveReferences = [],
  cweCodes = [],
  cvssScore = 0,
  attackScenario = null,
}) => ({
  id: uuidv4(),
  type,
  severity,
  title,
  description,
  location,
  impact,
  exploitability,
  remediation,
  cveReferences,
  cweCodes,
  cvssScore,
  attackScenario,
  detectedAt: new Date().toISOString(),
  status: 'open',
});

const createSecurityAudit = ({
  projectName,
  scope,
  vulnerabilities = [],
  securityScore = 0,
  riskLevel = 'unknown',
  recommendations = [],
  complianceChecks = {},
}) => ({
  id: uuidv4(),
  projectName,
  scope,
  vulnerabilities,
  securityScore,
  riskLevel,
  recommendations,
  complianceChecks,
  auditedAt: new Date().toISOString(),
});

const createThreatModel = ({
  asset,
  threats = [],
  mitigations = [],
  residualRisk = 'medium',
}) => ({
  id: uuidv4(),
  asset,
  threats,
  mitigations,
  residualRisk,
  createdAt: new Date().toISOString(),
});

const securityFactory = {
  createVulnerability,
  createSecurityAudit,
  createThreatModel,
};

export { securityFactory };
