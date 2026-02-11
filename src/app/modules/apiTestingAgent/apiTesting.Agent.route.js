// ============================================================================
// INTERFACE LAYER - Routes
// ============================================================================

// modules/apiTestingAgent/apiTesting.Agent.route.js
import express from 'express';
import { testingController } from './InterfaceLayer/testingController.js';

const router = express.Router();

router.post('/generate', testingController.handleGenerateTests);
router.post('/execute', testingController.handleExecuteTests);
router.post('/analyze', testingController.handleAnalyzeResults);
router.post('/analyze-endpoint', testingController.handleAnalyzeEndpoint);
router.post('/performance', testingController.handleGeneratePerformanceTests);
router.get('/suites', testingController.handleGetTestSuites);
router.get('/results/:testCaseId', testingController.handleGetTestResults);

export const apiTestingAgentRoutes = router;
