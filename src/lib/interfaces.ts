/**
 * 🌊 AURELIA PLATFORM - MASTER INTERFACES
 * 
 * This file defines all TypeScript interfaces and types used across the platform.
 * Ensures type safety, maintainability, and clear contracts between components.
 * 
 * Categories:
 * 1. Core Entities (User, Product, Order, Payment)
 * 2. Constitution & Governance
 * 3. MCP Protocol
 * 4. Telemetry & Privacy
 * 5. Evidence & Verification
 * 6. API Responses
 * 7. Utility Types
 */

// ============================================================
// 1. CORE ENTITIES
// ============================================================

export interface User {
  id: string;
  email: string;
  name: string;
  passwordHash: string;
  role: UserRole;
  tier: UserTier;
  phone?: string;
  balance: number;
  totalEarnings: number;
  totalSpent: number;
  generationsUsed: number;
  bankAccount?: BankAccount;
  subscription?: Subscription;
  products?: Product[];
  orders?: Order[];
  payments?: Payment[];
  withdrawals?: Withdrawal[];
  notifications?: Notification[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Product {
  id: string;
  productId: string;
  title: string;
  description: string;
  basePrice: number;
  category: ProductCategory;
  language: string;
  sellerId: string;
  seller?: User;
  aiGenerated: boolean;
  wordCount: number;
  coverImage?: string;
  salesCount: number;
  totalRevenue: number;
  status: ProductStatus;
  
  // Governance & Agency
  evidenceBasis?: string;
  humanReviewed: boolean;
  licenseType: LicenseType;
  attributionReq: boolean;
  
  // Uncertainty Checks (Separated)
  doiSyntaxValid: boolean;
  doiResolved: boolean;
  doi?: string;
  claimSupportScore: number;
  plagiarismScore: number;
  
  orders?: Order[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  user?: User;
  productId: string;
  product?: Product;
  quantity: number;
  totalAmount: number;
  platformFee: number;
  sellerAmount: number;
  paymentId?: string;
  payment?: Payment;
  status: OrderStatus;
  createdAt: Date;
}

export interface Payment {
  id: string;
  paymentId: string;
  orderId: string;
  userId: string;
  user?: User;
  amount: number;
  currency: string;
  gateway: PaymentGateway;
  status: PaymentStatus;
  gatewayResponse?: any;
  failureReason?: string;
  order?: Order;
  createdAt: Date;
  updatedAt: Date;
}

export interface BankAccount {
  id: string;
  userId: string;
  user?: User;
  accountHolder: string;
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  branchName?: string;
  upiId?: string;
  isVerified: boolean;
  withdrawals?: Withdrawal[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Withdrawal {
  id: string;
  withdrawalId: string;
  userId: string;
  user?: User;
  amount: number;
  bankAccountId: string;
  bankAccount?: BankAccount;
  status: WithdrawalStatus;
  transactionRef?: string;
  processedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface Subscription {
  id: string;
  userId: string;
  user?: User;
  plan: string;
  status: string;
  generationsUsed: number;
  maxGenerations: number;
  expiresAt: Date;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  user?: User;
  title: string;
  message: string;
  type: NotificationType;
  read: boolean;
  createdAt: Date;
}

// ============================================================
// 2. ENUMS
// ============================================================

export type UserRole = 'USER' | 'ADMIN';
export type UserTier = 'GENERAL' | 'RESEARCHER' | 'STUDENT';
export type ProductCategory = 'business' | 'technology' | 'health' | 'education' | 'research';
export type ProductStatus = 'DRAFT' | 'PENDING_REVIEW' | 'ACTIVE' | 'ARCHIVED' | 'REJECTED';
export type OrderStatus = 'PENDING' | 'PENDING_VERIFICATION' | 'PAID' | 'SETTLED' | 'REFUNDED';
export type PaymentGateway = 'RAZORPAY' | 'STRIPE' | 'PAYPAL' | 'UPI' | 'BANK_TRANSFER';
export type PaymentStatus = 'PENDING' | 'SUCCESS' | 'FAILED' | 'REFUNDED';
export type WithdrawalStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REJECTED';
export type LicenseType = 'Standard Non-Commercial' | 'Creative Commons (CC-BY)' | 'Full Commercial Rights';
export type NotificationType = 'info' | 'warning' | 'success' | 'danger';

// ============================================================
// 3. CONSTITUTION & GOVERNANCE
// ============================================================

export interface PlatformConstitution {
  motto: string;
  corePillars: {
    integrity: string;
    agency: string;
    transparency: string;
    upliftment: string;
  };
  aiEngineRules: {
    noFabrication: string;
    uncertaintyAcknowledgment: string;
    dataMinimization: string;
  };
  userRights: {
    rightToKnow: string;
    rightToWithdraw: string;
    rightToFairCompensation: string;
  };
  governanceActions: {
    onIntegrityBreach: string;
    onPrivacyBreach: string;
  };
}

export type ConstitutionPillar = keyof PlatformConstitution['corePillars'];

export interface ObjectiveResult {
  id: string;
  category: string;
  objective: string;
  status: VerificationStatus;
  codeProof: string;
  liveMetric: string;
}

export type VerificationStatus = 'PASS' | 'FAIL' | 'NEUTRAL';

export interface HealthCheckResult {
  component: string;
  status: VerificationStatus;
  message: string;
  actionRequired: string;
}

// ============================================================
// 4. MCP (MODEL CONTEXT PROTOCOL)
// ============================================================

export interface MCPRequest {
  jsonrpc: '2.0';
  id: string | number;
  method: 'tools/list' | 'tools/call' | 'resources/list' | 'prompts/list';
  params?: any;
}

export interface MCPResponse {
  jsonrpc: '2.0';
  id: string | number;
  result?: any;
  error?: MCPError;
}

export interface MCPError {
  code: number;
  message: string;
  data?: any;
}

export interface MCPTool {
  name: string;
  description: string;
  inputSchema: {
    type: 'object';
    properties: Record<string, any>;
    required?: string[];
  };
  category: MCPToolCategory;
  source: 'builtin' | 'github-marketplace';
}

export type MCPToolCategory = 'constitution' | 'evidence' | 'governance' | 'marketplace' | 'telemetry';

export interface MCPContext {
  userId?: string;
  sessionId: string;
  timestamp: string;
}

// ============================================================
// 5. TELEMETRY & PRIVACY
// ============================================================

export type TelemetryType = 
  | 'performance'
  | 'usage_patterns'
  | 'security_events'
  | 'evidence_checks'
  | 'anonymized_analytics';

export interface ConsentState {
  granted: boolean;
  timestamp: string;
  types: TelemetryType[];
  version: string;
}

export interface TelemetryEvent {
  id: string;
  type: TelemetryType;
  action: string;
  timestamp: string;
  metadata?: Record<string, string | number | boolean>;
}

export interface AuditEntry {
  id: string;
  action: AuditAction;
  timestamp: string;
  severity: AuditSeverity;
  context: Record<string, string>;
}

export type AuditAction = 
  | 'login_attempt'
  | 'payment_initiated'
  | 'content_published'
  | 'consent_changed'
  | 'data_export'
  | 'data_deleted';

export type AuditSeverity = 'info' | 'warning' | 'critical';

// ============================================================
// 6. EVIDENCE & VERIFICATION
// ============================================================

export interface EvidenceCheckResult {
  doiSyntax: {
    valid: boolean;
    message: string;
  };
  doiResolution: {
    resolved: boolean;
    message: string;
  };
  claimSupport: {
    score: number;
    message: string;
  };
  plagiarism: {
    score: number;
    message: string;
  };
}

export interface AIGenerationRequest {
  topic: string;
  category: ProductCategory;
  language: string;
  userId: string;
  basePrice?: number;
  evidenceBasis?: string;
  licenseType: LicenseType;
  attributionReq: boolean;
  humanReviewed: boolean;
  acknowledgeUncertainty: boolean;
}

export interface AIEngineResponse {
  status: 'SUCCESS' | 'REJECTED' | 'REQUIRES_HUMAN_REVIEW';
  draftContent?: string;
  uncertaintyFlags: string[];
  constitutionCompliance: boolean;
  message: string;
}

// ============================================================
// 7. API RESPONSES
// ============================================================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  status?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

export interface ValidationIssue {
  field: string;
  message: string;
  code?: string;
}

// ============================================================
// 8. UI & COMPONENT TYPES
// ============================================================

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  badge?: string;
  requiresAuth?: boolean;
}

export interface StatCard {
  title: string;
  value: string | number;
  description?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: 'green' | 'red' | 'amber' | 'blue' | 'indigo';
}

export interface DashboardMetric {
  id: string;
  label: string;
  value: string;
  description: string;
  status: VerificationStatus;
}

export interface FeedbackSubmission {
  productId: string;
  feedbackType: 'strong_evidence' | 'weak_evidence' | 'unverified_claim' | 'other';
  comment?: string;
  timestamp: string;
}

// ============================================================
// 9. VALIDATION SCHEMAS (Zod-compatible)
// ============================================================

export interface ValidationSchema<T> {
  parse: (data: unknown) => T;
  safeParse: (data: unknown) => { success: boolean; data?: T; error?: any };
}

// ============================================================
// 10. UTILITY TYPES
// ============================================================

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type AsyncResult<T> = Promise<ApiResponse<T>>;
export type EventHandler<T = any> = (event: T) => void | Promise<void>;

export interface Timestamped {
  createdAt: Date;
  updatedAt: Date;
}

export interface Identifiable {
  id: string;
}

export interface Auditable extends Timestamped {
  createdBy?: string;
  updatedBy?: string;
}

// ============================================================
// 11. CONFIGURATION TYPES
// ============================================================

export interface AppConfig {
  appName: string;
  version: string;
  environment: 'development' | 'staging' | 'production';
  baseUrl: string;
  features: {
    mcpEnabled: boolean;
    telemetryEnabled: boolean;
    evidenceReviewEnabled: boolean;
    multiProviderAI: boolean;
  };
}

export interface FeatureFlag {
  name: string;
  enabled: boolean;
  description: string;
  rolloutPercentage?: number;
}

// ============================================================
// 12. ERROR HANDLING
// ============================================================

export class AppError extends Error {
  code: string;
  statusCode: number;
  details?: any;

  constructor(message: string, code: string, statusCode: number = 500, details?: any) {
    super(message);
    this.name = 'AppError';
    this.code = code;
    this.statusCode = statusCode;
    this.details = details;
  }
}

export class ValidationError extends AppError {
  constructor(message: string, details?: any) {
    super(message, 'VALIDATION_ERROR', 400, details);
    this.name = 'ValidationError';
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Authentication required') {
    super(message, 'AUTHENTICATION_ERROR', 401);
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = 'Insufficient permissions') {
    super(message, 'AUTHORIZATION_ERROR', 403);
    this.name = 'AuthorizationError';
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string = 'Resource') {
    super(`${resource} not found`, 'NOT_FOUND', 404);
    this.name = 'NotFoundError';
  }
}
