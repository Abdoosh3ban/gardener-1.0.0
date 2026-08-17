import { useCallback, useEffect, useState } from 'react';

export const useFetch = <T,>(request: () => Promise<T>, immediate = true) => {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const execute = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await request();
      setData(result);
      return result;
    } catch (caughtError) {
      const message = caughtError instanceof Error ? caughtError.message : 'Something went wrong.';
      setError(message);
      throw caughtError;
    } finally {
      setIsLoading(false);
    }
  }, [request]);

  useEffect(() => {
    if (immediate) {
      void execute();
    }
  }, [execute, immediate]);

  return { data, error, isLoading, execute };
};
