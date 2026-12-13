import { useLocalStorage } from './useLocalStorage';
import { savedLocationsReducer, type Action } from '../reducers/savedLocationsReducer';
import type { SavedLocation, Units } from '../types';
import type { WeatherData } from './useWeather';

async function fetchUpdatedWeather(location: SavedLocation) {
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,weather_code&temperature_unit=${location.units === 'metric' ? 'celsius' : 'fahrenheit'}`;
  const response = await fetch(weatherUrl);
  const data = await response.json();

  return {
    temperature: data.current.temperature_2m,
    weatherCode: data.current.weather_code,
  };
}

function createSavedLocation(weather: WeatherData, units: Units): SavedLocation {
  return {
    id: crypto.randomUUID(),
    name: weather.cityName,
    latitude: weather.latitude,
    longitude: weather.longitude,
    units: units,
    status: 'idle',
    weather: {
      temperature: weather.temperature,
      weatherCode: weather.weatherCode,
    },
  };
}

export const useSavedLocations = () => {
  const [savedLocations, setSavedLocations] = useLocalStorage<SavedLocation[]>(
    'saved_locations',
    [],
  );

  const dispatch = (action: Action) => {
    setSavedLocations((prev) => savedLocationsReducer(prev, action));
  };

  const saveLocation = (weather: WeatherData, units: Units) => {
    const isDuplicate = savedLocations.some(
      (loc) => loc.name === weather.cityName && loc.units === units,
    );

    if (isDuplicate) return;

    dispatch({ type: 'ADD', payload: createSavedLocation(weather, units) });
  };

  const removeLocation = (id: string) => {
    dispatch({ type: 'REMOVE', payload: id });
  };

  const refetchLocation = async (location: SavedLocation) => {
    dispatch({ type: 'FETCH_START', payload: location.id });

    try {
      const weather = await fetchUpdatedWeather(location);
      dispatch({ type: 'FETCH_SUCCESS', payload: { id: location.id, weather } });
    } catch {
      dispatch({ type: 'FETCH_ERROR', payload: { id: location.id, error: 'Failed to update' } });
    }
  };

  return { savedLocations, saveLocation, removeLocation, refetchLocation };
};
