// models/AIConversation.model.js
import mongoose from 'mongoose';

const AIConversationSchema = new mongoose.Schema(
  {
    // Ownership
    agentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AIAgent',
      required: true,
      index: true,
    },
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

    // Conversation Data
    title: String,
    messages: [
      {
        role: {
          type: String,
          enum: ['user', 'assistant', 'system', 'tool'],
          required: true,
        },
        content: {
          type: String,
          required: true,
        },
        toolCalls: [
          {
            id: String,
            type: String,
            function: {
              name: String,
              arguments: String,
            },
          },
        ],
        toolResults: [
          {
            toolCallId: String,
            output: String,
            approved: Boolean,
            approvedBy: {
              type: mongoose.Schema.Types.ObjectId,
              ref: 'User',
            },
            approvedAt: Date,
          },
        ],
        timestamp: {
          type: Date,
          default: Date.now,
        },
        tokens: {
          input: Number,
          output: Number,
          total: Number,
        },
      },
    ],

    // Metadata
    totalTokens: { type: Number, default: 0 },
    totalCost: { type: Number, default: 0 },

    // Status
    isActive: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  },
);

AIConversationSchema.index({ agentId: 1, userId: 1 });
AIConversationSchema.index({ workspaceId: 1, createdAt: -1 });

export const AIConversationModel = mongoose.model(
  'AIConversation',
  AIConversationSchema,
);
