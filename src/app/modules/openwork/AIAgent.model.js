// ============================================
// 2. DATABASE MODELS
// ============================================

// models/AIAgent.model.js
import mongoose from 'mongoose';

const AIAgentSchema = new mongoose.Schema(
  {
    // Ownership
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workspace',
      required: true,
      index: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },

    // Agent Configuration
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: String,

    // Model Configuration
    provider: {
      type: String,
      enum: ['anthropic', 'openai', 'google'],
      required: true,
    },
    model: {
      type: String,
      required: true,
    },

    // Agent Settings
    systemPrompt: {
      type: String,
      default: 'You are a helpful AI assistant with filesystem access.',
    },
    temperature: {
      type: Number,
      default: 0.7,
      min: 0,
      max: 2,
    },
    maxTokens: {
      type: Number,
      default: 4096,
    },

    // Capabilities & Permissions
    capabilities: {
      filesystemAccess: { type: Boolean, default: false },
      shellCommands: { type: Boolean, default: false },
      webSearch: { type: Boolean, default: true },
      subagentDelegation: { type: Boolean, default: false },
      planning: { type: Boolean, default: true },
    },

    // Security Restrictions
    restrictions: {
      allowedPaths: [String], // Whitelist of allowed directories
      blockedPaths: [String], // Blacklist of forbidden directories
      allowedCommands: [String], // Whitelist of allowed shell commands
      blockedCommands: [String], // Blacklist of forbidden commands
      requireApproval: {
        filesystem: { type: Boolean, default: true },
        shellCommands: { type: Boolean, default: true },
        webRequests: { type: Boolean, default: false },
      },
    },

    // Usage Tracking
    usage: {
      totalTokens: { type: Number, default: 0 },
      totalRequests: { type: Number, default: 0 },
      totalCost: { type: Number, default: 0 },
      lastUsedAt: Date,
    },

    // Status
    isActive: { type: Boolean, default: true },
    isPublic: { type: Boolean, default: false },
  },
  {
    timestamps: true,
  },
);

// Indexes
AIAgentSchema.index({ workspaceId: 1, userId: 1 });
AIAgentSchema.index({ provider: 1, model: 1 });

export const AIAgentModel = mongoose.model('AIAgent', AIAgentSchema);
