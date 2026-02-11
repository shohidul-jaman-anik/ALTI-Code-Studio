// modules/apiTestingAgent/ApplicationLayer/executeTests.js
import { v4 as uuidv4 } from 'uuid';
import { testRepository } from '../../InfrastructureLayer/database/repositories/testRepository.js';
import { apiClient } from '../../InfrastructureLayer/httpClient/apiClient.js';

const executeTests = async (suiteId, options = {}) => {
  try {
    const testCases = await testRepository.getTestCasesBySuite(suiteId);

    if (testCases.length === 0) {
      return {
        success: false,
        error: 'No test cases found in suite',
      };
    }

    const results = [];
    const startTime = Date.now();

    for (const testCase of testCases) {
      // Update status to running
      await testRepository.updateTestCaseStatus(testCase.testCaseId, 'running');

      // Execute the API request
      const executionResult = await apiClient.executeRequest(
        testCase.endpoint,
        options,
      );

      // Run assertions
      const assertionResults = await runAssertions(
        testCase.assertions,
        executionResult,
      );

      // Determine overall test status
      const testPassed = assertionResults.every(a => a.passed);
      const status = executionResult.success
        ? testPassed
          ? 'passed'
          : 'failed'
        : 'error';

      // Save test result
      const result = {
        resultId: uuidv4(),
        testCaseId: testCase.testCaseId,
        status,
        request: executionResult.request,
        response: executionResult.response || null,
        assertions: assertionResults,
        duration: executionResult.duration,
        error: executionResult.error || null,
        environment: options.environment || 'development',
      };

      await testRepository.saveTestResult(result);

      // Update test case status
      await testRepository.updateTestCaseStatus(testCase.testCaseId, status);

      results.push({
        testCaseId: testCase.testCaseId,
        name: testCase.name,
        status,
        duration: executionResult.duration,
      });
    }

    const totalDuration = Date.now() - startTime;

    // Calculate statistics
    const stats = {
      total: results.length,
      passed: results.filter(r => r.status === 'passed').length,
      failed: results.filter(r => r.status === 'failed').length,
      error: results.filter(r => r.status === 'error').length,
      duration: totalDuration,
    };

    stats.passRate = ((stats.passed / stats.total) * 100).toFixed(2);

    return {
      success: true,
      data: {
        suiteId,
        results,
        stats,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

const runAssertions = async (assertions, executionResult) => {
  const results = [];

  for (const assertion of assertions) {
    let passed = false;
    let actual = null;
    let message = '';

    try {
      switch (assertion.type) {
        case 'status_code':
          actual = executionResult.response?.status;
          passed = actual === assertion.expected;
          message = passed
            ? `Status code is ${actual}`
            : `Expected ${assertion.expected}, got ${actual}`;
          break;

        case 'response_time':
          actual = executionResult.duration;
          passed = compareValues(
            actual,
            assertion.operator,
            assertion.expected,
          );
          message = passed
            ? `Response time ${actual}ms is ${assertion.operator} ${assertion.expected}ms`
            : `Response time ${actual}ms is not ${assertion.operator} ${assertion.expected}ms`;
          break;

        case 'response_body':
          actual = getNestedValue(
            executionResult.response?.data,
            assertion.field,
          );
          passed = compareValues(
            actual,
            assertion.operator,
            assertion.expected,
          );
          message = passed
            ? `Field ${assertion.field} matches expectation`
            : `Field ${assertion.field} does not match`;
          break;

        case 'response_header':
          actual = executionResult.response?.headers?.[assertion.field];
          passed = actual === assertion.expected;
          message = passed
            ? `Header ${assertion.field} is ${actual}`
            : `Expected header ${assertion.field} to be ${assertion.expected}, got ${actual}`;
          break;

        case 'json_schema':
          actual = executionResult.response?.data;
          passed = validateJSONSchema(actual, assertion.expected);
          message = passed
            ? 'Response matches JSON schema'
            : 'Response does not match JSON schema';
          break;

        default:
          passed = false;
          message = `Unknown assertion type: ${assertion.type}`;
      }
    } catch (error) {
      passed = false;
      message = `Assertion error: ${error.message}`;
    }

    results.push({
      type: assertion.type,
      expected: assertion.expected,
      actual,
      passed,
      message,
    });
  }

  return results;
};

const compareValues = (actual, operator, expected) => {
  switch (operator) {
    case 'equals':
    case '===':
      return actual === expected;
    case 'notEquals':
    case '!==':
      return actual !== expected;
    case 'lessThan':
    case '<':
      return actual < expected;
    case 'lessThanOrEqual':
    case '<=':
      return actual <= expected;
    case 'greaterThan':
    case '>':
      return actual > expected;
    case 'greaterThanOrEqual':
    case '>=':
      return actual >= expected;
    case 'contains':
      return JSON.stringify(actual).includes(expected);
    case 'isArray':
      return Array.isArray(actual);
    case 'isObject':
      return (
        typeof actual === 'object' && actual !== null && !Array.isArray(actual)
      );
    case 'isString':
      return typeof actual === 'string';
    case 'isNumber':
      return typeof actual === 'number';
    case 'isBoolean':
      return typeof actual === 'boolean';
    case 'exists':
      return actual !== null && actual !== undefined;
    default:
      return false;
  }
};

const getNestedValue = (obj, path) => {
  if (!path) return obj;
  return path.split('.').reduce((current, key) => current?.[key], obj);
};

const validateJSONSchema = (data, schema) => {
  // Simplified JSON schema validation
  if (schema.type && typeof data !== schema.type) return false;
  if (schema.properties) {
    for (const [key, propSchema] of Object.entries(schema.properties)) {
      if (!validateJSONSchema(data[key], propSchema)) return false;
    }
  }
  return true;
};

export { executeTests };
