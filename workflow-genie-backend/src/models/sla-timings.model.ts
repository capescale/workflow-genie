export interface SLATimings {
    expectedCompletionTime: Date;
    actualCompletionTime?: Date;
    slaBreachTime?: Date; // When SLA will be breached
    escalationTime?: Date; // When to escalate if not completed
  }
  