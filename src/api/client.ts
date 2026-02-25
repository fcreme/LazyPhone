import axios from 'axios';
import { GITHUB_API_URL, RATE_LIMIT_WARNING_THRESHOLD } from '../utils/constants';

const apiClient = axios.create({
  baseURL: GITHUB_API_URL,
  headers: {
    Accept: 'application/vnd.github.v3+json',
  },
});

let authToken: string | null = null;

export function setAuthToken(token: string | null) {
  authToken = token;
}

apiClient.interceptors.request.use((config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    const remaining = response.headers['x-ratelimit-remaining'];
    if (remaining && parseInt(remaining, 10) < RATE_LIMIT_WARNING_THRESHOLD) {
      console.warn(`GitHub API rate limit warning: ${remaining} requests remaining`);
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      authToken = null;
    }
    return Promise.reject(error);
  }
);

export default apiClient;
