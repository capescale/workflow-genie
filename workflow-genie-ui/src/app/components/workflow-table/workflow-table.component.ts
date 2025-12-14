import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { WorkflowService } from '../../services/workflow.service';
import { Workflow } from '../../models/workflow.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-workflow-table',
  templateUrl: './workflow-table.component.html',
  styleUrls: ['./workflow-table.component.scss']
})
export class WorkflowTableComponent implements OnInit, AfterViewInit {
  displayedColumns: string[] = [
    'workflowId',
    'externalReferenceId',
    'category',
    'client',
    'priority',
    'status',
    'owner',
    'ownerType',
    'assignedTo',
    'receivedAt',
    'expectedCompletion',
    'actualCompletion',
    'isManual',
    'requiresReview',
    'actions'
  ];

  dataSource = new MatTableDataSource<Workflow>([]);
  @ViewChild(MatSort) sort!: MatSort;
  loading = false;
  totalItems = 0;
  pageSize = 50;
  currentPage = 1;

  constructor(
    private workflowService: WorkflowService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.setupCustomSorting();
    this.loadWorkflows();
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  setupCustomSorting(): void {
    this.dataSource.sortingDataAccessor = (item: Workflow, property: string) => {
      switch (property) {
        case 'client.clientName':
          return item.client.clientName;
        case 'sla.expectedCompletionTime':
          return new Date(item.sla.expectedCompletionTime).getTime();
        case 'sla.actualCompletionTime':
          return item.sla.actualCompletionTime ? new Date(item.sla.actualCompletionTime).getTime() : 0;
        default:
          return (item as any)[property];
      }
    };
  }

  loadWorkflows(): void {
    this.loading = true;
    console.log('Loading workflows...');
    this.workflowService.getAllWorkflows({
      page: this.currentPage,
      limit: this.pageSize
    }).subscribe({
      next: (response) => {
        console.log('Workflows loaded successfully:', response);
        this.dataSource.data = response.workflows;
        if (this.sort) {
          this.dataSource.sort = this.sort;
        }
        this.totalItems = response.pagination.total;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading workflows:', error);
        console.error('Error details:', {
          message: error.message,
          status: error.status,
          statusText: error.statusText,
          url: error.url
        });
        this.snackBar.open(`Error loading workflows: ${error.message || 'Connection failed'}`, 'Close', {
          duration: 5000
        });
        this.loading = false;
      }
    });
  }

  onStatusChange(workflow: Workflow, newStatus: string): void {
    this.workflowService.updateWorkflow(workflow.workflowId, {
      status: newStatus,
      updatedBy: 'User'
    } as any).subscribe({
      next: () => {
        this.snackBar.open('Workflow status updated', 'Close', {
          duration: 2000
        });
        this.loadWorkflows();
      },
      error: (error) => {
        console.error('Error updating workflow:', error);
        this.snackBar.open('Error updating workflow status', 'Close', {
          duration: 3000
        });
      }
    });
  }

  onDelete(workflow: Workflow): void {
    if (confirm(`Are you sure you want to delete workflow ${workflow.workflowId}?`)) {
      this.workflowService.deleteWorkflow(workflow.workflowId).subscribe({
        next: () => {
          this.snackBar.open('Workflow deleted successfully', 'Close', {
            duration: 2000
          });
          this.loadWorkflows();
        },
        error: (error) => {
          console.error('Error deleting workflow:', error);
          this.snackBar.open('Error deleting workflow', 'Close', {
            duration: 3000
          });
        }
      });
    }
  }

  onRefresh(): void {
    this.loadWorkflows();
  }

  getStatusClass(status: string): string {
    const statusLower = status.toLowerCase().replace('_', '-');
    return `status-${statusLower}`;
  }

  getPriorityClass(priority: string): string {
    return `priority-${priority.toLowerCase()}`;
  }

  getOwnerName(owner: Workflow['responsibleOwner']): string {
    if (owner.type === 'STAFF_MEMBER') {
      return owner['name'] || 'N/A';
    } else if (owner.type === 'AUTOMATED_PIPE') {
      return owner['pipeName'] || owner['systemName'] || 'N/A';
    } else if (owner.type === 'AUTOMATION_PROCESS') {
      return owner['processName'] || 'N/A';
    } else if (owner.type === 'AI_AGENT') {
      return owner['agentName'] || 'N/A';
    }
    return 'N/A';
  }

  getOwnerType(owner: Workflow['responsibleOwner']): string {
    return owner.type.replace('_', ' ');
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}

