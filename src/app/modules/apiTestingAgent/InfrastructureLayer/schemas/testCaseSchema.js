// modules/apiTestingAgent/InfrastructureLayer/database/schemas/testCaseSchema.js
import mongoose from 'mongoose';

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
