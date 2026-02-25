import { useState, useEffect, useCallback, useRef } from 'react';
import { CACHE_TTL } from '../utils/constants';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const cache = new Map<string, CacheEntry<unknown>>();

interface UseGitHubQueryResult<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  fetchMore: () => Promise<void>;
  hasMore: boolean;
}

export function useGitHubQuery<T>(
  key: string,
  fetcher: (page: number) => Promise<T[]>,
  options?: { enabled?: boolean; paginated?: boolean }
): UseGitHubQueryResult<T[]> {
  const [data, setData] = useState<T[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const enabled = options?.enabled ?? true;
  const paginated = options?.paginated ?? false;
  const fetchingRef = useRef(false);

  const fetchData = useCallback(async (pageNum = 1, append = false) => {
    if (fetchingRef.current) return;
    fetchingRef.current = true;

    const cacheKey = `${key}:${pageNum}`;
    const cached = cache.get(cacheKey) as CacheEntry<T[]> | undefined;

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      setData((prev) => append && prev ? [...prev, ...cached.data] : cached.data);
      setIsLoading(false);
      fetchingRef.current = false;
      return;
    }

    try {
      setError(null);
      if (!append) setIsLoading(true);
      const result = await fetcher(pageNum);
      cache.set(cacheKey, { data: result, timestamp: Date.now() });
      setData((prev) => append && prev ? [...prev, ...result] : result);
      setHasMore(result.length > 0);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred';
      setError(message);
    } finally {
      setIsLoading(false);
      fetchingRef.current = false;
    }
  }, [key, fetcher]);

  useEffect(() => {
    if (enabled) {
      fetchData(1);
    }
  }, [enabled, fetchData]);

  const refetch = useCallback(async () => {
    cache.delete(`${key}:1`);
    setPage(1);
    setHasMore(true);
    await fetchData(1);
  }, [key, fetchData]);

  const fetchMore = useCallback(async () => {
    if (!paginated || !hasMore || isLoading) return;
    const nextPage = page + 1;
    setPage(nextPage);
    await fetchData(nextPage, true);
  }, [paginated, hasMore, isLoading, page, fetchData]);

  return { data, isLoading, error, refetch, fetchMore, hasMore };
}

export function useSingleQuery<T>(
  key: string,
  fetcher: () => Promise<T>,
  options?: { enabled?: boolean }
) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const enabled = options?.enabled ?? true;

  const fetchData = useCallback(async () => {
    const cached = cache.get(key) as CacheEntry<T> | undefined;
    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      setData(cached.data);
      setIsLoading(false);
      return;
    }

    try {
      setError(null);
      setIsLoading(true);
      const result = await fetcher();
      cache.set(key, { data: result, timestamp: Date.now() });
      setData(result);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'An error occurred';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [key, fetcher]);

  useEffect(() => {
    if (enabled) {
      fetchData();
    }
  }, [enabled, fetchData]);

  const refetch = useCallback(async () => {
    cache.delete(key);
    await fetchData();
  }, [key, fetchData]);

  return { data, isLoading, error, refetch };
}

export function invalidateCache(keyPrefix: string) {
  for (const key of cache.keys()) {
    if (key.startsWith(keyPrefix)) {
      cache.delete(key);
    }
  }
}
