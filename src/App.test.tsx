import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

const mockFetch = vi.fn();

function mockResponse(body: unknown): Response {
  return {
    ok: true,
    status: 200,
    json: () => Promise.resolve(body),
  } as Response;
}

beforeEach(() => {
  mockFetch.mockReset();
  vi.stubGlobal('fetch', mockFetch);
  mockFetch.mockResolvedValue(
    mockResponse({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    }),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  it('renders layout and redirects to catalog', async () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: /character catalog/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();

    await waitFor(() => expect(mockFetch).toHaveBeenCalled());
  });
});
