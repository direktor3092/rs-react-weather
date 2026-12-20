import { renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useCharacters } from './useCharacters';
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

function createListPayload(results: Character[], pages: number) {
  return {
    info: { count: results.length, pages, next: null, prev: null },
    results,
  };
}

beforeEach(() => {
  mockFetch.mockReset();
  vi.stubGlobal('fetch', mockFetch);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useCharacters', () => {
  it('loads characters and info', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse(createListPayload([mockCharacter], 1)));

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.characters).toHaveLength(1);
      expect(result.current.info?.pages).toBe(1);
    });
  });

  it('sets error on failure', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse({}, { ok: false, status: 500 }));

    const { result } = renderHook(() => useCharacters(1, ''));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeTruthy();
      expect(result.current.characters).toHaveLength(0);
    });
  });

  it('refetches when page/search change', async () => {
    mockFetch
      .mockResolvedValueOnce(mockResponse(createListPayload([mockCharacter], 2)))
      .mockResolvedValueOnce(mockResponse(createListPayload([], 2)));

    const { result, rerender } = renderHook(({ page, search }) => useCharacters(page, search), {
      initialProps: { page: 1, search: '' },
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    rerender({ page: 2, search: 'rick' });

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
      expect(mockFetch).toHaveBeenCalledTimes(2);
    });
  });
});
