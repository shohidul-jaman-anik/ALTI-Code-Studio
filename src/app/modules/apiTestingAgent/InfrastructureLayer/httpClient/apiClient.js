// ============================================================================
// INFRASTRUCTURE LAYER - HTTP Client
// ============================================================================

// modules/apiTestingAgent/InfrastructureLayer/httpClient/apiClient.js
import axios from 'axios';

const executeRequest = async (endpoint, options = {}) => {
  const startTime = Date.now();

  try {
    const config = {
      method: endpoint.method,
      url: endpoint.url,
      headers: endpoint.headers || {},
      params: endpoint.queryParams || {},
      data: endpoint.body,
      timeout: options.timeout || 30000,
      validateStatus: () => true, // Don't throw on any status code
    };

    const response = await axios(config);
    const duration = Date.now() - startTime;

    return {
      success: true,
      request: {
        method: endpoint.method,
        url: endpoint.url,
        headers: endpoint.headers,
        body: endpoint.body,
      },
      response: {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
        data: response.data,
        duration,
      },
      duration,
    };
  } catch (error) {
    const duration = Date.now() - startTime;

    return {
      success: false,
      request: {
        method: endpoint.method,
        url: endpoint.url,
        headers: endpoint.headers,
        body: endpoint.body,
      },
      error: {
        message: error.message,
        code: error.code,
        stack: error.stack,
      },
      duration,
    };
  }
};

const apiClient = {
  executeRequest,
};

export { apiClient };
