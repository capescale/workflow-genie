import { BaseWorkflowItem } from "./base-workflow-item.model";
import { Trade } from "./trade.model";
import { WorkflowCategory } from "./workflow.enums";

export interface TradeBookingWorkflow extends BaseWorkflowItem {
    category: WorkflowCategory.TRADE_BOOKING;
    
    tradeDetails: Trade;
    
    validationResults?: {
      preTradeChecks: boolean;
      limitChecks: boolean;
      complianceChecks: boolean;
      creditChecks: boolean;
    };
    
    bookingReference?: string; // Generated after successful booking
  }

  export type WorkflowItem = TradeBookingWorkflow;
  