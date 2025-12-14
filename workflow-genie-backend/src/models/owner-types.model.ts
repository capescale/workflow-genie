import { ResponsibleOwnerType } from "./workflow.enums";

export interface StaffMember {
    type: ResponsibleOwnerType.STAFF_MEMBER;
    employeeId: string;
    name: string;
    email: string;
    department?: string;
  }
  
  export interface AutomatedPipe {
    type: ResponsibleOwnerType.AUTOMATED_PIPE;
    pipeId: string;
    pipeName: string;
    systemName: string;
  }
  
  export interface AutomationProcess {
    type: ResponsibleOwnerType.AUTOMATION_PROCESS;
    processId: string;
    processName: string;
    version?: string;
  }
  
  export interface AIAgent {
    type: ResponsibleOwnerType.AI_AGENT;
    agentId: string;
    agentName: string;
    modelVersion?: string;
    capabilities: string[];
  }
  
  export type ResponsibleOwner = StaffMember | AutomatedPipe | AutomationProcess | AIAgent;
  