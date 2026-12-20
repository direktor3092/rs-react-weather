import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CharactersPage } from './CharactersPage';
import type { Character } from '../api/types';

const mockFetch = vi.fn();

function mockResponse(body: unknown, init?: { ok?: boolean; status?: number }): Response {
  return {
    ok: init?.ok ?? true,
    status: init?.status ?? 200,
    json: () => Promise.resolve(body),
  } as Response;
}

function makePayload(results: Character[], pages: number) {
  return {
    info: { count: results.length, pages, next: null, prev: null },
    results,
  };
}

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

function LocationProbe() {
  const loc = useLocation();
  return <div data-testid="location">{`${loc.pathname}${loc.search}`}</div>;
}

function renderPage(entry: string) {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/characters" element={<CharactersPage />} />
        <Route path="/characters/:id" element={<div>Detail</div>} />
      </Routes>
      <LocationProbe />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  mockFetch.mockReset();
  vi.stubGlobal('fetch', mockFetch);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('CharactersPage list', () => {
  it('loads list from URL and renders pagination', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse(makePayload([mockCharacter], 3)));
    renderPage('/characters?page=2&search=rick');

    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Page 2 of 3')).toBeInTheDocument();
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('page=2&name=rick'),
      expect.anything(),
    );
    expect(screen.getByTestId('location').textContent).toBe('/characters?page=2&search=rick');
  });

  it('shows loading while request is pending', () => {
    mockFetch.mockReturnValueOnce(new Promise(() => {}));
    renderPage('/characters?page=1');

    expect(screen.getByText('Loading characters...')).toBeInTheDocument();
  });
});

describe('CharactersPage pagination', () => {
  it('navigates to next page and refetches', async () => {
    mockFetch
      .mockResolvedValueOnce(mockResponse(makePayload([mockCharacter], 3)))
      .mockResolvedValueOnce(mockResponse(makePayload([], 3)));
    renderPage('/characters?page=2');

    await screen.findByText('Rick Sanchez');
    fireEvent.click(screen.getByRole('button', { name: /next/iu }));

    await waitFor(() => {
      expect(screen.getByTestId('location').textContent).toBe('/characters?page=3');
    });
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });
});

describe('CharactersPage search', () => {
  it('updates search and resets page to 1', async () => {
    mockFetch
      .mockResolvedValueOnce(mockResponse(makePayload([mockCharacter], 3)))
      .mockResolvedValueOnce(mockResponse(makePayload([], 1)));
    renderPage('/characters?page=2&search=rick');

    await screen.findByText('Rick Sanchez');
    fireEvent.change(screen.getByLabelText(/search characters/iu), {
      target: { value: 'morty' },
    });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    await waitFor(() => {
      expect(screen.getByTestId('location').textContent).toBe('/characters?page=1&search=morty');
    });
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining('page=1&name=morty'),
      expect.anything(),
    );
  });
});

describe('CharactersPage URL normalization', () => {
  it.each([
    ['/characters', '/characters?page=1'],
    ['/characters?page=abc', '/characters?page=1'],
  ])('normalizes %s to ?page=1', async (entry, expected) => {
    mockFetch.mockResolvedValueOnce(mockResponse(makePayload([], 0)));
    renderPage(entry);

    await waitFor(() => {
      expect(screen.getByTestId('location').textContent).toBe(expected);
    });
    expect(mockFetch).toHaveBeenCalledWith(expect.stringContaining('page=1'), expect.anything());
  });
});

describe('CharactersPage states', () => {
  it('shows error message on API failure', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse({}, { ok: false, status: 500 }));
    renderPage('/characters?page=1');

    expect(await screen.findByText(/failed to fetch characters/iu)).toBeInTheDocument();
  });

  it('shows empty state when no characters', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse(makePayload([], 0)));
    renderPage('/characters?page=1');

    expect(await screen.findByText('No characters found.')).toBeInTheDocument();
  });
});
