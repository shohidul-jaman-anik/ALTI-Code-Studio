// ============================================
// ROUTES
// ============================================

// routes/openwork.routes.js
import express from 'express';
import {
  approveToolCallAction,
  createAgent,
  deleteAgent,
  getAgentById,
  getConversation,
  getMyAgents,
  getMyConversations,
  getPendingToolCalls,
  getToolCallsByConversation,
  rejectToolCallAction,
  sendMessageToAgent,
  startConversation,
  updateAgent,
} from './openwork.controller.js';

const router = express.Router();


// Agent Management
router.post('/agents', createAgent);
router.get('/agents', getMyAgents);
router.get('/agents/:agentId', getAgentById);
router.put('/agents/:agentId', updateAgent);
router.delete('/agents/:agentId', deleteAgent);

// Conversations
router.post('/conversations', startConversation);
router.post('/conversations/:conversationId/messages', sendMessageToAgent);
router.get('/conversations/:conversationId', getConversation);
router.get('/conversations', getMyConversations);

// Tool Calls (Approval System)
router.get('/tool-calls/pending', getPendingToolCalls);
router.post('/tool-calls/:toolCallId/approve', approveToolCallAction);
router.post('/tool-calls/:toolCallId/reject', rejectToolCallAction);
router.get('/tool-calls/:conversationId', getToolCallsByConversation);

export const openworkRoutes = router;
