// modules/apiTestingAgent/ApplicationLayer/useCases/analyzeAPIEndpoint.js
import { apiClient } from '../../InfrastructureLayer/httpClient/apiClient.js';
import { testingLLMBrain } from '../../InfrastructureLayer/testingLLMBrain.js';

const analyzeAPIEndpoint = async (endpoint, expectedBehavior = '') => {
  try {
    // Execute the API call
    const executionResult = await apiClient.executeRequest(endpoint);

    if (!executionResult.success) {
      return {
        success: false,
        error: 'Failed to execute API request',
        details: executionResult.error,
      };
    }

    // Use LLM to analyze the response
    const analysis = await testingLLMBrain.analyzeAPIResponse(
      endpoint,
      executionResult.response,
      expectedBehavior,
    );

    return {
      success: true,
      data: {
        endpoint,
        response: executionResult.response,
        analysis,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

export { analyzeAPIEndpoint };
