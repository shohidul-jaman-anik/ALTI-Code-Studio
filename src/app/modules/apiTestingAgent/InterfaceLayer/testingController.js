// ============================================================================
// INTERFACE LAYER - Controllers
// ============================================================================

// modules/apiTestingAgent/InterfaceLayer/testingController.js
import { analyzeAPIEndpoint } from '../ApplicationLayer/useCases/analyzeAPIEndpoint.js';
import { analyzeTestResults } from '../ApplicationLayer/useCases/analyzeTestResults.js';
import { executeTests } from '../ApplicationLayer/useCases/executeTests.js';
import { generatePerformanceTests } from '../ApplicationLayer/useCases/generatePerformanceTests.js';
import { generateTests } from '../ApplicationLayer/useCases/generateTests.js';
import { testRepository } from '../InfrastructureLayer/database/repositories/testRepository.js';

const handleGenerateTests = async (req, res) => {
  try {
    const { apiSpec, options = {} } = req.body;

    if (!apiSpec) {
      return res.status(400).json({
        success: false,
        error: 'apiSpec is required',
      });
    }

    const result = await generateTests(apiSpec, options);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleExecuteTests = async (req, res) => {
  try {
    const { suiteId, options = {} } = req.body;

    if (!suiteId) {
      return res.status(400).json({
        success: false,
        error: 'suiteId is required',
      });
    }

    const result = await executeTests(suiteId, options);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleAnalyzeResults = async (req, res) => {
  try {
    const { suiteId, dateRange = {} } = req.body;

    if (!suiteId) {
      return res.status(400).json({
        success: false,
        error: 'suiteId is required',
      });
    }

    const result = await analyzeTestResults(suiteId, dateRange);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleAnalyzeEndpoint = async (req, res) => {
  try {
    const { endpoint, expectedBehavior = '' } = req.body;

    if (!endpoint) {
      return res.status(400).json({
        success: false,
        error: 'endpoint is required',
      });
    }

    const result = await analyzeAPIEndpoint(endpoint, expectedBehavior);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleGeneratePerformanceTests = async (req, res) => {
  try {
    const { endpoints, requirements = {} } = req.body;

    if (!endpoints || !Array.isArray(endpoints)) {
      return res.status(400).json({
        success: false,
        error: 'endpoints array is required',
      });
    }

    const result = await generatePerformanceTests(endpoints, requirements);
    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleGetTestSuites = async (req, res) => {
  try {
    const suites = await testRepository.getAllTestSuites();
    res.json({
      success: true,
      data: suites,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const handleGetTestResults = async (req, res) => {
  try {
    const { testCaseId } = req.params;
    const limit = parseInt(req.query.limit) || 50;

    const results = await testRepository.getTestResults(testCaseId, limit);
    res.json({
      success: true,
      data: results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const testingController = {
  handleGenerateTests,
  handleExecuteTests,
  handleAnalyzeResults,
  handleAnalyzeEndpoint,
  handleGeneratePerformanceTests,
  handleGetTestSuites,
  handleGetTestResults,
};

export { testingController };
