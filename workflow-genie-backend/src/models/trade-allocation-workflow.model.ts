import { BaseWorkflowItem } from "./base-workflow-item.model";
import { WorkflowCategory } from "./workflow.enums";

export interface TradeAllocationWorkflow extends BaseWorkflowItem {
    category: WorkflowCategory.TRADE_ALLOCATION;
    
    blockTradeId: string;
    
    allocations: {
      accountId: string;
      accountName: string;
      quantity: number;
      percentage: number;
      allocationPrice?: number; // May differ from block price
    }[];
    
    allocationMethod: 'PRO_RATA' | 'MANUAL' | 'ALGORITHM' | 'CLIENT_SPECIFIED';
    
    totalQuantity: number;
    allocatedQuantity: number;
    remainingQuantity: number;
    
    validationStatus: {
      quantityMatch: boolean;
      accountEligibility: boolean;
      limitChecks: boolean;
    };
  }
  export type WorkflowItem = TradeAllocationWorkflow;