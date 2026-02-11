// ============================================================================
// INFRASTRUCTURE LAYER - LLM BRAIN (CLAUDE - SECURITY EXPERT)
// ============================================================================

// modules/securityAuditAgent/InfrastructureLayer/llm/securityLLMBrain.js
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const LLM_MODEL = 'claude-sonnet-4-20250514';

// Comprehensive security audit
const performSecurityAudit = async (codebase, config = {}) => {
  try {
    const prompt = `You are a Principal Security Engineer and Senior Software Architect with deep experience
in application security, cloud infrastructure security, and secure SDLC practices.
You perform professional security audits for production systems used by real users.
Your output must be accurate, conservative, and actionable.

=== OBJECTIVE ===
Analyze the provided codebase and identify security risks, misconfigurations, and insecure patterns.

Think like both:
1) A real-world attacker looking for vulnerabilities to exploit
2) A senior engineer responsible for protecting the business and user data

CODEBASE:
${JSON.stringify(codebase, null, 2)}

AUDIT SCOPE:
${JSON.stringify(config.scope || ['code_review', 'api_security', 'authentication', 'data_protection'], null, 2)}

=== ANALYSIS FRAMEWORK ===

1. THREAT MODELING
   - Identify critical assets (user data, API keys, sessions, PII)
   - Map attack surface (endpoints, inputs, integrations)
   - Consider threat actors (external attackers, malicious insiders)

2. OWASP TOP 10 ANALYSIS
   - A01: Broken Access Control
   - A02: Cryptographic Failures
   - A03: Injection
   - A04: Insecure Design
   - A05: Security Misconfiguration
   - A06: Vulnerable and Outdated Components
   - A07: Identification and Authentication Failures
   - A08: Software and Data Integrity Failures
   - A09: Security Logging and Monitoring Failures
   - A10: Server-Side Request Forgery (SSRF)

3. AUTHENTICATION & AUTHORIZATION
   - Session management vulnerabilities
   - Password policies and storage
   - JWT/token security
   - OAuth/OIDC implementation flaws
   - Privilege escalation paths
   - RBAC/ABAC implementation

4. DATA PROTECTION
   - Encryption at rest and in transit
   - PII handling and GDPR compliance
   - Sensitive data exposure in logs/errors
   - Database security
   - Backup security

5. API SECURITY
   - Input validation and sanitization
   - Rate limiting and DoS protection
   - CORS misconfigurations
   - Mass assignment vulnerabilities
   - API versioning and deprecation security

6. INFRASTRUCTURE & DEPLOYMENT
   - Secrets management
   - Environment variable exposure
   - Container security
   - Cloud misconfigurations
   - Network segmentation

7. CODE SECURITY
   - SQL Injection
   - XSS (Reflected, Stored, DOM-based)
   - CSRF protection
   - Path traversal
   - Command injection
   - Insecure deserialization
   - Race conditions
   - Business logic flaws

8. SUPPLY CHAIN SECURITY
   - Dependency vulnerabilities
   - Package integrity
   - Third-party service risks

For EACH vulnerability found, provide:
- **Severity**: CRITICAL/HIGH/MEDIUM/LOW (be conservative, err on side of higher severity)
- **CVSS Score**: 0.0-10.0 based on industry standards
- **CWE Code**: Specific weakness enumeration
- **Location**: Exact file, line, or component
- **Impact**: What attacker gains, business impact
- **Exploitability**: How easy to exploit (POC if possible)
- **Attack Scenario**: Step-by-step realistic attack
- **Remediation**: Specific code changes or configuration fixes
- **References**: CVE, security advisories, OWASP links

You MUST respond with ONLY valid JSON:
{
  "executiveSummary": {
    "overallRiskLevel": "CRITICAL|HIGH|MEDIUM|LOW",
    "securityScore": 0-100,
    "criticalFindings": 3,
    "highFindings": 8,
    "totalVulnerabilities": 25,
    "keyRisks": [
      "SQL injection in user authentication allows complete database compromise",
      "Hardcoded AWS credentials in source code"
    ]
  },
  "vulnerabilities": [
    {
      "id": "VULN-001",
      "type": "injection",
      "severity": "critical",
      "cvssScore": 9.8,
      "cweCodes": ["CWE-89"],
      "title": "SQL Injection in User Login",
      "description": "The login endpoint concatenates user input directly into SQL query without parameterization",
      "location": {
        "file": "src/auth/login.js",
        "line": 42,
        "code": "const query = \`SELECT * FROM users WHERE email='${email}'\`"
      },
      "impact": {
        "confidentiality": "HIGH",
        "integrity": "HIGH",
        "availability": "HIGH",
        "businessImpact": "Complete database compromise, all user data exposed, possible data destruction",
        "affectedUsers": "ALL"
      },
      "exploitability": {
        "difficulty": "EASY",
        "prerequisites": "None, publicly accessible endpoint",
        "proofOfConcept": "email=' OR '1'='1' -- "
      },
      "attackScenario": {
        "steps": [
          "Attacker identifies login endpoint /api/login",
          "Sends POST with email=' OR '1'='1' --",
          "SQL query becomes: SELECT * FROM users WHERE email='' OR '1'='1' --'",
          "Query returns all users, bypassing authentication",
          "Attacker gains admin access token",
          "Full database access achieved"
        ],
        "timeline": "< 5 minutes",
        "skillRequired": "Basic SQL knowledge"
      },
      "remediation": {
        "priority": "IMMEDIATE",
        "effort": "LOW",
        "fix": "Use parameterized queries with prepared statements",
        "codeExample": "const query = 'SELECT * FROM users WHERE email = $1'; await db.query(query, [email]);",
        "testing": "Add automated SQL injection tests in CI/CD",
        "references": [
          "https://owasp.org/www-community/attacks/SQL_Injection",
          "https://cheatsheetseries.owasp.org/cheatsheets/Query_Parameterization_Cheat_Sheet.html"
        ]
      },
      "cveReferences": [],
      "compliance": {
        "pciDss": "Requirement 6.5.1",
        "gdpr": "Article 32 - Security of Processing",
        "soc2": "CC6.1"
      }
    }
  ],
  "recommendations": [
    {
      "priority": "CRITICAL",
      "category": "Input Validation",
      "recommendation": "Implement parameterized queries throughout application",
      "effort": "MEDIUM",
      "timeline": "1-2 weeks"
    }
  ],
  "complianceStatus": {
    "owasp": {
      "compliant": false,
      "failedControls": ["A03:2021 – Injection"]
    },
    "pciDss": {
      "compliant": false,
      "failedRequirements": ["6.5.1", "6.5.7"]
    }
  },
  "attackSurface": {
    "publicEndpoints": 15,
    "authenticationRequired": 10,
    "userInputFields": 47,
    "fileUploadEndpoints": 3,
    "externalIntegrations": 5
  },
  "securityControls": {
    "present": [
      "HTTPS enabled",
      "Input validation on 30% of endpoints"
    ],
    "missing": [
      "WAF",
      "Rate limiting",
      "CSRF protection",
      "Security headers (CSP, HSTS)"
    ]
  }
}`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 16000,
      temperature: 0.2, // Low temperature for conservative, accurate security analysis
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0].text;
    const jsonContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(jsonContent);
  } catch (error) {
    console.error('LLM Security Audit Error:', error);
    throw new Error(`Failed to perform security audit: ${error.message}`);
  }
};

