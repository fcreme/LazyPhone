import apiClient from './client';
import type { PullRequest, IssueComment, CommitFile } from '../types/github';
import { PAGE_SIZE } from '../utils/constants';

export async function getPullRequests(owner: string, repo: string, state = 'open', page = 1): Promise<PullRequest[]> {
  const { data } = await apiClient.get<PullRequest[]>(`/repos/${owner}/${repo}/pulls`, {
    params: { state, page, per_page: PAGE_SIZE, sort: 'updated', direction: 'desc' },
  });
  return data;
}

export async function getPullRequest(owner: string, repo: string, number: number): Promise<PullRequest> {
  const { data } = await apiClient.get<PullRequest>(`/repos/${owner}/${repo}/pulls/${number}`);
  return data;
}

export async function getPullRequestFiles(owner: string, repo: string, number: number): Promise<CommitFile[]> {
  const { data } = await apiClient.get<CommitFile[]>(`/repos/${owner}/${repo}/pulls/${number}/files`);
  return data;
}

export async function getPullRequestComments(owner: string, repo: string, number: number, page = 1): Promise<IssueComment[]> {
  const { data } = await apiClient.get<IssueComment[]>(`/repos/${owner}/${repo}/issues/${number}/comments`, {
    params: { page, per_page: PAGE_SIZE },
  });
  return data;
}

export async function createPullRequest(owner: string, repo: string, title: string, body: string, head: string, base: string): Promise<PullRequest> {
  const { data } = await apiClient.post<PullRequest>(`/repos/${owner}/${repo}/pulls`, {
    title, body, head, base,
  });
  return data;
}

export async function mergePullRequest(owner: string, repo: string, number: number, mergeMethod: 'merge' | 'squash' | 'rebase' = 'merge'): Promise<void> {
  await apiClient.put(`/repos/${owner}/${repo}/pulls/${number}/merge`, {
    merge_method: mergeMethod,
  });
}
