import { BaseWorkflowItem } from "./base-workflow-item.model";
import { WorkflowCategory } from "./workflow.enums";

export interface PortfolioReportWorkflow extends BaseWorkflowItem {
    category: WorkflowCategory.PORTFOLIO_REPORT;
    
    reportConfig: {
      portfolioIds: string[];
      asOfDate: Date;
      reportType: 'HOLDINGS' | 'PERFORMANCE' | 'ATTRIBUTION' | 'RISK' | 'COMPREHENSIVE';
      format: 'PDF' | 'EXCEL' | 'CSV' | 'JSON';
      includeCashflows?: boolean;
      includeUnrealized?: boolean;
    };
    
    dataSourcesRequired: string[];
    
    reportGeneration?: {
      started?: Date;
      completed?: Date;
      outputLocation?: string;
      fileSize?: number;
    };
    
    deliveryMethod: 'EMAIL' | 'SFTP' | 'API' | 'PORTAL';
    deliveryStatus?: 'PENDING' | 'SENT' | 'FAILED';
  }
  export type WorkflowItem = PortfolioReportWorkflow;