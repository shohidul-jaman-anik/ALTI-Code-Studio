// ============================================================================
// DOMAIN LAYER - Core Types and Constants
// ============================================================================

// modules/apiTestingAgent/DomainLayer/types.js
const TestType = {
  FUNCTIONAL: 'functional',
  INTEGRATION: 'integration',
  PERFORMANCE: 'performance',
  SECURITY: 'security',
  LOAD: 'load',
  STRESS: 'stress',
  CONTRACT: 'contract',
  END_TO_END: 'end_to_end',
};

const HttpMethod = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
  HEAD: 'HEAD',
  OPTIONS: 'OPTIONS',
};

const TestStatus = {
  PENDING: 'pending',
  RUNNING: 'running',
  PASSED: 'passed',
  FAILED: 'failed',
  SKIPPED: 'skipped',
  ERROR: 'error',
};

const AssertionType = {
  STATUS_CODE: 'status_code',
  RESPONSE_TIME: 'response_time',
  RESPONSE_BODY: 'response_body',
  RESPONSE_HEADER: 'response_header',
  JSON_SCHEMA: 'json_schema',
  REGEX_MATCH: 'regex_match',
  CUSTOM: 'custom',
};

export { AssertionType, HttpMethod, TestStatus, TestType };
