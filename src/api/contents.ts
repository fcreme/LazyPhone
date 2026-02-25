import apiClient from './client';
import type { ContentItem } from '../types/github';

export async function getContents(owner: string, repo: string, path = '', ref?: string): Promise<ContentItem[]> {
  const { data } = await apiClient.get(`/repos/${owner}/${repo}/contents/${path}`, {
    params: ref ? { ref } : undefined,
  });
  return Array.isArray(data) ? data : [data];
}

export async function getFileContent(owner: string, repo: string, path: string, ref?: string): Promise<ContentItem> {
  const { data } = await apiClient.get<ContentItem>(`/repos/${owner}/${repo}/contents/${path}`, {
    params: ref ? { ref } : undefined,
  });
  return data;
}

export function decodeContent(content: string): string {
  return atob(content.replace(/\n/g, ''));
}
