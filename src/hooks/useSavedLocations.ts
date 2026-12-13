import { useEffect, useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { savedLocationsReducer, type Action } from '../reducers/savedLocationsReducer';
import type { SavedLocation, Units } from '../types';
import type { WeatherResponse } from './useWeather';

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

export const useSavedLocations = () => {
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'saved_locations',
    [],
  );
  const [refetchTarget, setRefetchTarget] = useState<{
    location: SavedLocation;
    timestamp: number;
  } | null>(null);

  const dispatch = useCallback(
    (action: Action) => {
      setSavedLocations((prev) => savedLocationsReducer(prev, action));
    },
    [setSavedLocations],
  );

  useEffect(() => {
    setSavedLocations((prev) =>
      prev.map((loc) => (loc.status === 'loading' ? { ...loc, status: 'idle' } : loc)),
    );
  }, [setSavedLocations]);

  const saveLocation = (weather: WeatherResponse, units: Units) => {
    const isDuplicate = savedLocations.some(
      (loc) => loc.latitude === weather.latitude && loc.longitude === weather.longitude,
    );
    if (isDuplicate) return;
    dispatch({
      type: 'ADD',
      payload: {
        id: crypto.randomUUID(),
        name: weather.cityName,
        latitude: weather.latitude,
        longitude: weather.longitude,
        units,
        status: 'idle',
        weather: { tempC: weather.tempC, code: weather.code, fetchedAt: weather.fetchedAt },
      },
    });
  };

  const removeLocation = (id: string) => dispatch({ type: 'REMOVE', payload: id });
  const refetchLocation = (location: SavedLocation) =>
    setRefetchTarget({ location, timestamp: Date.now() });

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

  return { savedLocations, saveLocation, removeLocation, refetchLocation };
};
