// modules/securityAuditAgent/ApplicationLayer/useCases/analyzeSpecificVuln.js
import { securityLLMBrain } from '../../InfrastructureLayer/llm/securityLLMBrain.js';

const analyzeSpecificVuln = async (code, vulnerabilityType) => {
  try {
    const analysis = await securityLLMBrain.analyzeVulnerability(
      code,
      vulnerabilityType,
    );

    return {
      success: true,
      data: analysis,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

export { analyzeSpecificVuln };

// modules/securityAuditAgent/ApplicationLayer/useCases/createThreatModel.js

const createThreatModel = async systemArchitecture => {
  try {
    const threatModel =
      await securityLLMBrain.generateThreatModel(systemArchitecture);

    return {
      success: true,
      data: threatModel,
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

export { createThreatModel };
