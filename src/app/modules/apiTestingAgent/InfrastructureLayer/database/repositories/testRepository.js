// modules/apiTestingAgent/InfrastructureLayer/database/repositories/testRepository.js
import { TestCase } from '../../schemas/testCaseSchema.js';
import { TestResult } from '../../schemas/testResultSchema.js';
import { TestSuite } from '../../schemas/testSuiteSchema.js';

const saveTestCase = async testCase => {
  const doc = new TestCase(testCase);
  return await doc.save();
};

const getTestCaseById = async testCaseId => {
  return await TestCase.findOne({ testCaseId });
};

const getTestCasesBySuite = async suiteId => {
  return await TestCase.find({ suiteId });
};

const updateTestCaseStatus = async (testCaseId, status) => {
  return await TestCase.findOneAndUpdate(
    { testCaseId },
    { status },
    { new: true },
  );
};

const saveTestResult = async result => {
  const doc = new TestResult(result);
  return await doc.save();
};

const getTestResults = async (testCaseId, limit = 50) => {
  return await TestResult.find({ testCaseId })
    .sort({ createdAt: -1 })
    .limit(limit);
};

const getTestResultsStats = async (suiteId, startDate, endDate) => {
  const testCases = await TestCase.find({ suiteId });
  const testCaseIds = testCases.map(tc => tc.testCaseId);

  const results = await TestResult.find({
    testCaseId: { $in: testCaseIds },
    createdAt: { $gte: startDate, $lte: endDate },
  });

  const stats = {
    total: results.length,
    passed: results.filter(r => r.status === 'passed').length,
    failed: results.filter(r => r.status === 'failed').length,
    error: results.filter(r => r.status === 'error').length,
    avgDuration:
      results.reduce((sum, r) => sum + r.duration, 0) / results.length,
  };

  stats.passRate = ((stats.passed / stats.total) * 100).toFixed(2);

  return stats;
};

const saveTestSuite = async suite => {
  const doc = new TestSuite(suite);
  return await doc.save();
};

const getTestSuiteById = async suiteId => {
  return await TestSuite.findOne({ suiteId });
};

const getAllTestSuites = async () => {
  return await TestSuite.find();
};

const testRepository = {
  saveTestCase,
  getTestCaseById,
  getTestCasesBySuite,
  updateTestCaseStatus,
  saveTestResult,
  getTestResults,
  getTestResultsStats,
  saveTestSuite,
  getTestSuiteById,
  getAllTestSuites,
};

export { testRepository };
