import { AuditEntry } from "./audit-entry.model";
import { ClientInfo } from "./client-info.model";
import { ResponsibleOwner } from "./owner-types.model";
import { SLATimings } from "./sla-timings.model";
import { WorkflowCategory, WorkflowPriority, WorkflowStatus } from "./workflow.enums";

export interface BaseWorkflowItem {
    // Unique identifiers
    workflowId: string;
    externalReferenceId?: string; // Client's reference ID
    
    // Classification
    category: WorkflowCategory;
    priority: WorkflowPriority;
    
    // Client information
    client: ClientInfo;
    
    // Status and ownership
    status: WorkflowStatus;
    responsibleOwner: ResponsibleOwner;
    assignedTo?: string; // Current assignee for manual tasks
    
    // Timing
    receivedAt: Date;
    sla: SLATimings;
    
    // Processing information
    isManual: boolean;
    requiresReview: boolean;
    retryCount?: number;
    
    // Audit and tracking
    auditTrail: AuditEntry[];
    tags?: string[];
    
    // Additional metadata
    metadata?: Record<string, any>;
    errorDetails?: {
      errorCode?: string;
      errorMessage?: string;
      stackTrace?: string;
    };
  }
  