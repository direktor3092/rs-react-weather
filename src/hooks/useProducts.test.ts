import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useProducts } from './useProducts';
import { useProductsStore } from '../store/productsStore';
import type { Product } from '../types/shop';

const mockFetch = vi.fn();

function mockResponse(body: unknown, init?: { ok?: boolean; status?: number }): Response {
  return {
    ok: init?.ok ?? true,
    status: init?.status ?? 200,
    json: () => Promise.resolve(body),
  } as Response;
}

const mockProduct: Product = {
  id: 1,
  title: 'Alpha',
  price: 10,
  description: 'd',
  category: 'c',
  image: 'i',
};

beforeEach(() => {
  mockFetch.mockReset();
  vi.stubGlobal('fetch', mockFetch);
  useProductsStore.setState({ items: [] });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('useProducts: success and http error', () => {
  it('loads products into store', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse([mockProduct]));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeNull();
    expect(useProductsStore.getState().items).toHaveLength(1);
  });

  it('sets error on failed fetch', async () => {
    mockFetch.mockResolvedValueOnce(mockResponse({}, { ok: false, status: 500 }));

    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeTruthy();
  });
});

describe('useProducts: error variants', () => {
  it('ignores AbortError', async () => {
    const abortErr = Object.assign(new Error('aborted'), { name: 'AbortError' });
    mockFetch.mockRejectedValueOnce(abortErr);

    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeNull();
  });

  it('uses generic message for non-Error rejection', async () => {
    mockFetch.mockRejectedValueOnce('not an error');

    const { result } = renderHook(() => useProducts());

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBe('Failed to load products.');
  });
});

describe('useProducts: retry and unmount', () => {
  it('retries on retry() after failure', async () => {
    mockFetch
      .mockResolvedValueOnce(mockResponse({}, { ok: false, status: 500 }))
      .mockResolvedValueOnce(mockResponse([mockProduct]));

    const { result } = renderHook(() => useProducts());
    await waitFor(() => expect(result.current.error).toBeTruthy());

    act(() => {
      result.current.retry();
    });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.error).toBeNull();
    expect(useProductsStore.getState().items).toHaveLength(1);
  });

  it('aborts pending request on unmount', () => {
    mockFetch.mockReturnValueOnce(new Promise(() => {}));

    const { unmount } = renderHook(() => useProducts());
    unmount();
  });
});
