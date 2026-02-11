// ============================================================================
// INFRASTRUCTURE LAYER - LLM BRAIN (CLAUDE)
// ============================================================================

// modules/apiTestingAgent/InfrastructureLayer/testingLLMBrain.js
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const LLM_MODEL = 'claude-sonnet-4-20250514';

// Generate test cases from API specification
const generateTestCases = async (apiSpec, options = {}) => {
  try {
    const prompt = `You are a Senior QA Engineer and API Testing Specialist with 10+ years of experience.

API SPECIFICATION:
${JSON.stringify(apiSpec, null, 2)}

OPTIONS:
- Test Coverage: ${options.coverage || 'comprehensive'}
- Include Edge Cases: ${options.includeEdgeCases !== false}
- Include Security Tests: ${options.includeSecurity !== false}
- Include Performance Tests: ${options.includePerformance !== false}

Generate comprehensive test cases covering:

1. HAPPY PATH TESTS
   - Valid requests with expected responses
   - Standard use cases

2. EDGE CASES
   - Boundary values
   - Empty/null values
   - Special characters

3. ERROR SCENARIOS
   - Invalid inputs
   - Missing required fields
   - Invalid data types
   - Authentication failures

4. SECURITY TESTS
   - SQL injection attempts
   - XSS attempts
   - Authentication bypass
   - Authorization checks

5. PERFORMANCE TESTS
   - Response time validation
   - Load capacity

For each test case, include:
- Clear test name and description
- Request details (method, headers, body)
- Expected response (status code, body structure)
- Assertions to validate

You MUST respond with ONLY valid JSON:
{
  "testSuite": {
    "name": "User API Test Suite",
    "description": "Comprehensive tests for User API endpoints"
  },
  "testCases": [
    {
      "name": "GET /users - Success with valid request",
      "description": "Should return list of users when authenticated",
      "testType": "functional",
      "endpoint": {
        "method": "GET",
        "url": "/api/users",
        "headers": { "Authorization": "Bearer {{token}}" },
        "queryParams": { "page": 1, "limit": 10 }
      },
      "assertions": [
        {
          "type": "status_code",
          "expected": 200,
          "description": "Should return 200 OK"
        },
        {
          "type": "response_body",
          "field": "data",
          "operator": "isArray",
          "description": "Response should contain data array"
        },
        {
          "type": "response_time",
          "operator": "lessThan",
          "expected": 1000,
          "description": "Response time should be under 1 second"
        }
      ],
      "tags": ["users", "happy-path", "get"]
    }
  ],
  "estimatedCoverage": "85%",
  "totalTests": 15
}`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 8192,
      temperature: 0.4,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0].text;
    const jsonContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(jsonContent);
  } catch (error) {
    console.error('LLM Test Generation Error:', error);
    throw new Error(`Failed to generate test cases: ${error.message}`);
  }
};

// Analyze API response and suggest tests
const analyzeAPIResponse = async (
  endpoint,
  response,
  expectedBehavior = '',
) => {
  try {
    const prompt = `You are a Senior API Testing Expert analyzing API responses.

ENDPOINT: ${endpoint.method} ${endpoint.url}

ACTUAL RESPONSE:
Status: ${response.status}
Headers: ${JSON.stringify(response.headers, null, 2)}
Body: ${JSON.stringify(response.data, null, 2)}

EXPECTED BEHAVIOR:
${expectedBehavior || 'Analyze and determine appropriate test assertions'}

Analyze the response and suggest:

1. VALIDATION POINTS
   - What should be validated
   - Why it's important

2. ASSERTIONS
   - Specific assertions to add
   - Edge cases to test

3. POTENTIAL ISSUES
   - Any concerns or risks
   - Security considerations

4. IMPROVEMENT SUGGESTIONS
   - Better test coverage
   - Additional test scenarios

You MUST respond with ONLY valid JSON:
{
  "analysis": {
    "statusCodeValid": true,
    "responseStructure": "valid JSON array",
    "dataTypes": "all fields have correct types",
    "securityHeaders": ["missing CORS headers", "missing CSP"],
    "performanceMetrics": {
      "responseTime": "250ms - acceptable",
      "payloadSize": "2.3KB - optimal"
    }
  },
  "suggestedAssertions": [
    {
      "type": "status_code",
      "expected": 200,
      "rationale": "Successful request should return 200"
    },
    {
      "type": "json_schema",
      "expected": {
        "type": "object",
        "properties": {
          "data": { "type": "array" },
          "total": { "type": "number" }
        }
      },
      "rationale": "Validate response structure consistency"
    }
  ],
  "edgeCasesToTest": [
    "Test with invalid authentication token",
    "Test with missing required query parameters",
    "Test pagination boundaries (page 0, negative page)"
  ],
  "securityConcerns": [
    "No rate limiting detected - add load tests",
    "Response includes sensitive data - verify auth"
  ],
  "recommendations": [
    "Add schema validation for all responses",
    "Test error handling for 4xx and 5xx codes",
    "Add performance benchmarks"
  ]
}`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 4096,
      temperature: 0.4,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0].text;
    const jsonContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(jsonContent);
  } catch (error) {
    console.error('LLM Response Analysis Error:', error);
    throw new Error(`Failed to analyze response: ${error.message}`);
  }
};

