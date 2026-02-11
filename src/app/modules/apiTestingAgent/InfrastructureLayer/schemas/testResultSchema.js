// modules/apiTestingAgent/InfrastructureLayer/database/schemas/testResultSchema.js
import mongoose from 'mongoose';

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
