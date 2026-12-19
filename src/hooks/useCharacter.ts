import { useEffect, useState } from 'react';
import { ApiError, fetchCharacterById } from '../api/characters';
import type { Character } from '../api/types';

export interface UseCharacterResult {
  character: Character | null;
  isLoading: boolean;
  error: string | null;
}

export function useCharacter(id: number | null): UseCharacterResult {
  const [character, setCharacter] = useState<Character | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prevId, setPrevId] = useState<number | null>(id);

  if (id !== prevId) {
    setPrevId(id);
    setIsLoading(id !== null);
    setError(null);
    if (id === null) setCharacter(null);
  }

  useEffect(() => {
    if (id === null) return;

    const controller = new AbortController();

    fetchCharacterById(id, controller.signal)
      .then((data) => setCharacter(data))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(
          err instanceof ApiError ? err.message : 'Failed to load character. Please try again.',
        );
        setCharacter(null);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  return { character, isLoading, error };
}
