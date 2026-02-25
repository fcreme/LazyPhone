import apiClient from './client';
import type { Issue, IssueComment } from '../types/github';
import { PAGE_SIZE } from '../utils/constants';

export async function getIssues(owner: string, repo: string, state = 'open', page = 1): Promise<Issue[]> {
  const { data } = await apiClient.get<Issue[]>(`/repos/${owner}/${repo}/issues`, {
    params: { state, page, per_page: PAGE_SIZE, sort: 'updated', direction: 'desc' },
  });
  return data.filter((issue) => !issue.pull_request);
}

export async function getIssue(owner: string, repo: string, number: number): Promise<Issue> {
  const { data } = await apiClient.get<Issue>(`/repos/${owner}/${repo}/issues/${number}`);
  return data;
}

export async function getIssueComments(owner: string, repo: string, number: number, page = 1): Promise<IssueComment[]> {
  const { data } = await apiClient.get<IssueComment[]>(`/repos/${owner}/${repo}/issues/${number}/comments`, {
    params: { page, per_page: PAGE_SIZE },
  });
  return data;
}

export async function createIssue(owner: string, repo: string, title: string, body: string, labels?: string[]): Promise<Issue> {
  const { data } = await apiClient.post<Issue>(`/repos/${owner}/${repo}/issues`, {
    title, body, labels,
  });
  return data;
}

export async function createComment(owner: string, repo: string, number: number, body: string): Promise<IssueComment> {
  const { data } = await apiClient.post<IssueComment>(`/repos/${owner}/${repo}/issues/${number}/comments`, { body });
  return data;
}

export async function updateIssueState(owner: string, repo: string, number: number, state: 'open' | 'closed'): Promise<Issue> {
  const { data } = await apiClient.patch<Issue>(`/repos/${owner}/${repo}/issues/${number}`, { state });
  return data;
}
