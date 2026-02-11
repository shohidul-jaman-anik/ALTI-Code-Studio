// modules/securityAuditAgent/ApplicationLayer/useCases/reviewCode.js (UPDATED)
import { v4 as uuidv4 } from 'uuid';
import { securityRepository } from '../../InfrastructureLayer/database/repositories/securityRepository.js';
import { securityLLMBrain } from '../../InfrastructureLayer/llm/securityLLMBrain.js';

const reviewCodeWithDB = async (
  code,
  language = 'javascript',
  metadata = {},
) => {
  const reviewId = uuidv4();
  const startTime = Date.now();

  try {
    const findings = await securityLLMBrain.performCodeReview(code, language);

    const summary = {
      total: findings.length,
      critical: findings.filter(f => f.severity === 'critical').length,
      high: findings.filter(f => f.severity === 'high').length,
      medium: findings.filter(f => f.severity === 'medium').length,
      low: findings.filter(f => f.severity === 'low').length,
      securityScore: calculateSecurityScore(findings),
    };

    const reviewDuration = Date.now() - startTime;

    // Save to database
    const review = await securityRepository.saveCodeReview({
      reviewId,
      projectName: metadata.projectName || 'unknown',
      filePath: metadata.filePath || 'inline-code',
      language,
      codeSnippet: code.substring(0, 1000),
      linesOfCode: code.split('\n').length,
      findings: findings.map((f, idx) => ({
        findingId: `${reviewId}-${idx}`,
        ...f,
      })),
      summary,
      reviewer: metadata.reviewer || 'AI Security Agent',
      reviewType: 'automated',
      reviewDuration,
      status: 'completed',
    });

    return {
      success: true,
      data: {
        reviewId,
        review,
        findings,
        summary,
      },
    };
  } catch (error) {
    return {
      success: false,
      error: error.message,
    };
  }
};

const calculateSecurityScore = findings => {
  const weights = { critical: 10, high: 5, medium: 2, low: 1 };
  const totalIssues = findings.reduce(
    (sum, f) => sum + (weights[f.severity] || 0),
    0,
  );
  const maxScore = 100;
  const score = Math.max(0, maxScore - totalIssues);
  return score;
};

export { reviewCodeWithDB as reviewCode };

// modules/securityAuditAgent/ApplicationLayer/useCases/createThreatModel.js (UPDATED)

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
