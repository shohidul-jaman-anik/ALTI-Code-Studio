// ============================================================================
// DOMAIN LAYER - Core Types and Constants
// ============================================================================

// modules/securityAuditAgent/DomainLayer/types.js
const VulnerabilityType = {
  // OWASP Top 10 2021
  BROKEN_ACCESS_CONTROL: 'broken_access_control',
  CRYPTOGRAPHIC_FAILURES: 'cryptographic_failures',
  INJECTION: 'injection',
  INSECURE_DESIGN: 'insecure_design',
  SECURITY_MISCONFIGURATION: 'security_misconfiguration',
  VULNERABLE_COMPONENTS: 'vulnerable_components',
  AUTH_FAILURES: 'authentication_failures',
  DATA_INTEGRITY_FAILURES: 'data_integrity_failures',
  LOGGING_MONITORING_FAILURES: 'logging_monitoring_failures',
  SSRF: 'server_side_request_forgery',

  // Additional Critical Categories
  PRIVILEGE_ESCALATION: 'privilege_escalation',
  INFORMATION_DISCLOSURE: 'information_disclosure',
  DOS: 'denial_of_service',
  BUSINESS_LOGIC_FLAW: 'business_logic_flaw',
  RACE_CONDITION: 'race_condition',
  INSECURE_DESERIALIZATION: 'insecure_deserialization',
};

const Severity = {
  CRITICAL: 'critical', // Immediate action required, exploitable remotely
  HIGH: 'high', // Significant risk, should fix ASAP
  MEDIUM: 'medium', // Moderate risk, plan to fix
  LOW: 'low', // Minor issue, good practice
  INFO: 'info', // Informational, no immediate risk
};

const CVSS_Severity = {
  CRITICAL: { min: 9.0, max: 10.0, color: 'red' },
  HIGH: { min: 7.0, max: 8.9, color: 'orange' },
  MEDIUM: { min: 4.0, max: 6.9, color: 'yellow' },
  LOW: { min: 0.1, max: 3.9, color: 'blue' },
  NONE: { min: 0.0, max: 0.0, color: 'green' },
};

const AuditScope = {
  CODE_REVIEW: 'code_review',
  INFRASTRUCTURE: 'infrastructure',
  API_SECURITY: 'api_security',
  AUTHENTICATION: 'authentication',
  AUTHORIZATION: 'authorization',
  DATA_PROTECTION: 'data_protection',
  NETWORK_SECURITY: 'network_security',
  CLOUD_SECURITY: 'cloud_security',
  CONTAINER_SECURITY: 'container_security',
  SUPPLY_CHAIN: 'supply_chain',
};

const AttackVector = {
  NETWORK: 'network',
  ADJACENT: 'adjacent_network',
  LOCAL: 'local',
  PHYSICAL: 'physical',
};

export { AttackVector, AuditScope, CVSS_Severity, Severity, VulnerabilityType };
