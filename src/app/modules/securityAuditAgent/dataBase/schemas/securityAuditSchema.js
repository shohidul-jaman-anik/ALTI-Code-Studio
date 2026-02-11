// modules/securityAuditAgent/InfrastructureLayer/database/schemas/securityAuditSchema.js
import mongoose from 'mongoose';

const executiveSummarySchema = new mongoose.Schema(
  {
    overallRiskLevel: {
      type: String,
      enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'],
    },
    securityScore: { type: Number, min: 0, max: 100 },
    criticalFindings: Number,
    highFindings: Number,
    mediumFindings: Number,
    lowFindings: Number,
    totalVulnerabilities: Number,
    keyRisks: [String],
  },
  { _id: false },
);

const attackSurfaceSchema = new mongoose.Schema(
  {
    publicEndpoints: Number,
    authenticationRequired: Number,
    userInputFields: Number,
    fileUploadEndpoints: Number,
    externalIntegrations: Number,
    databaseConnections: Number,
  },
  { _id: false },
);

const securityControlsSchema = new mongoose.Schema(
  {
    present: [String],
    missing: [String],
    partial: [String],
  },
  { _id: false },
);

const complianceStatusSchema = new mongoose.Schema(
  {
    owasp: {
      compliant: Boolean,
      score: Number,
      failedControls: [String],
    },
    pciDss: {
      compliant: Boolean,
      failedRequirements: [String],
    },
    gdpr: {
      compliant: Boolean,
      violations: [String],
    },
    soc2: {
      compliant: Boolean,
      failedControls: [String],
    },
  },
  { _id: false },
);

const recommendationSchema = new mongoose.Schema(
  {
    priority: { type: String, enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'] },
    category: String,
    recommendation: String,
    effort: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH'] },
    timeline: String,
    status: {
      type: String,
      enum: ['pending', 'in_progress', 'completed'],
      default: 'pending',
    },
  },
  { _id: false },
);

const securityAuditSchema = new mongoose.Schema(
  {
    auditId: { type: String, required: true, unique: true, index: true },
    projectName: { type: String, required: true, index: true },
    projectPath: String,

    // Audit scope
    scope: [
      {
        type: String,
        enum: [
          'code_review',
          'infrastructure',
          'api_security',
          'authentication',
          'authorization',
          'data_protection',
          'network_security',
          'cloud_security',
          'container_security',
          'supply_chain',
        ],
      },
    ],

    // Results
    executiveSummary: executiveSummarySchema,
    vulnerabilityIds: [String], // References to Vulnerability documents
    attackSurface: attackSurfaceSchema,
    securityControls: securityControlsSchema,
    complianceStatus: complianceStatusSchema,
    recommendations: [recommendationSchema],

    // Audit metadata
    auditor: String,
    auditType: {
      type: String,
      enum: ['automated', 'manual', 'hybrid'],
      default: 'automated',
    },
    auditDuration: Number, // milliseconds
    filesAnalyzed: Number,
    linesAnalyzed: Number,

    // Status
    status: {
      type: String,
      enum: ['in_progress', 'completed', 'failed'],
      default: 'in_progress',
    },

    // Report generation
    reportGenerated: { type: Boolean, default: false },
    reportUrl: String,

    // Follow-up
    nextAuditDate: Date,
    tags: [String],
  },
  {
    timestamps: true,
  },
);

// Indexes
securityAuditSchema.index({ projectName: 1, createdAt: -1 });
securityAuditSchema.index({ 'executiveSummary.overallRiskLevel': 1 });
securityAuditSchema.index({ status: 1 });

const SecurityAudit = mongoose.model('SecurityAudit', securityAuditSchema);

export { SecurityAudit };
