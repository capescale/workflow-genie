export interface ClientInfo {
  clientId: string;
  clientName: string;
  clientTier: string;
  accountManager?: string;
  region?: string;
}

export interface ResponsibleOwner {
  type: string;
  [key: string]: any;
}

export interface SLATimings {
  expectedCompletionTime: string;
  actualCompletionTime?: string;
  slaBreachTime?: string;
  escalationTime?: string;
}

export interface AuditEntry {
  timestamp: string;
  action: string;
  performedBy: string;
  previousStatus?: string;
  newStatus?: string;
  notes?: string;
}

export interface Workflow {
  _id?: string;
  workflowId: string;
  externalReferenceId?: string;
  category: string;
  priority: string;
  client: ClientInfo;
  status: string;
  responsibleOwner: ResponsibleOwner;
  assignedTo?: string;
  receivedAt: string;
  sla: SLATimings;
  isManual: boolean;
  requiresReview: boolean;
  retryCount?: number;
  auditTrail: AuditEntry[];
  tags?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface WorkflowResponse {
  workflows: Workflow[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

