import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Workflow, WorkflowResponse } from '../models/workflow.model';

@Injectable({
  providedIn: 'root'
})
export class WorkflowService {
  private apiUrl = `${environment.apiUrl}/workflows`;

  constructor(private http: HttpClient) { }

  getAllWorkflows(params?: {
    status?: string;
    category?: string;
    priority?: string;
    clientId?: string;
    page?: number;
    limit?: number;
  }): Observable<WorkflowResponse> {
    let httpParams = new HttpParams();
    
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key as keyof typeof params] !== undefined) {
          httpParams = httpParams.set(key, params[key as keyof typeof params]!.toString());
        }
      });
    }

    console.log('Making request to:', this.apiUrl);
    console.log('Environment API URL:', environment.apiUrl);
    
    return this.http.get<WorkflowResponse>(this.apiUrl, { params: httpParams });
  }

  getWorkflowById(workflowId: string): Observable<{ workflow: Workflow }> {
    return this.http.get<{ workflow: Workflow }>(`${this.apiUrl}/${workflowId}`);
  }

  createWorkflow(workflow: Partial<Workflow>): Observable<{ message: string; workflow: Workflow }> {
    return this.http.post<{ message: string; workflow: Workflow }>(this.apiUrl, workflow);
  }

  updateWorkflow(workflowId: string, updates: Partial<Workflow>): Observable<{ message: string; workflow: Workflow }> {
    return this.http.put<{ message: string; workflow: Workflow }>(`${this.apiUrl}/${workflowId}`, updates);
  }

  deleteWorkflow(workflowId: string): Observable<{ message: string; workflow: Workflow }> {
    return this.http.delete<{ message: string; workflow: Workflow }>(`${this.apiUrl}/${workflowId}`);
  }
}

