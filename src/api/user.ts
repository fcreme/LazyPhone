import apiClient from './client';
import type { GitHubUser } from '../types/github';

export async function getCurrentUser(): Promise<GitHubUser> {
  const { data } = await apiClient.get<GitHubUser>('/user');
  return data;
}

export async function getUserProfile(username: string): Promise<GitHubUser> {
  const { data } = await apiClient.get<GitHubUser>(`/users/${username}`);
  return data;
}
