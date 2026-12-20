import { useEffect, useState } from 'react';
import { ApiError, fetchCharacters } from '../api/characters';
import type { Character, Info } from '../api/types';

export interface UseCharactersResult {
  characters: Character[];
  info: Info | null;
  isLoading: boolean;
  error: string | null;
}

export function useCharacters(page: number, search: string): UseCharactersResult {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [info, setInfo] = useState<Info | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchKey = `${page}|${search}`;
  const [prevFetchKey, setPrevFetchKey] = useState(fetchKey);

  if (fetchKey !== prevFetchKey) {
    setPrevFetchKey(fetchKey);
    setIsLoading(true);
    setError(null);
  }

  useEffect(() => {
    const controller = new AbortController();

    fetchCharacters({ page, search }, controller.signal)
      .then((data) => {
        setCharacters(data.results);
        setInfo(data.info);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(
          err instanceof ApiError ? err.message : 'Failed to load characters. Please try again.',
        );
        setCharacters([]);
        setInfo(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [page, search]);

  return { characters, info, isLoading, error };
}