// Analyze specific vulnerability
const analyzeVulnerability = async (code, vulnerabilityType) => {
  try {
    const prompt = `You are a Principal Security Engineer analyzing a potential ${vulnerabilityType} vulnerability.

CODE SNIPPET:
\`\`\`
${code}
\`\`\`

Perform deep security analysis:

1. VULNERABILITY CONFIRMATION
   - Is this truly a security issue?
   - What specific CWE applies?
   - Calculate CVSS score

2. EXPLOITATION ANALYSIS
   - How would an attacker exploit this?
   - What are the prerequisites?
   - Provide proof-of-concept

3. IMPACT ASSESSMENT
   - Worst-case scenario
   - Business impact
   - Compliance violations

4. REMEDIATION PLAN
   - Immediate mitigation
   - Long-term fix
   - Code examples
   - Testing strategy

Be conservative - if in doubt, rate severity higher.

Respond with valid JSON:
{
  "confirmed": true|false,
  "severity": "critical|high|medium|low",
  "cvssScore": 0.0-10.0,
  "cvssVector": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H",
  "cweCodes": ["CWE-89"],
  "exploitDetails": {
    "difficulty": "easy|medium|hard",
    "prerequisites": "description",
    "poc": "attack payload or steps"
  },
  "impact": "detailed impact analysis",
  "remediation": {
    "immediate": "steps to take now",
    "longTerm": "proper fix",
    "codeExample": "secure code"
  }
}`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 4096,
      temperature: 0.2,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0].text;
    const jsonContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(jsonContent);
  } catch (error) {
    console.error('LLM Vulnerability Analysis Error:', error);
    throw new Error(`Failed to analyze vulnerability: ${error.message}`);
  }
};

