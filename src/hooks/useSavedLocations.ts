import { useEffect, useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { savedLocationsReducer, type Action } from '../reducers/savedLocationsReducer';
import type { SavedLocation, Units } from '../types';
import type { WeatherResponse } from './useWeather';

async function fetchUpdatedWeather(location: SavedLocation, signal: AbortSignal) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code&temperature_unit=${location.units === 'metric' ? 'celsius' : 'fahrenheit'}`;
  const response = await fetch(weatherUrl, { signal });
  if (!response.ok) throw new Error('Fetch failed');
  const data = await response.json();
  return {
    tempC: data.current.temperature_2m,
    code: data.current.weather_code,
    fetchedAt: Date.now(),
  };
}

function createSavedLocation(weather: WeatherResponse, units: Units): SavedLocation {
  return {
    id: crypto.randomUUID(),
    name: weather.cityName,
    latitude: weather.latitude,
    longitude: weather.longitude,
    units: units,
    status: 'idle',
    weather: { tempC: weather.tempC, code: weather.code, fetchedAt: weather.fetchedAt },
  };
}

export const useSavedLocations = () => {
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'saved_locations',
    [],
  );
  const [refetchTarget, setRefetchTarget] = useState<SavedLocation | null>(null);

  // Оборачиваем в useCallback, чтобы ссылка на функцию не менялась
  const dispatch = useCallback(
    (action: Action) => {
      setSavedLocations((prev) => savedLocationsReducer(prev, action));
    },
    [setSavedLocations],
  );

  const saveLocation = (weather: WeatherResponse, units: Units) => {
    const isDuplicate = savedLocations.some(
      (loc) => loc.name === weather.cityName && loc.units === units,
    );
    if (isDuplicate) return;
    dispatch({ type: 'ADD', payload: createSavedLocation(weather, units) });
  };

  const removeLocation = (id: string) => dispatch({ type: 'REMOVE', payload: id });
  const refetchLocation = (location: SavedLocation) => setRefetchTarget(location);

  useEffect(() => {
    if (!refetchTarget) return;
    const controller = new AbortController();
    dispatch({ type: 'FETCH_START', payload: refetchTarget.id });

    fetchUpdatedWeather(refetchTarget, controller.signal)
      .then((weather) =>
        dispatch({ type: 'FETCH_SUCCESS', payload: { id: refetchTarget.id, weather } }),
      )
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        dispatch({
          type: 'FETCH_ERROR',
          payload: { id: refetchTarget.id, error: 'Failed to update' },
        });
      })
      .finally(() => setRefetchTarget(null));

    return () => controller.abort();
  }, [refetchTarget, dispatch]);

  return { savedLocations, saveLocation, removeLocation, refetchLocation };
};