// Generate performance test scenarios
const generatePerformanceTests = async (endpoints, requirements = {}) => {
  try {
    const prompt = `You are a Performance Testing Expert designing load and stress tests.

ENDPOINTS:
${JSON.stringify(endpoints, null, 2)}

PERFORMANCE REQUIREMENTS:
- Expected Load: ${requirements.expectedLoad || '100 concurrent users'}
- Response Time SLA: ${requirements.responseTimeSLA || '< 500ms'}
- Throughput Target: ${requirements.throughput || '1000 req/sec'}
- Error Rate Threshold: ${requirements.errorRate || '< 1%'}

Design comprehensive performance test scenarios:

1. LOAD TESTS
   - Gradual ramp-up
   - Sustained load
   - Ramp-down

2. STRESS TESTS
   - Beyond capacity
   - Breaking point identification

3. SPIKE TESTS
   - Sudden traffic surges
   - Recovery testing

4. ENDURANCE TESTS
   - Long-duration stability
   - Memory leak detection

You MUST respond with ONLY valid JSON:
{
  "performanceTests": [
    {
      "name": "Load Test - Normal Traffic",
      "type": "load",
      "scenario": {
        "virtualUsers": 100,
        "rampUpTime": "5 minutes",
        "duration": "30 minutes",
        "endpoints": [
          {
            "method": "GET",
            "url": "/api/users",
            "weight": 60
          }
        ]
      },
      "thresholds": {
        "avgResponseTime": 500,
        "p95ResponseTime": 1000,
        "errorRate": 1,
        "throughput": 1000
      }
    }
  ],
  "recommendations": [
    "Monitor database connection pool during peak load",
    "Set up auto-scaling triggers at 70% capacity"
  ]
}`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 6144,
      temperature: 0.3,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0].text;
    const jsonContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(jsonContent);
  } catch (error) {
    console.error('LLM Performance Test Generation Error:', error);
    throw new Error(`Failed to generate performance tests: ${error.message}`);
  }
};

// Analyze test failures and suggest fixes
const analyzeTestFailures = async failedTests => {
  try {
    const prompt = `You are a Senior QA Engineer investigating test failures.

FAILED TESTS:
${JSON.stringify(failedTests, null, 2)}

Analyze the failures and provide:

1. ROOT CAUSE ANALYSIS
   - Why tests failed
   - Common patterns

2. SUGGESTED FIXES
   - Code changes needed
   - Configuration updates

3. PREVENTION STRATEGIES
   - How to avoid similar failures
   - Additional tests needed

4. PRIORITY ASSESSMENT
   - Which failures are critical
   - Which can be deferred

Provide actionable insights for the development team.`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 4096,
      temperature: 0.4,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    return message.content[0].text;
  } catch (error) {
    console.error('LLM Failure Analysis Error:', error);
    return 'Unable to analyze test failures at this time.';
  }
};

const testingLLMBrain = {
  generateTestCases,
  analyzeAPIResponse,
  generatePerformanceTests,
  analyzeTestFailures,
};

export { testingLLMBrain };
