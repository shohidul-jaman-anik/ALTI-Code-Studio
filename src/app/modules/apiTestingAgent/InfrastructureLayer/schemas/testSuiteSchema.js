// modules/apiTestingAgent/InfrastructureLayer/database/schemas/testSuiteSchema.js
import mongoose from 'mongoose';

const testSuiteSchema = new mongoose.Schema(
  {
    suiteId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    description: String,
    apiSpec: mongoose.Schema.Types.Mixed,
    tags: [String],
    environment: String,
    status: {
      type: String,
      enum: ['pending', 'running', 'completed', 'failed'],
      default: 'pending',
    },
    totalTests: { type: Number, default: 0 },
    passedTests: { type: Number, default: 0 },
    failedTests: { type: Number, default: 0 },
    createdBy: String,
  },
  { timestamps: true },
);

testSuiteSchema.index({ createdAt: -1 });
testSuiteSchema.index({ status: 1 });

const TestSuite = mongoose.model('TestSuite', testSuiteSchema);

export { TestSuite };
