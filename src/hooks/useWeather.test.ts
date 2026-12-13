import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useWeather } from './useWeather';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn());
});

describe('useWeather', () => {
  it('should not fetch if searchParams is null', () => {
    const { result } = renderHook(() => useWeather(null));
    expect(result.current.weather).toBeNull();
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it('should fetch weather successfully', async () => {
    vi.mocked(globalThis.fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ results: [{ latitude: 51, longitude: 0, name: 'London' }] }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: () => Promise.resolve({ current: { temperature_2m: 20, weather_code: 0 } }),
      } as Response);

    const searchParams = { city: 'London', units: 'metric' as const, timestamp: 1 };
    const { result } = renderHook(() => useWeather(searchParams));

    await waitFor(() => {
      expect(result.current.weather?.tempC).toBe(20);
      expect(result.current.isLoading).toBe(false);
    });
  });

  it('should handle city not found error', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({ results: [] }),
    } as Response);

    const searchParams = { city: 'Unknown', units: 'metric' as const, timestamp: 1 };
    const { result } = renderHook(() => useWeather(searchParams));

    await waitFor(() => {
      expect(result.current.error).toBe('City not found. Please check the name.');
      expect(result.current.isLoading).toBe(false);
    });
  });
});
