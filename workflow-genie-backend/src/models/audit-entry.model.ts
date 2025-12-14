import { WorkflowStatus } from "./workflow.enums";

export interface AuditEntry {
    timestamp: Date;
    action: string;
    performedBy: string;
    previousStatus?: WorkflowStatus;
    newStatus?: WorkflowStatus;
    notes?: string;
  }
  