import mongoose, { Schema, Document } from 'mongoose';
import { 
  WorkflowCategory, 
  WorkflowPriority, 
  WorkflowStatus, 
  ResponsibleOwnerType 
} from './workflow.enums';

// Client Info Schema
const ClientInfoSchema = new Schema({
  clientId: { type: String, required: true },
  clientName: { type: String, required: true },
  clientTier: { type: String, enum: ['TIER_1', 'TIER_2', 'TIER_3'], required: true },
  accountManager: String,
  region: String,
}, { _id: false });

// Responsible Owner Schemas
const StaffMemberSchema = new Schema({
  type: { type: String, enum: [ResponsibleOwnerType.STAFF_MEMBER], required: true },
  employeeId: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  department: String,
}, { _id: false });

const AutomatedPipeSchema = new Schema({
  type: { type: String, enum: [ResponsibleOwnerType.AUTOMATED_PIPE], required: true },
  pipeId: { type: String, required: true },
  pipeName: { type: String, required: true },
  systemName: { type: String, required: true },
}, { _id: false });

const AutomationProcessSchema = new Schema({
  type: { type: String, enum: [ResponsibleOwnerType.AUTOMATION_PROCESS], required: true },
  processId: { type: String, required: true },
  processName: { type: String, required: true },
  version: String,
}, { _id: false });

const AIAgentSchema = new Schema({
  type: { type: String, enum: [ResponsibleOwnerType.AI_AGENT], required: true },
  agentId: { type: String, required: true },
  agentName: { type: String, required: true },
  modelVersion: String,
  capabilities: [String],
}, { _id: false });

// SLA Timings Schema
const SLATimingsSchema = new Schema({
  expectedCompletionTime: { type: Date, required: true },
  actualCompletionTime: Date,
  slaBreachTime: Date,
  escalationTime: Date,
}, { _id: false });

// Audit Entry Schema
const AuditEntrySchema = new Schema({
  timestamp: { type: Date, required: true },
  action: { type: String, required: true },
  performedBy: { type: String, required: true },
  previousStatus: { type: String, enum: Object.values(WorkflowStatus) },
  newStatus: { type: String, enum: Object.values(WorkflowStatus) },
  notes: String,
}, { _id: false });

// Base Workflow Item Schema
const BaseWorkflowItemSchema = new Schema({
  workflowId: { type: String, required: true, unique: true, index: true },
  externalReferenceId: String,
  category: { type: String, enum: Object.values(WorkflowCategory), required: true },
  priority: { type: String, enum: Object.values(WorkflowPriority), required: true },
  client: { type: ClientInfoSchema, required: true },
  status: { type: String, enum: Object.values(WorkflowStatus), required: true },
  responsibleOwner: { type: Schema.Types.Mixed, required: true }, // Can be any of the owner types
  assignedTo: String,
  receivedAt: { type: Date, required: true },
  sla: { type: SLATimingsSchema, required: true },
  isManual: { type: Boolean, required: true },
  requiresReview: { type: Boolean, required: true },
  retryCount: Number,
  auditTrail: [AuditEntrySchema],
  tags: [String],
  metadata: Schema.Types.Mixed,
  errorDetails: {
    errorCode: String,
    errorMessage: String,
    stackTrace: String,
  },
}, { discriminatorKey: 'category', timestamps: true });

// Trade Schema (for TradeBookingWorkflow)
const TradeSchema = new Schema({
  tradeId: String,
  instrument: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  proceeds: { type: Number, required: true },
  side: { type: String, enum: ['BUY', 'SELL'], required: true },
  tradeDate: { type: Date, required: true },
  settlementDate: { type: Date, required: true },
  currency: { type: String, default: 'USD' },
  counterparty: String,
  portfolio: String,
  acquirer: String,
  trader: String,
  status: { type: String, enum: ['SIMULATED', 'FO-CONFIRMED', 'BO-CONFIRMED', 'BO-BO-CONFIRMED', 'VOID'] },
}, { _id: false });

// Trade Booking Workflow Schema
const TradeBookingWorkflowSchema = new Schema({
  tradeDetails: { type: TradeSchema, required: true },
  validationResults: {
    preTradeChecks: Boolean,
    limitChecks: Boolean,
    complianceChecks: Boolean,
    creditChecks: Boolean,
  },
  bookingReference: String,
});

// Trade Update Workflow Schema
const TradeUpdateWorkflowSchema = new Schema({
  originalTradeId: { type: String, required: true },
  updateType: { type: String, enum: ['PRICE', 'QUANTITY', 'SETTLEMENT_DATE', 'COUNTERPARTY', 'CANCEL', 'OTHER'], required: true },
  updates: [{
    field: String,
    oldValue: Schema.Types.Mixed,
    newValue: Schema.Types.Mixed,
    reason: String,
  }],
  requiresApproval: { type: Boolean, required: true },
  approver: String,
  approvalStatus: { type: String, enum: ['PENDING', 'APPROVED', 'REJECTED'] },
  impactAnalysis: {
    affectedPositions: [String],
    affectedReports: [String],
    riskImpact: String,
  },
});

