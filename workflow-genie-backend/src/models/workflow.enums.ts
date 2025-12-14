export enum WorkflowStatus {
    RECEIVED = 'RECEIVED',
    QUEUED = 'QUEUED',
    IN_PROGRESS = 'IN_PROGRESS',
    PENDING_REVIEW = 'PENDING_REVIEW',
    COMPLETED = 'COMPLETED',
    FAILED = 'FAILED',
    CANCELLED = 'CANCELLED',
    ON_HOLD = 'ON_HOLD'
  }
  
  export enum WorkflowPriority {
    CRITICAL = 'CRITICAL',      // P1 - Immediate attention required
    HIGH = 'HIGH',              // P2 - Same day completion
    NORMAL = 'NORMAL',          // P3 - Standard SLA
    LOW = 'LOW'                 // P4 - Best effort
  }
  
  export enum ResponsibleOwnerType {
    STAFF_MEMBER = 'STAFF_MEMBER',
    AUTOMATED_PIPE = 'AUTOMATED_PIPE',
    AUTOMATION_PROCESS = 'AUTOMATION_PROCESS',
    AI_AGENT = 'AI_AGENT'
  }
  
  export enum WorkflowCategory {
    TRADE_BOOKING = 'TRADE_BOOKING',
    TRADE_UPDATE = 'TRADE_UPDATE',
    TRADE_ALLOCATION = 'TRADE_ALLOCATION',
    PORTFOLIO_REPORT = 'PORTFOLIO_REPORT',
    POSITION_REPORT = 'POSITION_REPORT',
    RECONCILIATION = 'RECONCILIATION'
  }
  