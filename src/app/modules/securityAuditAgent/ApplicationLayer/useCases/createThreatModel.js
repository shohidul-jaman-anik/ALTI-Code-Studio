// modules/securityAuditAgent/ApplicationLayer/useCases/createThreatModel.js (UPDATED)
import { v4 as uuidv4 } from 'uuid';
import { securityRepository } from '../../InfrastructureLayer/database/repositories/securityRepository.js';
import { securityLLMBrain } from '../../InfrastructureLayer/llm/securityLLMBrain.js';

const createThreatModelWithDB = async (systemArchitecture, metadata = {}) => {
  const threatModelId = uuidv4();

  try {
    const threatModel =
      await securityLLMBrain.generateThreatModel(systemArchitecture);

    // Save to database
    const saved = await securityRepository.saveThreatModel({
      threatModelId,
      projectName: metadata.projectName || 'unknown',
      systemName: systemArchitecture.systemName || 'System',
      architecture: {
        components: systemArchitecture.components || [],
        dataFlows: systemArchitecture.dataFlows || [],
        trustBoundaries: systemArchitecture.trustBoundaries || [],
        externalDependencies: systemArchitecture.externalDependencies || [],
      },
      assets: threatModel.assets || [],
      threats: threatModel.threats || [],
      summary: threatModel.summary || {},
      methodology: 'STRIDE',
      status: 'draft',
    });

    return {
      success: true,
      data: {
        threatModelId,
        threatModel: saved,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

export { createThreatModelWithDB as createThreatModel };
