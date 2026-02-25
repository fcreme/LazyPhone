import apiClient from './client';
import type { Workflow, WorkflowRun, WorkflowJob } from '../types/github';

export async function getWorkflows(owner: string, repo: string): Promise<{ workflows: Workflow[] }> {
  const { data } = await apiClient.get(`/repos/${owner}/${repo}/actions/workflows`);
  return data;
}

export async function getWorkflowRuns(owner: string, repo: string, workflowId?: number, page = 1): Promise<{ workflow_runs: WorkflowRun[] }> {
  const url = workflowId
    ? `/repos/${owner}/${repo}/actions/workflows/${workflowId}/runs`
    : `/repos/${owner}/${repo}/actions/runs`;
  const { data } = await apiClient.get(url, {
    params: { page, per_page: 20 },
  });
  return data;
}

export async function getWorkflowJobs(owner: string, repo: string, runId: number): Promise<{ jobs: WorkflowJob[] }> {
  const { data } = await apiClient.get(`/repos/${owner}/${repo}/actions/runs/${runId}/jobs`);
  return data;
}

export async function triggerWorkflow(owner: string, repo: string, workflowId: number, ref: string): Promise<void> {
  await apiClient.post(`/repos/${owner}/${repo}/actions/workflows/${workflowId}/dispatches`, { ref });
}

export async function getRunLogs(owner: string, repo: string, runId: number): Promise<string> {
  const { data } = await apiClient.get(`/repos/${owner}/${repo}/actions/runs/${runId}/logs`, {
    responseType: 'text',
  });
  return data;
}
