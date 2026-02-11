// ============================================================================
// INFRASTRUCTURE LAYER - MongoDB Database
// ============================================================================

// modules/apiTestingAgent/InfrastructureLayer/database/mongoConnection.js
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI =
      process.env.MONGODB_URI || 'mongodb://localhost:27017/api_testing_agent';

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

export { connectDB };

// modules/apiTestingAgent/InfrastructureLayer/database/schemas/testCaseSchema.js

const assertionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: [
      'status_code',
      'response_time',
      'response_body',
      'response_header',
      'json_schema',
      'regex_match',
      'custom',
    ],
    required: true,
  },
  field: String,
  operator: String,
  expected: mongoose.Schema.Types.Mixed,
  description: String,
});

const endpointSchema = new mongoose.Schema({
  method: {
    type: String,
    enum: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
    required: true,
  },
  url: { type: String, required: true },
  headers: { type: Map, of: String },
  queryParams: { type: Map, of: String },
  body: mongoose.Schema.Types.Mixed,
  authentication: mongoose.Schema.Types.Mixed,
});

const testCaseSchema = new mongoose.Schema(
  {
    testCaseId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: String,
    endpoint: endpointSchema,
    testType: {
      type: String,
      enum: [
        'functional',
        'integration',
        'performance',
        'security',
        'load',
        'stress',
        'contract',
        'end_to_end',
      ],
      required: true,
    },
    assertions: [assertionSchema],
    setup: mongoose.Schema.Types.Mixed,
    teardown: mongoose.Schema.Types.Mixed,
    tags: [String],
    status: {
      type: String,
      enum: ['pending', 'running', 'passed', 'failed', 'skipped', 'error'],
      default: 'pending',
    },
    suiteId: String,
  },
  { timestamps: true },
);

const TestCase = mongoose.model('TestCase', testCaseSchema);

export { TestCase };

// modules/apiTestingAgent/InfrastructureLayer/database/schemas/testResultSchema.js

const testResultSchema = new mongoose.Schema(
  {
    resultId: { type: String, required: true, unique: true },
    testCaseId: { type: String, required: true, index: true },
    status: {
      type: String,
      enum: ['passed', 'failed', 'error', 'skipped'],
      required: true,
    },
    request: {
      method: String,
      url: String,
      headers: mongoose.Schema.Types.Mixed,
      body: mongoose.Schema.Types.Mixed,
    },
    response: {
      status: Number,
      statusText: String,
      headers: mongoose.Schema.Types.Mixed,
      data: mongoose.Schema.Types.Mixed,
      duration: Number,
    },
    assertions: [
      {
        type: String,
        expected: mongoose.Schema.Types.Mixed,
        actual: mongoose.Schema.Types.Mixed,
        passed: Boolean,
        message: String,
      },
    ],
    duration: Number,
    error: {
      message: String,
      stack: String,
      code: String,
    },
    environment: String,
    executedBy: String,
  },
  { timestamps: true },
);

testResultSchema.index({ createdAt: -1 });
testResultSchema.index({ testCaseId: 1, createdAt: -1 });

const TestResult = mongoose.model('TestResult', testResultSchema);

export { TestResult };