// Trade Allocation Workflow Schema
const TradeAllocationWorkflowSchema = new Schema({
  blockTradeId: { type: String, required: true },
  allocations: [{
    accountId: String,
    accountName: String,
    quantity: Number,
    percentage: Number,
    allocationPrice: Number,
  }],
  allocationMethod: { type: String, enum: ['PRO_RATA', 'MANUAL', 'ALGORITHM', 'CLIENT_SPECIFIED'], required: true },
  totalQuantity: { type: Number, required: true },
  allocatedQuantity: { type: Number, required: true },
  remainingQuantity: { type: Number, required: true },
  validationStatus: {
    quantityMatch: Boolean,
    accountEligibility: Boolean,
    limitChecks: Boolean,
  },
});

// Portfolio Report Workflow Schema
const PortfolioReportWorkflowSchema = new Schema({
  reportConfig: {
    portfolioIds: [String],
    asOfDate: { type: Date, required: true },
    reportType: { type: String, enum: ['HOLDINGS', 'PERFORMANCE', 'ATTRIBUTION', 'RISK', 'COMPREHENSIVE'], required: true },
    format: { type: String, enum: ['PDF', 'EXCEL', 'CSV', 'JSON'], required: true },
    includeCashflows: Boolean,
    includeUnrealized: Boolean,
  },
  dataSourcesRequired: [String],
  reportGeneration: {
    started: Date,
    completed: Date,
    outputLocation: String,
    fileSize: Number,
  },
  deliveryMethod: { type: String, enum: ['EMAIL', 'SFTP', 'API', 'PORTAL'], required: true },
  deliveryStatus: { type: String, enum: ['PENDING', 'SENT', 'FAILED'] },
});

// Position Report Workflow Schema
const PositionReportWorkflowSchema = new Schema({
  reportConfig: {
    accounts: [String],
    instruments: [String],
    assetClasses: [String],
    asOfDate: { type: Date, required: true },
    groupBy: { type: String, enum: ['INSTRUMENT', 'ASSET_CLASS', 'BOOK', 'COUNTERPARTY'], required: true },
    includeIntraday: { type: Boolean, required: true },
  },
  calculationRequirements: {
    pnl: Boolean,
    exposure: Boolean,
    greeks: Boolean,
    var: Boolean,
  },
  reportOutput: {
    totalPositions: Number,
    generatedAt: Date,
    outputLocation: String,
  },
});

// Break Schema for Reconciliation
const BreakSchema = new Schema({
  breakId: String,
  type: String,
  description: String,
  internalValue: Schema.Types.Mixed,
  externalValue: Schema.Types.Mixed,
  variance: Number,
  tolerance: Number,
  severity: { type: String, enum: ['HIGH', 'MEDIUM', 'LOW'] },
}, { _id: false });

// Reconciliation Workflow Schema
const ReconciliationWorkflowSchema = new Schema({
  reconciliationType: { type: String, enum: ['TRADE', 'POSITION', 'CASH', 'NAV', 'COLLATERAL'], required: true },
  sources: {
    internal: {
      system: String,
      extractTime: Date,
      recordCount: Number,
    },
    external: {
      system: String,
      extractTime: Date,
      recordCount: Number,
    },
  },
  reconciliationRules: [String],
  results: {
    matchedRecords: Number,
    unmatchedInternal: Number,
    unmatchedExternal: Number,
    breaks: [BreakSchema],
    executedAt: Date,
  },
  requiresBreakResolution: { type: Boolean, required: true },
});

// Create the base model
export const WorkflowItem = mongoose.model('WorkflowItem', BaseWorkflowItemSchema);

// Create discriminators for each workflow type
export const TradeBookingWorkflow = WorkflowItem.discriminator(
  WorkflowCategory.TRADE_BOOKING,
  TradeBookingWorkflowSchema
);

export const TradeUpdateWorkflow = WorkflowItem.discriminator(
  WorkflowCategory.TRADE_UPDATE,
  TradeUpdateWorkflowSchema
);

export const TradeAllocationWorkflow = WorkflowItem.discriminator(
  WorkflowCategory.TRADE_ALLOCATION,
  TradeAllocationWorkflowSchema
);

export const PortfolioReportWorkflow = WorkflowItem.discriminator(
  WorkflowCategory.PORTFOLIO_REPORT,
  PortfolioReportWorkflowSchema
);

export const PositionReportWorkflow = WorkflowItem.discriminator(
  WorkflowCategory.POSITION_REPORT,
  PositionReportWorkflowSchema
);

export const ReconciliationWorkflow = WorkflowItem.discriminator(
  WorkflowCategory.RECONCILIATION,
  ReconciliationWorkflowSchema
);

