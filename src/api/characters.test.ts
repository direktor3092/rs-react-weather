import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiError, fetchCharacterById, fetchCharacters } from './characters';
import type { Character } from './types';

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  status: 'Alive',
  species: 'Human',
  type: '',
  gender: 'Male',
  origin: { name: 'Earth', url: '' },
  location: { name: 'Citadel', url: '' },
  image: 'https://example.com/rick.jpg',
  episode: [],
  url: '',
  created: '',
};

function mockResponse(body: unknown, init?: { ok?: boolean; status?: number }): Response {
  return {
    ok: init?.ok ?? true,
    status: init?.status ?? 200,
    json: () => Promise.resolve(body),
  } as Response;
}

describe('fetchCharacters', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns data and sends page/search in query', async () => {
    const payload = {
      info: { count: 1, pages: 1, next: null, prev: null },
      results: [mockCharacter],
    };
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(mockResponse(payload));
    const controller = new AbortController();

    const result = await fetchCharacters({ page: 2, search: 'rick' }, controller.signal);

    expect(result).toEqual(payload);
    expect(globalThis.fetch).toHaveBeenCalledWith(expect.stringContaining('page=2&name=rick'), {
      signal: controller.signal,
    });
  });

  it('returns empty result on 404', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(
      mockResponse({ error: 'There is nothing here' }, { ok: false, status: 404 }),
    );

    const result = await fetchCharacters({ page: 1, search: 'nope' });

    expect(result).toEqual({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });
  });

  it('throws ApiError on 429', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(mockResponse({}, { ok: false, status: 429 }));

    await expect(fetchCharacters({ page: 1 })).rejects.toMatchObject({
      name: 'ApiError',
      status: 429,
    });
  });

  it('throws ApiError on server error', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(mockResponse({}, { ok: false, status: 500 }));

    await expect(fetchCharacters({ page: 1 })).rejects.toBeInstanceOf(ApiError);
  });
});

describe('fetchCharacterById', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns a character by id', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(mockResponse(mockCharacter));

    const result = await fetchCharacterById(1);

    expect(result).toEqual(mockCharacter);
    expect(globalThis.fetch).toHaveBeenCalledWith(expect.stringContaining('/character/1'), {
      signal: undefined,
    });
  });

  it('throws ApiError with 404 for unknown character', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(mockResponse({}, { ok: false, status: 404 }));

    await expect(fetchCharacterById(999)).rejects.toMatchObject({
      name: 'ApiError',
      status: 404,
      message: 'Character not found.',
    });
  });

  it('throws ApiError on 429', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce(mockResponse({}, { ok: false, status: 429 }));

    await expect(fetchCharacterById(1)).rejects.toMatchObject({
      name: 'ApiError',
      status: 429,
    });
  });
});
