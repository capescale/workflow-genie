import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectDatabase } from '../config/database';
import {
  WorkflowItem,
  TradeBookingWorkflow,
  TradeUpdateWorkflow,
  TradeAllocationWorkflow,
  PortfolioReportWorkflow,
  PositionReportWorkflow,
  ReconciliationWorkflow,
} from '../models/workflow.schema';
import { Trade } from '../models/trade.schema';
import {
  WorkflowCategory,
  WorkflowPriority,
  WorkflowStatus,
  ResponsibleOwnerType,
} from '../models/workflow.enums';

// Load environment variables
dotenv.config();

// Helper function to generate workflow ID
const generateWorkflowId = (): string => {
  return `WF-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
};

// Helper function to add hours to date
const addHours = (date: Date, hours: number): Date => {
  const result = new Date(date);
  result.setHours(result.getHours() + hours);
  return result;
};

const seedWorkflows = async (): Promise<void> => {
  try {
    // Connect to database
    await connectDatabase();

    // Clear existing workflows
    await WorkflowItem.deleteMany({});
    console.log('🗑️  Cleared existing workflows');

    // Define 5 clients
    const clients = [
      {
        clientId: 'CLI-001',
        clientName: 'Goldman Sachs Asset Management',
        clientTier: 'TIER_1' as const,
        accountManager: 'Sarah Johnson',
        region: 'Americas',
      },
      {
        clientId: 'CLI-002',
        clientName: 'BlackRock Institutional',
        clientTier: 'TIER_1' as const,
        accountManager: 'Michael Chen',
        region: 'Americas',
      },
      {
        clientId: 'CLI-003',
        clientName: 'Vanguard Group',
        clientTier: 'TIER_1' as const,
        accountManager: 'Emily Rodriguez',
        region: 'Americas',
      },
      {
        clientId: 'CLI-004',
        clientName: 'HSBC Global Asset Management',
        clientTier: 'TIER_2' as const,
        accountManager: 'David Thompson',
        region: 'EMEA',
      },
      {
        clientId: 'CLI-005',
        clientName: 'Nomura Securities',
        clientTier: 'TIER_2' as const,
        accountManager: 'Lisa Wang',
        region: 'APAC',
      },
    ];

    // Define 3 staff members
    const staffMembers = [
      {
        type: ResponsibleOwnerType.STAFF_MEMBER,
        employeeId: 'EMP-001',
        name: 'James Anderson',
        email: 'james.anderson@bank.com',
        department: 'Trade Operations',
      },
      {
        type: ResponsibleOwnerType.STAFF_MEMBER,
        employeeId: 'EMP-002',
        name: 'Maria Garcia',
        email: 'maria.garcia@bank.com',
        department: 'Middle Office',
      },
      {
        type: ResponsibleOwnerType.STAFF_MEMBER,
        employeeId: 'EMP-003',
        name: 'Robert Kim',
        email: 'robert.kim@bank.com',
        department: 'Reconciliation',
      },
    ];

    // Define 3 automated pipes
    const automatedPipes = [
      {
        type: ResponsibleOwnerType.AUTOMATED_PIPE,
        pipeId: 'PIPE-FIX',
        pipeName: 'FIX Protocol Gateway',
        systemName: 'FIX',
      },
      {
        type: ResponsibleOwnerType.AUTOMATED_PIPE,
        pipeId: 'PIPE-MW',
        pipeName: 'Marketwire Integration',
        systemName: 'Marketwire',
      },
      {
        type: ResponsibleOwnerType.AUTOMATED_PIPE,
        pipeId: 'PIPE-BBG',
        pipeName: 'Bloomberg Terminal Feed',
        systemName: 'Bloomberg',
      },
    ];

    // Define 5 automation processes
    const automationProcesses = [
      {
        type: ResponsibleOwnerType.AUTOMATION_PROCESS,
        processId: 'AUTO-001',
        processName: 'Auto Trade Validator',
        version: '2.1.0',
      },
      {
        type: ResponsibleOwnerType.AUTOMATION_PROCESS,
        processId: 'AUTO-002',
        processName: 'Portfolio Report Generator',
        version: '1.5.2',
      },
      {
        type: ResponsibleOwnerType.AUTOMATION_PROCESS,
        processId: 'AUTO-003',
        processName: 'Trade Allocation Engine',
        version: '3.0.1',
      },
      {
        type: ResponsibleOwnerType.AUTOMATION_PROCESS,
        processId: 'AUTO-004',
        processName: 'Reconciliation Matcher',
        version: '2.3.0',
      },
      {
        type: ResponsibleOwnerType.AUTOMATION_PROCESS,
        processId: 'AUTO-005',
        processName: 'Position Calculator',
        version: '1.8.5',
      },
    ];

    // Define 5 AI agents with AI pun names
    const aiAgents = [
      {
        type: ResponsibleOwnerType.AI_AGENT,
        agentId: 'AI-001',
        agentName: 'Aiden',
        modelVersion: 'GPT-4',
        capabilities: ['trade_validation', 'anomaly_detection'],
      },
      {
        type: ResponsibleOwnerType.AI_AGENT,
        agentId: 'AI-002',
        agentName: 'Aria',
        modelVersion: 'Claude-3',
        capabilities: ['report_generation', 'data_analysis'],
      },
      {
        type: ResponsibleOwnerType.AI_AGENT,
        agentId: 'AI-003',
        agentName: 'Avery',
        modelVersion: 'GPT-4',
        capabilities: ['allocation_optimization', 'risk_assessment'],
      },
      {
        type: ResponsibleOwnerType.AI_AGENT,
        agentId: 'AI-004',
        agentName: 'Ainsley',
        modelVersion: 'Claude-3',
        capabilities: ['reconciliation_matching', 'break_resolution'],
      },
      {
        type: ResponsibleOwnerType.AI_AGENT,
        agentId: 'AI-005',
        agentName: 'Alec',
        modelVersion: 'GPT-4',
        capabilities: ['trade_booking', 'compliance_checking'],
      },
    ];

    // Create workflows array
    const workflows: any[] = [];
    const now = new Date();

    // 1. Trade Booking Workflows (5 workflows)
    const tradeInstruments = ['AAPL', 'MSFT', 'GOOGL', 'TSLA', 'AMZN'];
    for (let i = 0; i < 5; i++) {
      const receivedAt = new Date(now.getTime() - (i * 2 * 60 * 60 * 1000)); // Staggered times
      const expectedCompletion = addHours(receivedAt, 2);
      const actualCompletion = i < 3 ? addHours(receivedAt, 1.5) : undefined; // First 3 completed
      
      const workflow = new TradeBookingWorkflow({
        workflowId: generateWorkflowId(),
        externalReferenceId: `EXT-TB-${i + 1}`,
        category: WorkflowCategory.TRADE_BOOKING,
        priority: i === 0 ? WorkflowPriority.CRITICAL : i === 1 ? WorkflowPriority.HIGH : WorkflowPriority.NORMAL,
        client: clients[i % clients.length],
        status: i < 3 ? WorkflowStatus.COMPLETED : i === 3 ? WorkflowStatus.IN_PROGRESS : WorkflowStatus.QUEUED,
        responsibleOwner: i === 0 ? automatedPipes[0] : i === 1 ? aiAgents[4] : i === 2 ? staffMembers[0] : i === 3 ? automationProcesses[0] : automatedPipes[1],
        assignedTo: i === 2 ? staffMembers[0].employeeId : undefined,
        receivedAt,
        sla: {
          expectedCompletionTime: expectedCompletion,
          actualCompletionTime: actualCompletion,
          escalationTime: addHours(receivedAt, 1),
        },
        isManual: i === 2,
        requiresReview: i === 0 || i === 1,
        auditTrail: [
          {
            timestamp: receivedAt,
            action: 'Workflow created',
            performedBy: 'System',
            newStatus: WorkflowStatus.RECEIVED,
          },
          ...(i < 3 ? [{
            timestamp: addHours(receivedAt, 0.5),
            action: 'Processing started',
            performedBy: 'System',
            previousStatus: WorkflowStatus.RECEIVED,
            newStatus: WorkflowStatus.IN_PROGRESS,
          }] : []),
          ...(i < 3 ? [{
            timestamp: actualCompletion,
            action: 'Workflow completed',
            performedBy: 'System',
            previousStatus: WorkflowStatus.IN_PROGRESS,
            newStatus: WorkflowStatus.COMPLETED,
          }] : []),
        ],
        tradeDetails: {
          tradeId: Math.floor(10000000 + Math.random() * 90000000).toString(),
          instrument: tradeInstruments[i],
          quantity: [100, 250, 500, 750, 1000][i],
          price: [150.25, 380.50, 142.75, 245.80, 185.30][i],
          proceeds: [15025, 95125, 71375, 184350, 185300][i],
          side: i % 2 === 0 ? 'BUY' : 'SELL',
          tradeDate: new Date(now.getTime() - (i * 24 * 60 * 60 * 1000)),
          settlementDate: new Date(now.getTime() - ((i - 2) * 24 * 60 * 60 * 1000)),
          currency: 'USD',
          counterparty: ['Goldman Sachs', 'Morgan Stanley', 'JPMorgan', 'Citigroup', 'Bank of America'][i],
          portfolio: ['Equity Growth Fund', 'Tech Sector Portfolio', 'Blue Chip Holdings', 'Global Equity', 'US Large Cap'][i],
          acquirer: ['Acme Trading Corp', 'Global Investments LLC', 'Premier Capital Management', 'Alpha Capital', 'Beta Investments'][i],
          trader: ['John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Williams', 'Charlie Brown'][i],
          status: i < 3 ? 'FO-CONFIRMED' : 'SIMULATED',
        },
        validationResults: {
          preTradeChecks: true,
          limitChecks: i !== 1,
          complianceChecks: true,
          creditChecks: i !== 2,
        },
        bookingReference: i < 3 ? `BR-${Date.now()}-${i}` : undefined,
      });
      workflows.push(workflow);
    }

    // 2. Trade Update Workflows (4 workflows)
    for (let i = 0; i < 4; i++) {
      const receivedAt = new Date(now.getTime() - ((i + 5) * 2 * 60 * 60 * 1000));
      const expectedCompletion = addHours(receivedAt, 1.5);
      const actualCompletion = i < 2 ? addHours(receivedAt, 1) : undefined;
      
      const workflow = new TradeUpdateWorkflow({
        workflowId: generateWorkflowId(),
        externalReferenceId: `EXT-TU-${i + 1}`,
        category: WorkflowCategory.TRADE_UPDATE,
        priority: i === 0 ? WorkflowPriority.HIGH : WorkflowPriority.NORMAL,
        client: clients[(i + 1) % clients.length],
        status: i < 2 ? WorkflowStatus.COMPLETED : i === 2 ? WorkflowStatus.PENDING_REVIEW : WorkflowStatus.IN_PROGRESS,
        responsibleOwner: i === 0 ? staffMembers[1] : i === 1 ? automationProcesses[1] : i === 2 ? aiAgents[0] : staffMembers[0],
        assignedTo: i === 0 || i === 3 ? staffMembers[i === 0 ? 1 : 0].employeeId : undefined,
        receivedAt,
        sla: {
          expectedCompletionTime: expectedCompletion,
          actualCompletionTime: actualCompletion,
          escalationTime: addHours(receivedAt, 0.75),
        },
        isManual: i === 0 || i === 2,
        requiresReview: true,
        auditTrail: [
          {
            timestamp: receivedAt,
            action: 'Update request received',
            performedBy: 'System',
            newStatus: WorkflowStatus.RECEIVED,
          },
        ],
        originalTradeId: ['12345678', '87654321', '45678901', '23456789'][i],
        updateType: ['PRICE', 'QUANTITY', 'SETTLEMENT_DATE', 'COUNTERPARTY'][i] as any,
        updates: [
          {
            field: ['price', 'quantity', 'settlementDate', 'counterparty'][i],
            oldValue: [150.25, 100, '2024-12-16', 'Goldman Sachs'][i],
            newValue: [152.50, 150, '2024-12-17', 'Morgan Stanley'][i],
            reason: 'Client request',
          },
        ],
        requiresApproval: i === 2,
        approver: i === 2 ? staffMembers[1].employeeId : undefined,
        approvalStatus: i === 2 ? 'PENDING' : i < 2 ? 'APPROVED' : undefined,
        impactAnalysis: {
          affectedPositions: [`POS-${i + 1}`],
          affectedReports: [`RPT-${i + 1}`],
          riskImpact: 'Low',
        },
      });
      workflows.push(workflow);
    }

    // 3. Trade Allocation Workflows (4 workflows)
    for (let i = 0; i < 4; i++) {
      const receivedAt = new Date(now.getTime() - ((i + 9) * 2 * 60 * 60 * 1000));
      const expectedCompletion = addHours(receivedAt, 3);
      const actualCompletion = i < 2 ? addHours(receivedAt, 2.5) : undefined;
      
      const workflow = new TradeAllocationWorkflow({
        workflowId: generateWorkflowId(),
        externalReferenceId: `EXT-TA-${i + 1}`,
        category: WorkflowCategory.TRADE_ALLOCATION,
        priority: WorkflowPriority.NORMAL,
        client: clients[(i + 2) % clients.length],
        status: i < 2 ? WorkflowStatus.COMPLETED : i === 2 ? WorkflowStatus.IN_PROGRESS : WorkflowStatus.QUEUED,
        responsibleOwner: i === 0 ? automationProcesses[2] : i === 1 ? aiAgents[2] : i === 2 ? staffMembers[1] : automatedPipes[2],
        assignedTo: i === 2 ? staffMembers[1].employeeId : undefined,
        receivedAt,
        sla: {
          expectedCompletionTime: expectedCompletion,
          actualCompletionTime: actualCompletion,
          escalationTime: addHours(receivedAt, 2),
        },
        isManual: i === 2,
        requiresReview: false,
        auditTrail: [
          {
            timestamp: receivedAt,
            action: 'Allocation request received',
            performedBy: 'System',
            newStatus: WorkflowStatus.RECEIVED,
          },
        ],
        blockTradeId: `BLK-${i + 1}`,
        allocations: [
          { accountId: `ACC-${i + 1}-1`, accountName: `Account ${i + 1}-1`, quantity: 200, percentage: 40 },
          { accountId: `ACC-${i + 1}-2`, accountName: `Account ${i + 1}-2`, quantity: 300, percentage: 60 },
        ],
        allocationMethod: i === 0 ? 'PRO_RATA' : i === 1 ? 'ALGORITHM' : i === 2 ? 'MANUAL' : 'CLIENT_SPECIFIED',
        totalQuantity: 500,
        allocatedQuantity: i < 2 ? 500 : 300,
        remainingQuantity: i < 2 ? 0 : 200,
        validationStatus: {
          quantityMatch: i < 2,
          accountEligibility: true,
          limitChecks: i !== 1,
        },
      });
      workflows.push(workflow);
    }

    // 4. Portfolio Report Workflows (4 workflows)
    for (let i = 0; i < 4; i++) {
      const receivedAt = new Date(now.getTime() - ((i + 13) * 2 * 60 * 60 * 1000));
      const expectedCompletion = addHours(receivedAt, 4);
      const actualCompletion = i < 2 ? addHours(receivedAt, 3.5) : undefined;
      
      const workflow = new PortfolioReportWorkflow({
        workflowId: generateWorkflowId(),
        externalReferenceId: `EXT-PR-${i + 1}`,
        category: WorkflowCategory.PORTFOLIO_REPORT,
        priority: i === 0 ? WorkflowPriority.HIGH : WorkflowPriority.NORMAL,
        client: clients[(i + 3) % clients.length],
        status: i < 2 ? WorkflowStatus.COMPLETED : i === 2 ? WorkflowStatus.IN_PROGRESS : WorkflowStatus.QUEUED,
        responsibleOwner: i === 0 ? automationProcesses[1] : i === 1 ? aiAgents[1] : i === 2 ? staffMembers[2] : automationProcesses[4],
        assignedTo: i === 2 ? staffMembers[2].employeeId : undefined,
        receivedAt,
        sla: {
          expectedCompletionTime: expectedCompletion,
          actualCompletionTime: actualCompletion,
          escalationTime: addHours(receivedAt, 3),
        },
        isManual: i === 2,
        requiresReview: false,
        auditTrail: [
          {
            timestamp: receivedAt,
            action: 'Report request received',
            performedBy: 'System',
            newStatus: WorkflowStatus.RECEIVED,
          },
        ],
        reportConfig: {
          portfolioIds: [`PORT-${i + 1}`],
          asOfDate: new Date(now.getTime() - (i * 24 * 60 * 60 * 1000)),
          reportType: ['HOLDINGS', 'PERFORMANCE', 'ATTRIBUTION', 'RISK'][i] as any,
          format: i % 2 === 0 ? 'PDF' : 'EXCEL',
          includeCashflows: i !== 1,
          includeUnrealized: i !== 2,
        },
        dataSourcesRequired: ['Market Data', 'Position Data', 'Pricing Data'],
        reportGeneration: i < 2 ? {
          started: addHours(receivedAt, 0.5),
          completed: actualCompletion,
          outputLocation: `/reports/portfolio-${i + 1}.pdf`,
          fileSize: [2048000, 3072000][i],
        } : undefined,
        deliveryMethod: i % 2 === 0 ? 'EMAIL' : 'SFTP',
        deliveryStatus: i < 2 ? 'SENT' : 'PENDING',
      });
      workflows.push(workflow);
    }

    // 5. Position Report Workflows (4 workflows)
    for (let i = 0; i < 4; i++) {
      const receivedAt = new Date(now.getTime() - ((i + 17) * 2 * 60 * 60 * 1000));
      const expectedCompletion = addHours(receivedAt, 2);
      const actualCompletion = i < 2 ? addHours(receivedAt, 1.5) : undefined;
      
      const workflow = new PositionReportWorkflow({
        workflowId: generateWorkflowId(),
        externalReferenceId: `EXT-POS-${i + 1}`,
        category: WorkflowCategory.POSITION_REPORT,
        priority: WorkflowPriority.NORMAL,
        client: clients[i % clients.length],
        status: i < 2 ? WorkflowStatus.COMPLETED : i === 2 ? WorkflowStatus.IN_PROGRESS : WorkflowStatus.QUEUED,
        responsibleOwner: i === 0 ? automationProcesses[4] : i === 1 ? aiAgents[1] : i === 2 ? staffMembers[2] : automatedPipes[0],
        assignedTo: i === 2 ? staffMembers[2].employeeId : undefined,
        receivedAt,
        sla: {
          expectedCompletionTime: expectedCompletion,
          actualCompletionTime: actualCompletion,
          escalationTime: addHours(receivedAt, 1.5),
        },
        isManual: i === 2,
        requiresReview: false,
        auditTrail: [
          {
            timestamp: receivedAt,
            action: 'Position report request received',
            performedBy: 'System',
            newStatus: WorkflowStatus.RECEIVED,
          },
        ],
        reportConfig: {
          accounts: [`ACC-${i + 1}`],
          instruments: ['AAPL', 'MSFT', 'GOOGL'],
          assetClasses: ['EQUITY'],
          asOfDate: new Date(now.getTime() - (i * 24 * 60 * 60 * 1000)),
          groupBy: ['INSTRUMENT', 'ASSET_CLASS', 'BOOK', 'COUNTERPARTY'][i] as any,
          includeIntraday: i !== 1,
        },
        calculationRequirements: {
          pnl: true,
          exposure: i !== 2,
          greeks: i === 0,
          var: i === 1,
        },
        reportOutput: i < 2 ? {
          totalPositions: [150, 200][i],
          generatedAt: actualCompletion,
          outputLocation: `/reports/position-${i + 1}.xlsx`,
        } : undefined,
      });
      workflows.push(workflow);
    }

    // 6. Reconciliation Workflows (4 workflows)
    for (let i = 0; i < 4; i++) {
      const receivedAt = new Date(now.getTime() - ((i + 21) * 2 * 60 * 60 * 1000));
      const expectedCompletion = addHours(receivedAt, 6);
      const actualCompletion = i < 2 ? addHours(receivedAt, 5.5) : undefined;
      
      const workflow = new ReconciliationWorkflow({
        workflowId: generateWorkflowId(),
        externalReferenceId: `EXT-REC-${i + 1}`,
        category: WorkflowCategory.RECONCILIATION,
        priority: i === 0 ? WorkflowPriority.CRITICAL : WorkflowPriority.NORMAL,
        client: clients[(i + 4) % clients.length],
        status: i < 2 ? WorkflowStatus.COMPLETED : i === 2 ? WorkflowStatus.IN_PROGRESS : WorkflowStatus.QUEUED,
        responsibleOwner: i === 0 ? staffMembers[2] : i === 1 ? automationProcesses[3] : i === 2 ? aiAgents[3] : automatedPipes[1],
        assignedTo: i === 0 || i === 2 ? staffMembers[2].employeeId : undefined,
        receivedAt,
        sla: {
          expectedCompletionTime: expectedCompletion,
          actualCompletionTime: actualCompletion,
          escalationTime: addHours(receivedAt, 5),
        },
        isManual: i === 0 || i === 2,
        requiresReview: i === 0,
        auditTrail: [
          {
            timestamp: receivedAt,
            action: 'Reconciliation request received',
            performedBy: 'System',
            newStatus: WorkflowStatus.RECEIVED,
          },
        ],
        reconciliationType: ['TRADE', 'POSITION', 'CASH', 'NAV'][i] as any,
        sources: {
          internal: {
            system: 'Internal Trading System',
            extractTime: receivedAt,
            recordCount: [1000, 2000, 1500, 3000][i],
          },
          external: {
            system: ['Custodian A', 'Custodian B', 'Prime Broker C', 'Custodian D'][i],
            extractTime: addHours(receivedAt, 0.5),
            recordCount: [1000, 2000, 1500, 3000][i],
          },
        },
        reconciliationRules: ['Match by Trade ID', 'Match by Quantity', 'Match by Price'],
        results: i < 2 ? {
          matchedRecords: [950, 1950][i],
          unmatchedInternal: [30, 25][i],
          unmatchedExternal: [20, 25][i],
          breaks: [
            {
              breakId: `BRK-${i + 1}-1`,
              type: 'Price Variance',
              description: 'Price difference exceeds tolerance',
              internalValue: 150.25,
              externalValue: 150.30,
              variance: 0.05,
              tolerance: 0.01,
              severity: 'LOW' as const,
            },
          ],
          executedAt: actualCompletion,
        } : undefined,
        requiresBreakResolution: i < 2 && i === 0,
      });
      workflows.push(workflow);
    }

    // Insert all workflows
    await WorkflowItem.insertMany(workflows);
    console.log(`✅ Seeded ${workflows.length} workflows successfully`);
    console.log(`   - ${workflows.filter(w => w.category === WorkflowCategory.TRADE_BOOKING).length} Trade Booking workflows`);
    console.log(`   - ${workflows.filter(w => w.category === WorkflowCategory.TRADE_UPDATE).length} Trade Update workflows`);
    console.log(`   - ${workflows.filter(w => w.category === WorkflowCategory.TRADE_ALLOCATION).length} Trade Allocation workflows`);
    console.log(`   - ${workflows.filter(w => w.category === WorkflowCategory.PORTFOLIO_REPORT).length} Portfolio Report workflows`);
    console.log(`   - ${workflows.filter(w => w.category === WorkflowCategory.POSITION_REPORT).length} Position Report workflows`);
    console.log(`   - ${workflows.filter(w => w.category === WorkflowCategory.RECONCILIATION).length} Reconciliation workflows`);
    console.log(`\n   Status distribution:`);
    console.log(`   - COMPLETED: ${workflows.filter(w => w.status === WorkflowStatus.COMPLETED).length}`);
    console.log(`   - IN_PROGRESS: ${workflows.filter(w => w.status === WorkflowStatus.IN_PROGRESS).length}`);
    console.log(`   - QUEUED: ${workflows.filter(w => w.status === WorkflowStatus.QUEUED).length}`);
    console.log(`   - PENDING_REVIEW: ${workflows.filter(w => w.status === WorkflowStatus.PENDING_REVIEW).length}`);

    // Close connection
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding workflows:', error);
    await mongoose.connection.close();
    process.exit(1);
  }
};

// Run seed function
seedWorkflows();

