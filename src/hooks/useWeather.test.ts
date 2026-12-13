import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useWeather } from './useWeather';

beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn());
});

describe('useWeather', () => {
  it('should not fetch if city is empty', () => {
    const { result } = renderHook(() => useWeather('', 'metric'));
    expect(result.current.weather).toBeNull();
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it('should fetch weather successfully', async () => {
    vi.mocked(globalThis.fetch)
      .mockResolvedValueOnce({
        json: () => Promise.resolve({ results: [{ latitude: 51, longitude: 0, name: 'London' }] }),
      } as Response)
      .mockResolvedValueOnce({
        json: () => Promise.resolve({ current: { temperature_2m: 20, weather_code: 0 } }),
      } as Response);

    const { result } = renderHook(() => useWeather('London', 'metric'));

    await waitFor(() => {
      expect(result.current.weather?.temperature).toBe(20);
      expect(result.current.isLoading).toBe(false);
      expect(result.current.error).toBeNull();
    });
  });

  it('should handle city not found error', async () => {
    vi.mocked(globalThis.fetch).mockResolvedValueOnce({
      json: () => Promise.resolve({ results: [] }),
    } as Response);

    const { result } = renderHook(() => useWeather('Unknown', 'metric'));

    await waitFor(() => {
      expect(result.current.error).toBe('Failed to fetch weather data.');
      expect(result.current.isLoading).toBe(false);
    });
  });
});
