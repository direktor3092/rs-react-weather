import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCharacter } from './useCharacter';
import type { Character } from '../api/types';

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel', url: '' },
  image: '',
  episode: [],
  url: '',
  created: '',
};

const mockFetch = vi.fn();

function mockResponse(body: unknown, init?: { ok?: boolean; status?: number }): Response {
  return {
    ok: init?.ok ?? true,
    status: init?.status ?? 200,
    json: () => Promise.resolve(body),
  } as Response;
}

beforeEach(() => {
  mockFetch.mockReset();
  vi.stubGlobal('fetch', mockFetch);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useCharacter', () => {
  it('does not fetch when id is null', () => {
    const { result } = renderHook(() => useCharacter(null));

    expect(result.current.character).toBeNull();
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('loads character by id', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse(mockCharacter));

    const { result } = renderHook(() => useCharacter(1));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.character?.name).toBe('Rick Sanchez');
    });
  });

  it('sets error on 404', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse({}, { ok: false, status: 404 }));

    const { result } = renderHook(() => useCharacter(999));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBe('Character not found.');
    });
  });
});
