// modules/securityAuditAgent/InfrastructureLayer/database/schemas/threatModelSchema.js
import mongoose from 'mongoose';

const threatSchema = new mongoose.Schema(
  {
    threatId: String,
    category: {
      type: String,
      enum: [
        'SPOOFING',
        'TAMPERING',
        'REPUDIATION',
        'INFORMATION_DISCLOSURE',
        'DENIAL_OF_SERVICE',
        'ELEVATION_OF_PRIVILEGE',
      ],
    },
    description: String,
    likelihood: { type: Number, min: 1, max: 5 },
    impact: { type: Number, min: 1, max: 5 },
    riskScore: Number, // likelihood × impact
    attackVector: String,
    mitigations: [String],
    residualRisk: { type: Number, min: 1, max: 5 },
  },
  { _id: false },
);

const assetSchema = new mongoose.Schema(
  {
    name: String,
    type: {
      type: String,
      enum: ['DATA', 'SERVICE', 'CREDENTIAL', 'INFRASTRUCTURE'],
    },
    criticality: { type: String, enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'] },
    description: String,
  },
  { _id: false },
);

const threatModelSchema = new mongoose.Schema(
  {
    threatModelId: { type: String, required: true, unique: true, index: true },
    projectName: { type: String, required: true, index: true },
    systemName: { type: String, required: true },

    // Architecture
    architecture: {
      components: [String],
      dataFlows: [String],
      trustBoundaries: [String],
      externalDependencies: [String],
    },

    // Assets
    assets: [assetSchema],

    // Threats
    threats: [threatSchema],

    // Summary
    summary: {
      totalThreats: Number,
      criticalThreats: Number,
      highThreats: Number,
      avgRiskScore: Number,
      overallRiskLevel: {
        type: String,
        enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'],
      },
    },

    // Methodology
    methodology: {
      type: String,
      enum: ['STRIDE', 'PASTA', 'LINDDUN', 'OCTAVE'],
      default: 'STRIDE',
    },

    // Status
    status: {
      type: String,
      enum: ['draft', 'review', 'approved'],
      default: 'draft',
    },
    approvedBy: String,
    approvedAt: Date,

    // Review
    nextReviewDate: Date,
    reviewFrequency: String,
  },
  {
    timestamps: true,
  },
);

threatModelSchema.index({ projectName: 1, createdAt: -1 });
threatModelSchema.index({ 'summary.overallRiskLevel': 1 });

const ThreatModel = mongoose.model('ThreatModel', threatModelSchema);

export { ThreatModel };
