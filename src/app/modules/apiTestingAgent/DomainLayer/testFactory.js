// ============================================================================
// DOMAIN LAYER - Entity Factories
// ============================================================================

// modules/apiTestingAgent/DomainLayer/factories/testFactory.js
import { v4 as uuidv4 } from 'uuid';

const createAPIEndpoint = ({
  name,
  url,
  method,
  headers = {},
  queryParams = {},
  body = null,
  authentication = null,
}) => ({
  id: uuidv4(),
  name,
  url,
  method,
  headers,
  queryParams,
  body,
  authentication,
  createdAt: new Date().toISOString(),
});

const createTestCase = ({
  name,
  description,
  endpoint,
  testType,
  assertions = [],
  setup = null,
  teardown = null,
  tags = [],
}) => ({
  id: uuidv4(),
  name,
  description,
  endpoint,
  testType,
  assertions,
  setup,
  teardown,
  tags,
  status: 'pending',
  createdAt: new Date().toISOString(),
});

const createAssertion = ({ type, field, operator, expected, description }) => ({
  id: uuidv4(),
  type,
  field,
  operator,
  expected,
  description,
});

const createTestResult = ({
  testCaseId,
  status,
  request,
  response,
  assertions = [],
  duration,
  error = null,
}) => ({
  id: uuidv4(),
  testCaseId,
  status,
  request,
  response,
  assertions,
  duration,
  error,
  executedAt: new Date().toISOString(),
});

const createTestSuite = ({
  name,
  description,
  testCases = [],
  environment = 'development',
}) => ({
  id: uuidv4(),
  name,
  description,
  testCases,
  environment,
  createdAt: new Date().toISOString(),
});

const testFactory = {
  createAPIEndpoint,
  createTestCase,
  createAssertion,
  createTestResult,
  createTestSuite,
};

export { testFactory };
