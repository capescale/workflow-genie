import { BaseWorkflowItem } from "./base-workflow-item.model";
import { WorkflowCategory } from "./workflow.enums";

export interface ReconciliationWorkflow extends BaseWorkflowItem {
    category: WorkflowCategory.RECONCILIATION;
    
    reconciliationType: 'TRADE' | 'POSITION' | 'CASH' | 'NAV' | 'COLLATERAL';
    
    sources: {
      internal: {
        system: string;
        extractTime: Date;
        recordCount: number;
      };
      external: {
        system: string;
        extractTime: Date;
        recordCount: number;
      };
    };
    
    reconciliationRules: string[];
    
    results?: {
      matchedRecords: number;
      unmatchedInternal: number;
      unmatchedExternal: number;
      breaks: {
        breakId: string;
        type: string;
        description: string;
        internalValue: any;
        externalValue: any;
        variance?: number;
        tolerance?: number;
        severity: 'HIGH' | 'MEDIUM' | 'LOW';
      }[];
      executedAt?: Date;
    };
    
    requiresBreakResolution: boolean;
  }
  
  export type WorkflowItem = ReconciliationWorkflow;