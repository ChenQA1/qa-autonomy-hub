
export interface SpecModel {
  projectName: string;
  baseUrl?: string;
  features: {
    id: string;
    name: string;
    description: string;
    flows: string[];
  }[];
  assumptions: string[];
  rawText: string;
}

export interface ConnectivityReport {
  baseUrl: string;
  overallStatus: 'HEALTHY' | 'PARTIAL' | 'DOWN';
  routes: Array<{
    path: string;
    url: string;
    status: number | null;
    ok: boolean;
    notes?: string;
  }>;
}

// Strictly matches the provided STP Template structure
export interface STPDocument {
  purposeAndOverview: string;
  prdAlignment: string;
  qualityGates: {
    dor: string[];
    dod: string[];
  };
  qaScope: {
    functional: string;
    uiUx: string;
    api: string;
    automation: string;
  };
  effortEstimate: string; // e.g., "Recommended QA Effort: 66%"
  responsibilities: string[];
  toolsAndUtilities: string[];
  criticalFlows: string[];
  bugManagement: string;
  monitoring: string;
  deliverables: string[];
  releaseCriteria: string[];
  riskMatrix: Array<{ risk: string; impact: string; mitigation: string }>;
}

// Strictly matches the provided STD Schema
export interface STDTestCase {
  id: string;              // e.g. "TC-LOGIN-001"
  title: string;           // short, human readable
  module: string;          // feature/module/screen name
  preconditions: string[]; // list of preconditions
  steps: string[];         // ordered steps
  expected: string;        // expected result
  type: 'Happy' | 'Negative' | 'Edge';
  priority: 'P0' | 'P1' | 'P2';
}

export interface STDDocument {
  baseUrl?: string;
  featureName: string;
  scenarios: STDTestCase[]; // Renamed from testCases to match previous component usage
}

export interface AutomationSuite {
  files: {
    filename: string;
    code: string;
  }[];
}

export interface SimulationReport {
  summary: {
    total: number;
    passed: number;
    failed: number;
  };
  details: Array<{
    scenarioId: string;
    status: 'Pass' | 'Fail';
    logs: string[];
  }>;
  detectedInconsistencies: string[];
}

export interface InsightsReport {
  riskScore: number;
  highRiskAreas: string[];
  coverageEstimate: number;
  uxIssues: string[];
  recommendations: string[];
}

export interface PlaywrightRunSummary {
  status: 'PASSED' | 'FAILED' | 'ERROR';
  stdout: string;
  stderr: string;
  reportPath: string;
}

export interface QaPipelineResult {
  specModel: SpecModel;
  stpDocument: STPDocument;
  stdDocument: STDDocument;
  automationSuite: AutomationSuite;
  connectivityReport: ConnectivityReport;
  insightsReport: InsightsReport;
  simulationReport: SimulationReport;
  playwrightRunSummary?: PlaywrightRunSummary;
}

export interface PipelineState {
  status: 'idle' | 'running' | 'complete' | 'error';
  stage: 'intake' | 'connectivity' | 'stp' | 'std' | 'automation' | 'simulation' | 'insights' | 'execution';
  progress: number;
  message?: string;
  error?: string;
  data: Partial<QaPipelineResult>;
}

export interface HistoryItem {
  id: string;
  date: string;
  projectName: string;
  riskScore: number;
  passedCount: number;
  totalCount: number;
}
