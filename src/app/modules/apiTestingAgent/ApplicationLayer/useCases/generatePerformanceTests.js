// modules/apiTestingAgent/ApplicationLayer/useCases/generatePerformanceTests.js
import { testingLLMBrain } from '../../InfrastructureLayer/testingLLMBrain.js';

const generatePerformanceTests = async (endpoints, requirements = {}) => {
  try {
    const performanceTests = await testingLLMBrain.generatePerformanceTests(
      endpoints,
      requirements,
    );

    return {
      success: true,
      data: performanceTests,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

export { generatePerformanceTests };
