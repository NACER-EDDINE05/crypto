import { useState, useCallback } from 'react';

interface UseApiOptions {
  baseUrl?: string;
}

/**
 * useApi - Custom hook for making API calls with loading and error states
 * 
 * Usage:
 * const { data, loading, error, request } = useApi();
 * const data = await request('/endpoint', 'GET');
 */
export function useApi(options: UseApiOptions = {}) {
  const baseUrl = options.baseUrl || 'http://localhost:8080';
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);

  const request = useCallback(
    async (endpoint: string, method: string = 'GET', body?: any) => {
      try {
        setLoading(true);
        setError(null);

        const url = `${baseUrl}${endpoint}`;
        const options: RequestInit = {
          method,
          headers: {
            'Content-Type': 'application/json',
          },
        };

        if (body) {
          options.body = JSON.stringify(body);
        }

        const response = await fetch(url, options);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const responseData = await response.json();
        setData(responseData);
        return responseData;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Unknown error';
        setError(errorMessage);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [baseUrl]
  );

  return { data, loading, error, request };
}
