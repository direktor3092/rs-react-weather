import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';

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
  mockFetch.mockResolvedValue(mockResponse([]));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('App', () => {
  it('renders products page heading', async () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /products/iu })).toBeInTheDocument();
    await waitFor(() => expect(mockFetch).toHaveBeenCalled());
  });
});
