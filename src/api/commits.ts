import apiClient from './client';
import type { Commit } from '../types/github';
import { PAGE_SIZE } from '../utils/constants';

export async function getCommits(owner: string, repo: string, branch?: string, page = 1): Promise<Commit[]> {
  const { data } = await apiClient.get<Commit[]>(`/repos/${owner}/${repo}/commits`, {
    params: { sha: branch, page, per_page: PAGE_SIZE },
  });
  return data;
}

export async function getCommit(owner: string, repo: string, sha: string): Promise<Commit> {
  const { data } = await apiClient.get<Commit>(`/repos/${owner}/${repo}/commits/${sha}`);
  return data;
}

export async function compareCommits(owner: string, repo: string, base: string, head: string) {
  const { data } = await apiClient.get(`/repos/${owner}/${repo}/compare/${base}...${head}`);
  return data;
}
