// ============================================
// CONTROLLER
// ============================================

// controllers/openwork.controller.js
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiError.js';
import catchAsync from '../../../shared/catchAsync.js';
import sendResponse from '../../../shared/sendResponse.js';
import { AIAgentModel } from './AIAgent.model.js';
import { AIConversationModel } from './AIConversation.model.js';
import { AIToolCallModel } from './AIToolCall.model.js';
import { openworkService } from './openwork.service.js';

export const createAgent = catchAsync(async (req, res) => {
  const { name, description, provider, model, capabilities, restrictions } =
    req.body;

  const agent = await AIAgentModel.create({
    workspaceId: req.body.workspaceId || req.user?.workspaceId,
    userId: req.body.userId || req.user?.id,
    name,
    description,
    provider,
    model,
    capabilities,
    restrictions,
  });

  sendResponse(res, {
    statusCode: 201,
    success: true,
    message: 'AI Agent created successfully',
    data: agent,
  });
});

export const startConversation = catchAsync(async (req, res) => {
  const { agentId, message, workspaceId, userId } = req.body;

  const conversation = await openworkService.createConversation({
    agentId,
    userId: userId || req.user?.id,
    workspaceId: workspaceId || req.user?.workspaceId,
    initialMessage: message,
  });

  const response = await openworkService.sendMessage({
    conversationId: conversation._id,
    userId: userId || req.user?.id,
    message,
  });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Conversation started',
    data: response,
  });
});

export const sendMessageToAgent = catchAsync(async (req, res) => {
  const { conversationId, message, userId } = req.body;

  const response = await openworkService.sendMessage({
    conversationId,
    userId: userId || req.user?.id,
    message,
  });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Message sent',
    data: response,
  });
});

export const approveToolCallAction = catchAsync(async (req, res) => {
  const { toolCallId } = req.params;

  const toolCall = await openworkService.approveToolCall({
    toolCallId,
    userId: req.userId,
  });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Tool call approved and executed',
    data: toolCall,
  });
});

export const rejectToolCallAction = catchAsync(async (req, res) => {
  const { toolCallId } = req.params;
  const { reason } = req.body;

  const toolCall = await openworkService.rejectToolCall({
    toolCallId,
    userId: req.userId,
    reason,
  });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Tool call rejected',
    data: toolCall,
  });
});

export const getPendingToolCalls = catchAsync(async (req, res) => {
  const { workspaceId } = req.body;
  const finalWorkspaceId = workspaceId || req.user?.workspaceId;

  const toolCalls = await AIToolCallModel.find({
    workspaceId: finalWorkspaceId,
    status: 'pending',
  })
    .sort({ createdAt: -1 })
    .limit(50);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Pending tool calls fetched',
    data: toolCalls,
  });
});

// ============================================
// ADDITIONAL CONTROLLER METHODS
// ============================================

export const getMyAgents = catchAsync(async (req, res) => {
  const { workspaceId } = req.body;
  const finalWorkspaceId = workspaceId || req.user?.workspaceId;

  const agents = await AIAgentModel.find({
    workspaceId: finalWorkspaceId,
    isActive: true,
  }).sort({ createdAt: -1 });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Agents fetched successfully',
    data: agents,
  });
});

export const getAgentById = catchAsync(async (req, res) => {
  const { agentId } = req.params;
  const { workspaceId } = req.body;
  const finalWorkspaceId = workspaceId || req.user?.workspaceId;

  const agent = await AIAgentModel.findOne({
    _id: agentId,
    workspaceId: finalWorkspaceId,
  });

  if (!agent) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Agent not found');
  }

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Agent fetched successfully',
    data: agent,
  });
});

export const updateAgent = catchAsync(async (req, res) => {
  const { agentId } = req.params;
  const { workspaceId, ...updates } = req.body;
  const finalWorkspaceId = workspaceId || req.user?.workspaceId;

  const agent = await AIAgentModel.findOneAndUpdate(
    { _id: agentId, workspaceId: finalWorkspaceId },
    updates,
    { new: true, runValidators: true },
  );

  if (!agent) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Agent not found');
  }

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Agent updated successfully',
    data: agent,
  });
});

export const deleteAgent = catchAsync(async (req, res) => {
  const { agentId } = req.params;
  const { workspaceId } = req.body;
  const finalWorkspaceId = workspaceId || req.user?.workspaceId;

  const agent = await AIAgentModel.findOneAndUpdate(
    { _id: agentId, workspaceId: finalWorkspaceId },
    { isActive: false },
    { new: true },
  );

  if (!agent) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Agent not found');
  }

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Agent deleted successfully',
  });
});

export const getConversation = catchAsync(async (req, res) => {
  const { conversationId } = req.params;
  const { workspaceId } = req.body;
  const finalWorkspaceId = workspaceId || req.user?.workspaceId;

  const conversation = await AIConversationModel.findOne({
    _id: conversationId,
    workspaceId: finalWorkspaceId,
  }).populate('agentId', 'name model provider');

  if (!conversation) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Conversation not found');
  }

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Conversation fetched successfully',
    data: conversation,
  });
});

export const getMyConversations = catchAsync(async (req, res) => {
  const { workspaceId, userId } = req.body;
  const finalWorkspaceId = workspaceId || req.user?.workspaceId;
  const finalUserId = userId || req.user?.id;

  const conversations = await AIConversationModel.find({
    workspaceId: finalWorkspaceId,
    userId: finalUserId,
    isActive: true,
  })
    .populate('agentId', 'name model provider')
    .sort({ updatedAt: -1 })
    .limit(50);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Conversations fetched successfully',
    data: conversations,
  });
});

export const getToolCallsByConversation = catchAsync(async (req, res) => {
  const { conversationId } = req.params;
  const { workspaceId } = req.body;
  const finalWorkspaceId = workspaceId || req.user?.workspaceId;

  const toolCalls = await AIToolCallModel.find({
    conversationId,
    workspaceId: finalWorkspaceId,
  }).sort({ createdAt: 1 });

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: 'Tool calls fetched successfully',
    data: toolCalls,
  });
});
