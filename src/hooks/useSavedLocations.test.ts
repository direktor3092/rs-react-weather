import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useSavedLocations } from './useSavedLocations';

const mockWeather = {
  cityName: 'London',
  temperature: 20,
  weatherCode: 0,
  latitude: 51,
  longitude: 0,
};

beforeEach(() => {
  window.localStorage.clear();
  vi.stubGlobal('fetch', vi.fn());
});

describe('useSavedLocations', () => {
  it('should add a new location', () => {
    const { result } = renderHook(() => useSavedLocations());
    act(() => {
      result.current.saveLocation(mockWeather, 'metric');
    });
    expect(result.current.savedLocations).toHaveLength(1);
    expect(result.current.savedLocations[0].name).toBe('London');
  });

  it('should remove a location', () => {
    const { result } = renderHook(() => useSavedLocations());
    act(() => {
      result.current.saveLocation(mockWeather, 'metric');
    });

    const id = result.current.savedLocations[0].id;
    act(() => {
      result.current.removeLocation(id);
    });
    expect(result.current.savedLocations).toHaveLength(0);
  });

  it('should refetch weather data', async () => {
    const { result } = renderHook(() => useSavedLocations());
    act(() => {
      result.current.saveLocation(mockWeather, 'metric');
    });
    const location = result.current.savedLocations[0];

    vi.mocked(globalThis.fetch).mockResolvedValueOnce({
      json: () => Promise.resolve({ current: { temperature_2m: 25, weather_code: 1 } }),
    } as Response);

    await act(async () => {
      await result.current.refetchLocation(location);
    });

    expect(result.current.savedLocations[0].status).toBe('success');
    expect(result.current.savedLocations[0].weather?.temperature).toBe(25);
  });
});
