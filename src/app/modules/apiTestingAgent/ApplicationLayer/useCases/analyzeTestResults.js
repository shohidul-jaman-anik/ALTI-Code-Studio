// modules/apiTestingAgent/ApplicationLayer/useCases/analyzeTestResults.js
import { testRepository } from '../../InfrastructureLayer/database/repositories/testRepository.js';
import { testingLLMBrain } from '../../InfrastructureLayer/testingLLMBrain.js';

const analyzeTestResults = async (suiteId, dateRange = {}) => {
  try {
    const startDate =
      dateRange.startDate || new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const endDate = dateRange.endDate || new Date();

    const stats = await testRepository.getTestResultsStats(
      suiteId,
      startDate,
      endDate,
    );

    // Get failed tests for analysis
    const testCases = await testRepository.getTestCasesBySuite(suiteId);
    const failedTests = [];

    for (const testCase of testCases) {
      const results = await testRepository.getTestResults(
        testCase.testCaseId,
        10,
      );
      const failed = results.filter(
        r => r.status === 'failed' || r.status === 'error',
      );

      if (failed.length > 0) {
        failedTests.push({
          testCaseId: testCase.testCaseId,
          name: testCase.name,
          failures: failed.map(f => ({
            status: f.status,
            error: f.error,
            assertions: f.assertions.filter(a => !a.passed),
            executedAt: f.createdAt,
          })),
        });
      }
    }

    // Use LLM to analyze failures if any exist
    let analysis = null;
    if (failedTests.length > 0) {
      analysis = await testingLLMBrain.analyzeTestFailures(failedTests);
    }

    return {
      success: true,
      data: {
        stats,
        failedTests,
        analysis,
        dateRange: {
          startDate: startDate.toISOString(),
          endDate: endDate.toISOString(),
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

export { analyzeTestResults };
