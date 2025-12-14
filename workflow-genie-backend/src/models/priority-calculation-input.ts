import { ClientInfo } from "./client-info.model";
import { WorkflowCategory, WorkflowPriority } from "./workflow.enums";

export interface PriorityCalculationInput {
    category: WorkflowCategory;
    clientTier: ClientInfo['clientTier'];
    isManual: boolean;
    urgencyIndicators?: {
      isEndOfDay?: boolean;
      isRegulatoryDeadline?: boolean;
      clientEscalated?: boolean;
    };
  }
  
  export function calculatePriority(input: PriorityCalculationInput): WorkflowPriority {
    // Critical priority
    if (input.urgencyIndicators?.isRegulatoryDeadline || 
        input.urgencyIndicators?.clientEscalated) {
      return WorkflowPriority.CRITICAL;
    }
    
    // High priority
    if (input.clientTier === 'TIER_1' && input.isManual) {
      return WorkflowPriority.HIGH;
    }
    
    if (input.urgencyIndicators?.isEndOfDay) {
      return WorkflowPriority.HIGH;
    }
    
    // Normal priority
    if (input.clientTier === 'TIER_1' || 
        (input.clientTier === 'TIER_2' && input.isManual)) {
      return WorkflowPriority.NORMAL;
    }
    
    // Low priority
    return WorkflowPriority.LOW;
  }
  