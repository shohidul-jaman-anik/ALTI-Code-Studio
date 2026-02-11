// modules/securityAuditAgent/ApplicationLayer/useCases/auditCodebase.js (UPDATED)
import * as path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { securityRepository } from '../../InfrastructureLayer/database/repositories/securityRepository.js';
import { securityLLMBrain } from '../../InfrastructureLayer/llm/securityLLMBrain.js';

const auditCodebaseWithDB = async (projectPath, config = {}) => {
  const startTime = Date.now();
  const auditId = uuidv4();

  try {
    // Read codebase files
    const codebase = await readCodebaseFiles(projectPath, config.filePatterns);

    // Save initial audit record
    await securityRepository.saveSecurityAudit({
      auditId,
      projectName: config.projectName || path.basename(projectPath),
      projectPath,
      scope: config.scope || ['code_review'],
      status: 'in_progress',
      filesAnalyzed: codebase.totalFiles,
      linesAnalyzed: 0,
      auditor: config.auditor || 'AI Security Agent',
    });

    // Perform LLM-powered security audit
    const auditResults = await securityLLMBrain.performSecurityAudit(
      codebase,
      config,
    );

    // Save vulnerabilities to database
    const savedVulnerabilities = [];
    for (const vuln of auditResults.vulnerabilities) {
      const vulnerabilityId = uuidv4();
      const vulnerability = {
        vulnerabilityId,
        auditId,
        projectName: config.projectName || path.basename(projectPath),
        type: vuln.type,
        severity: vuln.severity,
        cvssScore: vuln.cvssScore,
        cvssVector: vuln.cvssVector || '',
        title: vuln.title,
        description: vuln.description,
        location: vuln.location,
        impact: vuln.impact,
        exploitability: vuln.exploitability,
        attackScenario: vuln.attackScenario,
        remediation: vuln.remediation,
        cweCodes: vuln.cweCodes,
        cveReferences: vuln.cveReferences,
        owaspCategory: vuln.type,
        compliance: vuln.compliance,
        status: 'open',
      };

      const saved = await securityRepository.saveVulnerability(vulnerability);
      savedVulnerabilities.push(saved);
    }

    const auditDuration = Date.now() - startTime;

    // Update audit with complete results
    const updatedAudit = await securityRepository.updateSecurityAudit(auditId, {
      executiveSummary: auditResults.executiveSummary,
      vulnerabilityIds: savedVulnerabilities.map(v => v.vulnerabilityId),
      attackSurface: auditResults.attackSurface,
      securityControls: auditResults.securityControls,
      complianceStatus: auditResults.complianceStatus,
      recommendations: auditResults.recommendations,
      status: 'completed',
      auditDuration,
      reportGenerated: false,
    });

    return {
      success: true,
      data: {
        auditId,
        audit: updatedAudit,
        executiveSummary: auditResults.executiveSummary,
        vulnerabilities: savedVulnerabilities,
        recommendations: auditResults.recommendations,
        attackSurface: auditResults.attackSurface,
        securityControls: auditResults.securityControls,
        complianceStatus: auditResults.complianceStatus,
        auditDuration,
      },
    };
  } catch (error) {
    // Mark audit as failed
    await securityRepository.updateSecurityAudit(auditId, {
      status: 'failed',
      notes: error.message,
    });

    return {
      success: false,
      error: error.message,
    };
  }
};

export { auditCodebaseWithDB as auditCodebase };
