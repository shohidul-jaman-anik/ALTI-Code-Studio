// models/AIToolCall.model.js
import mongoose from 'mongoose';

const AIToolCallSchema = new mongoose.Schema(
  {
    // References
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AIConversation',
      required: true,
      index: true,
    },
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workspace',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // Tool Call Details
    toolName: {
      type: String,
      required: true,
      enum: [
        'read_file',
        'write_file',
        'list_directory',
        'execute_command',
        'search_web',
        'create_agent',
        'delegate_task',
      ],
    },
    arguments: mongoose.Schema.Types.Mixed,

    // Execution
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'executed', 'failed'],
      default: 'pending',
    },
    result: mongoose.Schema.Types.Mixed,
    error: String,

    // Approval Workflow
    requiresApproval: { type: Boolean, default: true },
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    approvedAt: Date,
    rejectedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    rejectedAt: Date,
    rejectionReason: String,

    // Security
    riskLevel: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium',
    },
    securityChecks: {
      pathValidation: Boolean,
      commandValidation: Boolean,
      permissionCheck: Boolean,
    },

    // Execution Details
    executedAt: Date,
    executionTime: Number, // milliseconds
    exitCode: Number,
  },
  {
    timestamps: true,
  },
);

AIToolCallSchema.index({ conversationId: 1, status: 1 });
AIToolCallSchema.index({ workspaceId: 1, userId: 1, createdAt: -1 });

export const AIToolCallModel = mongoose.model('AIToolCall', AIToolCallSchema);
