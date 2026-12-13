import { useEffect, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { savedLocationsReducer, type Action } from '../reducers/savedLocationsReducer';
import { useRefetch } from './useRefetch';
import type { SavedLocation, Units } from '../types';
import type { WeatherResponse } from './useWeather';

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

  const refetchLocation = useRefetch(dispatch);

  const saveLocation = (weather: WeatherResponse, units: Units) => {
    const isDuplicate = savedLocations.some(
      (loc) => loc.latitude === weather.latitude && loc.longitude === weather.longitude,
    );
    if (isDuplicate) return;
    dispatch({ type: 'ADD', payload: createSavedLocation(weather, units) });
  };

  const removeLocation = (id: string) => dispatch({ type: 'REMOVE', payload: id });

  return { savedLocations, saveLocation, removeLocation, refetchLocation };
};
