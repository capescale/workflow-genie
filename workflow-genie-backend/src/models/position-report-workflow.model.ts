import { BaseWorkflowItem } from "./base-workflow-item.model";
import { WorkflowCategory } from "./workflow.enums";

export interface PositionReportWorkflow extends BaseWorkflowItem {
    category: WorkflowCategory.POSITION_REPORT;
    
    reportConfig: {
      accounts?: string[];
      instruments?: string[];
      assetClasses?: string[];
      asOfDate: Date;
      groupBy: 'INSTRUMENT' | 'ASSET_CLASS' | 'BOOK' | 'COUNTERPARTY';
      includeIntraday: boolean;
    };
    
    calculationRequirements: {
      pnl: boolean;
      exposure: boolean;
      greeks?: boolean;
      var?: boolean;
    };
    
    reportOutput?: {
      totalPositions: number;
      generatedAt?: Date;
      outputLocation?: string;
    };
  }
  export type WorkflowItem = PositionReportWorkflow;