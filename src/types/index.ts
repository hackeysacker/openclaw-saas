// ==========================================
// OpenClaw Academy - Core Types
// ==========================================

// --- User & Auth ---
export interface User {
  id: string;
  email: string;
  name: string;
  level: "beginner" | "intermediate" | "advanced";
  createdAt: string;
  tier: "free" | "pro" | "team" | "enterprise";
}

export interface UserProgress {
  userId: string;
  completedModules: string[];
  completedScenarios: string[];
  securityScore: number;
  currentModule: string | null;
  currentTab: TabId;
  practiceStats: PracticeStats;
  createPhase: CreatePhase | null;
}

// --- Tabs ---
export type TabId = "learn" | "practice" | "create";

// --- Learn Tab ---
export interface Section {
  id: string;
  title: string;
  description: string;
  modules: Module[];
  order: number;
}

export interface Module {
  id: string;
  sectionId: string;
  title: string;
  description: string;
  order: number;
  estimatedMinutes: number;
  isFree: boolean;
  prerequisites: string[];
  objectives: string[];
  content: ModuleContent[];
  quiz: QuizQuestion[];
}

export interface ModuleContent {
  type: "text" | "code" | "warning" | "tip" | "exercise" | "interactive";
  content: string;
  language?: string;
  metadata?: Record<string, string>;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  securityRelevant: boolean;
}

// --- Practice Tab ---
export interface Scenario {
  id: string;
  title: string;
  description: string;
  category: ScenarioCategory;
  difficulty: "beginner" | "intermediate" | "advanced";
  isFree: boolean;
  objectives: string[];
  initialState: SimulationState;
  challenges: Challenge[];
  completionCriteria: CompletionCriteria;
}

export type ScenarioCategory =
  | "basic-config"
  | "security"
  | "integration"
  | "workflow"
  | "incident-response"
  | "advanced";

export interface Challenge {
  id: string;
  description: string;
  hint: string;
  successCondition: string;
  securityLesson: string;
}

export interface CompletionCriteria {
  minSecurityScore: number;
  requiredActions: string[];
  maxSecurityMistakes: number;
}

export interface PracticeStats {
  scenariosCompleted: number;
  securityMistakes: number;
  bestPracticesFollowed: number;
  commandsExecuted: number;
  totalSecurityScore: number;
}

// --- Create Tab ---
export type CreatePhase =
  | "planning"
  | "hardware"
  | "security"
  | "integration"
  | "installation"
  | "testing"
  | "monitoring";

export interface DeploymentPlan {
  useCase: string;
  services: ServiceConfig[];
  hardware: HardwareChoice;
  securityLayers: SecurityLayer[];
  isolationLevel: number;
}

export interface ServiceConfig {
  name: string;
  accessLevel: "read" | "write" | "admin";
  riskLevel: "low" | "medium" | "high" | "critical";
  configured: boolean;
  notes: string;
}

export interface HardwareChoice {
  type: "main-computer" | "dedicated-machine" | "vps" | "docker" | "vm";
  description: string;
  recommended: boolean;
}

export interface SecurityLayer {
  name: string;
  configured: boolean;
  description: string;
  required: boolean;
}

// --- Simulation Engine ---
export interface SimulationState {
  permissions: Permission[];
  integrations: Integration[];
  memory: Record<string, string>;
  commandHistory: SimCommand[];
  securityEvents: SecurityEvent[];
  config: MockConfig;
}

export interface Permission {
  service: string;
  scope: string;
  level: "read" | "write" | "admin";
  granted: boolean;
}

export interface Integration {
  name: string;
  type: "gmail" | "calendar" | "github" | "slack" | "filesystem";
  connected: boolean;
  permissions: Permission[];
  mockData: Record<string, unknown>;
}

export interface SimCommand {
  id: string;
  input: string;
  output: string;
  timestamp: string;
  securityScore: number;
  feedback: CommandFeedback;
}

export interface CommandFeedback {
  score: number;
  status: "safe" | "warning" | "danger";
  message: string;
  productionImpact: string;
  bestPractice: string | null;
  improvement: string | null;
}

export interface SecurityEvent {
  type: "prompt-injection" | "permission-abuse" | "credential-exposure" | "anomaly";
  severity: "low" | "medium" | "high" | "critical";
  description: string;
  timestamp: string;
  resolved: boolean;
}

export interface MockConfig {
  agentName: string;
  llmProvider: string;
  messagingPlatform: string;
  fileSystemAccess: string[];
  loggingEnabled: boolean;
  securityAuditEnabled: boolean;
}

// --- Chat / AI ---
export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  metadata?: {
    moduleId?: string;
    scenarioId?: string;
    securityAlert?: boolean;
    feedbackType?: "positive" | "warning" | "critical";
  };
}

export interface ChatContext {
  tab: TabId;
  moduleId?: string;
  scenarioId?: string;
  userLevel: string;
  securityScore: number;
}
