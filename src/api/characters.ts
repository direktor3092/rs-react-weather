import type { Character, CharactersResponse } from './types';

const API_BASE = 'https://rickandmortyapi.com/api';

export interface FetchCharactersParams {
  page: number;
  search?: string;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export async function fetchCharacters(
  { page, search }: FetchCharactersParams,
  signal?: AbortSignal,
): Promise<CharactersResponse> {
  const params = new URLSearchParams({ page: String(page) });
  const trimmed = search?.trim();
  if (trimmed) {
    params.set('name', trimmed);
  }

  const response = await fetch(`${API_BASE}/character?${params.toString()}`, { signal });

  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (response.status === 429) {
    throw new ApiError('Too many requests. Please wait a bit and try again.', 429);
  }

  if (!response.ok) {
    throw new ApiError(`Failed to fetch characters (${response.status})`, response.status);
  }

  return (await response.json()) as CharactersResponse;
}

export async function fetchCharacterById(id: number, signal?: AbortSignal): Promise<Character> {
  const response = await fetch(`${API_BASE}/character/${id}`, { signal });

  if (response.status === 404) {
    throw new ApiError('Character not found.', 404);
  }

  if (response.status === 429) {
    throw new ApiError('Too many requests. Please wait a bit and try again.', 429);
  }

  if (!response.ok) {
    throw new ApiError(`Failed to fetch character ${id} (${response.status})`, response.status);
  }

  return (await response.json()) as Character;
}
