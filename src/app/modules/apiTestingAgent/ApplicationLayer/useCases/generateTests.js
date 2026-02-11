// ============================================================================
// APPLICATION LAYER - Use Cases
// ===========================================================================

// modules/apiTestingAgent/ApplicationLayer/generateTests.js
import { v4 as uuidv4 } from 'uuid';
import { testRepository } from '../../InfrastructureLayer/database/repositories/testRepository.js';
import { testingLLMBrain } from '../../InfrastructureLayer/testingLLMBrain.js';

const generateTests = async (apiSpec, options = {}) => {
  try {
    // Use LLM to generate test cases
    const generated = await testingLLMBrain.generateTestCases(apiSpec, options);

    // Create test suite
    const suiteId = uuidv4();
    const suite = {
      suiteId,
      name: generated.testSuite.name,
      description: generated.testSuite.description,
      testCaseIds: [],
      environment: options.environment || 'development',
    };

    await testRepository.saveTestSuite(suite);

    // Save test cases to database
    const savedTestCases = [];
    for (const tc of generated.testCases) {
      const testCaseId = uuidv4();
      const testCase = {
        testCaseId,
        name: tc.name,
        description: tc.description,
        endpoint: tc.endpoint,
        testType: tc.testType,
        assertions: tc.assertions,
        tags: tc.tags,
        suiteId,
      };

      const saved = await testRepository.saveTestCase(testCase);
      savedTestCases.push(saved);
      suite.testCaseIds.push(testCaseId);
    }

    // Update suite with test case IDs
    await TestSuite.findOneAndUpdate(
      { suiteId },
      { testCaseIds: suite.testCaseIds },
    );

    return {
      success: true,
      data: {
        suite: {
          suiteId,
          name: suite.name,
          testCount: savedTestCases.length,
        },
        testCases: savedTestCases,
        estimatedCoverage: generated.estimatedCoverage,
        summary: {
          totalTests: savedTestCases.length,
          byType: groupByType(savedTestCases),
          byTag: groupByTag(savedTestCases),
        },
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

const groupByType = testCases => {
  return testCases.reduce((acc, tc) => {
    if (!acc[tc.testType]) acc[tc.testType] = 0;
    acc[tc.testType]++;
    return acc;
  }, {});
};

const groupByTag = testCases => {
  const tagCounts = {};
  testCases.forEach(tc => {
    tc.tags.forEach(tag => {
      if (!tagCounts[tag]) tagCounts[tag] = 0;
      tagCounts[tag]++;
    });
  });
  return tagCounts;
};

export { generateTests };
