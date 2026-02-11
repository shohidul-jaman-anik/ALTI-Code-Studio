// modules/securityAuditAgent/InfrastructureLayer/database/schemas/codeReviewSchema.js
import mongoose from 'mongoose';

const findingSchema = new mongoose.Schema(
  {
    findingId: String,
    lineNumber: Number,
    severity: { type: String, enum: ['critical', 'high', 'medium', 'low'] },
    category: String,
    issue: String,
    explanation: String,
    secureCodeExample: String,
    cweCode: String,
  },
  { _id: false },
);

const codeReviewSchema = new mongoose.Schema(
  {
    reviewId: { type: String, required: true, unique: true, index: true },
    projectName: { type: String, required: true, index: true },
    filePath: String,
    language: String,

    // Code details
    codeSnippet: String,
    linesOfCode: Number,

    // Findings
    findings: [findingSchema],

    // Summary
    summary: {
      total: Number,
      critical: Number,
      high: Number,
      medium: Number,
      low: Number,
      securityScore: Number,
    },

    // Review metadata
    reviewer: String,
    reviewType: {
      type: String,
      enum: ['automated', 'manual'],
      default: 'automated',
    },
    reviewDuration: Number,

    // Status
    status: {
      type: String,
      enum: ['pending', 'completed'],
      default: 'completed',
    },
  },
  {
    timestamps: true,
  },
);

codeReviewSchema.index({ projectName: 1, createdAt: -1 });
codeReviewSchema.index({ filePath: 1 });

const CodeReview = mongoose.model('CodeReview', codeReviewSchema);

export { CodeReview };
