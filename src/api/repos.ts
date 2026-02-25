import apiClient from './client';
import type { Repository } from '../types/github';
import { PAGE_SIZE } from '../utils/constants';

export async function getUserRepos(page = 1, sort = 'updated'): Promise<Repository[]> {
  const { data } = await apiClient.get<Repository[]>('/user/repos', {
    params: { page, per_page: PAGE_SIZE, sort, direction: 'desc', type: 'all' },
  });
  return data;
}

export async function getRepo(owner: string, name: string): Promise<Repository> {
  const { data } = await apiClient.get<Repository>(`/repos/${owner}/${name}`);
  return data;
}

export async function searchRepos(query: string, page = 1): Promise<{ items: Repository[]; total_count: number }> {
  const { data } = await apiClient.get('/search/repositories', {
    params: { q: query, page, per_page: PAGE_SIZE },
  });
  return data;
}