// Penetration testing suggestions
const generatePenetrationTestPlan = async (application, scope = []) => {
  try {
    const prompt = `You are a Senior Penetration Tester planning a security assessment.

APPLICATION:
${JSON.stringify(application, null, 2)}

SCOPE:
${JSON.stringify(scope, null, 2)}

Create a comprehensive penetration testing plan covering:

1. RECONNAISSANCE
   - Information gathering
   - Attack surface mapping
   - Technology fingerprinting

2. VULNERABILITY ASSESSMENT
   - Automated scanning priorities
   - Manual testing areas
   - Custom exploit development

3. EXPLOITATION
   - Attack scenarios by severity
   - Chained attacks
   - Privilege escalation paths

4. POST-EXPLOITATION
   - Data exfiltration tests
   - Lateral movement
   - Persistence mechanisms

5. REPORTING
   - Evidence collection
   - Risk scoring
   - Executive summary

Respond with actionable penetration test plan in JSON format.`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 8192,
      temperature: 0.3,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    return message.content[0].text;
  } catch (error) {
    console.error('LLM Pentest Plan Error:', error);
    throw new Error(`Failed to generate pentest plan: ${error.message}`);
  }
};

// Security code review
const performCodeReview = async (code, language = 'javascript') => {
  try {
    const prompt = `You are a Principal Security Engineer performing secure code review.

LANGUAGE: ${language}

CODE:
\`\`\`${language}
${code}
\`\`\`

Review for:
- Input validation vulnerabilities
- Authentication/authorization flaws
- Cryptographic issues
- Race conditions
- Business logic vulnerabilities
- Information disclosure
- Insecure dependencies
- Hardcoded secrets
- Error handling issues
- Logging of sensitive data

For each issue found, provide:
- Line number
- Severity
- Explanation
- Secure code example

Respond with JSON array of findings.`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 8192,
      temperature: 0.2,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0].text;
    const jsonContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(jsonContent);
  } catch (error) {
    console.error('LLM Code Review Error:', error);
    throw new Error(`Failed to perform code review: ${error.message}`);
  }
};

// Threat modeling
const generateThreatModel = async systemArchitecture => {
  try {
    const prompt = `You are a Security Architect creating a threat model using STRIDE methodology.

SYSTEM ARCHITECTURE:
${JSON.stringify(systemArchitecture, null, 2)}

Generate comprehensive threat model covering:

1. SPOOFING
   - Identity spoofing threats
   - Authentication bypass

2. TAMPERING
   - Data manipulation
   - Integrity violations

3. REPUDIATION
   - Logging gaps
   - Non-repudiation failures

4. INFORMATION DISCLOSURE
   - Data leaks
   - Privacy violations

5. DENIAL OF SERVICE
   - Resource exhaustion
   - Service disruption

6. ELEVATION OF PRIVILEGE
   - Privilege escalation
   - Authorization bypass

For each threat:
- Likelihood (1-5)
- Impact (1-5)
- Risk score (Likelihood × Impact)
- Mitigations
- Residual risk

Respond with JSON threat model.`;

    const message = await anthropic.messages.create({
      model: LLM_MODEL,
      max_tokens: 8192,
      temperature: 0.3,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const content = message.content[0].text;
    const jsonContent = content
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    return JSON.parse(jsonContent);
  } catch (error) {
    console.error('LLM Threat Modeling Error:', error);
    throw new Error(`Failed to generate threat model: ${error.message}`);
  }
};

const securityLLMBrain = {
  performSecurityAudit,
  analyzeVulnerability,
  generatePenetrationTestPlan,
  performCodeReview,
  generateThreatModel,
};

export { securityLLMBrain };
