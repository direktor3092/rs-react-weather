import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CharacterDetail } from './CharacterDetail';
import type { Character } from '../api/types';

const mockFetch = vi.fn();

function mockResponse(body: unknown, init?: { ok?: boolean; status?: number }): Response {
  return {
    ok: init?.ok ?? true,
    status: init?.status ?? 200,
    json: () => Promise.resolve(body),
  } as Response;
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

function renderDetail(entry: string) {
  return render(
    <MemoryRouter initialEntries={[entry]}>
      <Routes>
        <Route path="/characters" element={<div>Characters list</div>} />
        <Route path="/characters/:id" element={<CharacterDetail />} />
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

describe('CharacterDetail success', () => {
  it('loads character and closes on button click', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse(mockCharacter));
    renderDetail('/characters/1?page=2&search=rick');

    expect(screen.getByText('Loading character...')).toBeInTheDocument();
    expect(await screen.findByText('Rick Sanchez')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /close/iu }));
    await waitFor(() => {
      expect(screen.getByTestId('location').textContent).toBe('/characters?page=2&search=rick');
    });
  });

  it('closes on Escape key', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse(mockCharacter));
    renderDetail('/characters/1?page=2');

    await screen.findByText('Rick Sanchez');
    fireEvent.keyDown(window, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.getByTestId('location').textContent).toBe('/characters?page=2');
    });
  });
});

describe('CharacterDetail errors', () => {
  it('shows invalid id message without fetching', () => {
    renderDetail('/characters/abc');

    expect(screen.getByText('Invalid character id.')).toBeInTheDocument();
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('shows API error message', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse({}, { ok: false, status: 404 }));
    renderDetail('/characters/999');

    expect(await screen.findByText('Character not found.')).toBeInTheDocument();
  });
});
