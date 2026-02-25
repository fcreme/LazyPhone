import apiClient from './client';
import type { Branch } from '../types/github';

export async function getBranches(owner: string, repo: string, page = 1): Promise<Branch[]> {
  const { data } = await apiClient.get<Branch[]>(`/repos/${owner}/${repo}/branches`, {
    params: { page, per_page: 100 },
  });
  return data;
}

export async function getBranch(owner: string, repo: string, branch: string): Promise<Branch> {
  const { data } = await apiClient.get<Branch>(`/repos/${owner}/${repo}/branches/${branch}`);
  return data;
}

export async function createBranch(owner: string, repo: string, branchName: string, sha: string): Promise<void> {
  await apiClient.post(`/repos/${owner}/${repo}/git/refs`, {
    ref: `refs/heads/${branchName}`,
    sha,
  });
}

export async function deleteBranch(owner: string, repo: string, branch: string): Promise<void> {
  await apiClient.delete(`/repos/${owner}/${repo}/git/refs/heads/${branch}`);
}
