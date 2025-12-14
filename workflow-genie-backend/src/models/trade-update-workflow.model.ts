import { BaseWorkflowItem } from "./base-workflow-item.model";
import { WorkflowCategory } from "./workflow.enums";

export interface TradeUpdateWorkflow extends BaseWorkflowItem {
    category: WorkflowCategory.TRADE_UPDATE;
    
    originalTradeId: string;
    
    updateType: 'PRICE' | 'QUANTITY' | 'SETTLEMENT_DATE' | 'COUNTERPARTY' | 'CANCEL' | 'OTHER';
    
    updates: {
      field: string;
      oldValue: any;
      newValue: any;
      reason?: string;
    }[];
    
    requiresApproval: boolean;
    approver?: string;
    approvalStatus?: 'PENDING' | 'APPROVED' | 'REJECTED';
    
    impactAnalysis?: {
      affectedPositions: string[];
      affectedReports: string[];
      riskImpact?: string;
    };
  }

  export type WorkflowItem = TradeUpdateWorkflow;