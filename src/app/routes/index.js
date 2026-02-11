import express from 'express';
import { adminRoutes } from '../modules/admin/admin.route.js';
import { architectAgentRoutes } from '../modules/architectAgent/architect.agent.route.js';
import { authRoutes } from '../modules/auth/auth.route.js';
import { codeEditorRoutes } from '../modules/codeEditor/codeEditor.route.js';
import { cyberdeskRoutes } from '../modules/cyberdesk/cyberdesk.route.js';
import { documentationAgentRoutes } from '../modules/documentationAgent/documentation.Agent.route.js';
import { dyadAiRoutes } from '../modules/dyad/dyad.route.js';
import { geminiAiRoutes } from '../modules/gemini/gemini.route.js';
import { geminiCliRoutes } from '../modules/geminiCli/geminiCli.route.js';
// import { languageConvAgentRoutes } from '../modules/languageConversion/languageConversion.router.js';
import { apiTestingAgentRoutes } from '../modules/apiTestingAgent/apiTesting.Agent.route.js';
import { languageConversionAgentRoutes } from '../modules/languageConversionAgent/language.conversion.agent.route.js';
import { llamaindexRoutes } from '../modules/llamaindex/llamaindex.route.js';
import { openAiRoutes } from '../modules/openAiAgent/openAiAgent.router.js';
import { openSWERoutes } from '../modules/openSWE/openswe.route.js';
import { openworkRoutes } from '../modules/openwork/openwork.routes.js';
import { parsrRoutes } from '../modules/parsr/parsr.route.js';
import { subscriptionRoutes } from '../modules/payment/payment.route.js';
import { refactoringAgentRoutes } from '../modules/refactoringAgent/refactoring.Agent.route.js';
import { reviewQAAgentRoutes } from '../modules/reviewQAAgent/review.qa.agent.route.js';

const router = express.Router();

const moduleRoutes = [
  {
    path: '/admin',
    route: adminRoutes,
  },
  {
    path: '/auth',
    route: authRoutes,
  },
  {
    path: '/parsr',
    route: parsrRoutes,
  },
  {
    path: '/open-swe',
    route: openSWERoutes,
  },
  {
    path: '/subscription',
    route: subscriptionRoutes,
  },
  {
    path: '/cyberdesk',
    route: cyberdeskRoutes,
  },
  {
    path: '/rag-system',
    route: llamaindexRoutes,
  },
  {
    path: '/code-editor',
    route: codeEditorRoutes,
  },
  {
    path: '/dyad/claude',
    route: dyadAiRoutes,
  },
  {
    path: '/gemini-cli',
    route: geminiCliRoutes,
  },
  {
    path: '/openai',
    route: openAiRoutes,
  },
  {
    path: '/gemini',
    route: geminiAiRoutes,
  },
  // {
  //   path: '/language-convention',
  //   route: languageConvAgentRoutes,
  // },
  {
    path: '/language-conversion',
    route: languageConversionAgentRoutes,
  },
  {
    path: '/documentation-agent',
    route: documentationAgentRoutes,
  },
  {
    path: '/refactoring-agent',
    route: refactoringAgentRoutes,
  },
  {
    path: '/architect-agent',
    route: architectAgentRoutes,
  },
  {
    path: '/review-qa-agent',
    route: reviewQAAgentRoutes,
  },
  {
    path: '/openwork',
    route: openworkRoutes,
  },
  {
    path: '/api-testing-agent',
    route: apiTestingAgentRoutes,
  },
  {
    path: '/security-audit-agent',
    route: securityAgentRoutes,
  },
];

moduleRoutes.forEach(route => router.use(route.path, route.route));

export default router;
