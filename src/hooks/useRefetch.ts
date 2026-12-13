import { useEffect, useState } from 'react';
import type { SavedLocation } from '../types';
import type { Action } from '../reducers/savedLocationsReducer';

async function fetchUpdatedWeather(location: SavedLocation, signal: AbortSignal) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code&temperature_unit=celsius`;
  const response = await fetch(weatherUrl, { signal });
  if (!response.ok) throw new Error('Fetch failed');
  const data = await response.json();
  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}

export const useRefetch = (dispatch: (action: Action) => void) => {
  const [refetchTarget, setRefetchTarget] = useState<{
    location: SavedLocation;
    timestamp: number;
  } | null>(null);

  useEffect(() => {
    if (!refetchTarget) return;
    const controller = new AbortController();
    const { location } = refetchTarget;

    dispatch({ type: 'FETCH_START', payload: location.id });

    fetchUpdatedWeather(location, controller.signal)
      .then((weather) => dispatch({ type: 'FETCH_SUCCESS', payload: { id: location.id, weather } }))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') {
          dispatch({ type: 'FETCH_ABORT', payload: location.id });
          return;
        }
        dispatch({ type: 'FETCH_ERROR', payload: { id: location.id, error: 'Failed to update' } });
      });

    return () => controller.abort();
  }, [refetchTarget, dispatch]);

  return (location: SavedLocation) => setRefetchTarget({ location, timestamp: Date.now() });
};
