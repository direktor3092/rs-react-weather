import { useState, useEffect } from 'react';
import type { SearchParams } from '../types';

export interface WeatherResponse {
  tempC: number;
  code: number;
  fetchedAt: number;
  cityName: string;
  latitude: number;
  longitude: number;
}

async function fetchWeatherData(city: string, signal: AbortSignal) {
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
    { signal },
  );
  if (!geoResponse.ok) throw new Error('Network error');
  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) throw new Error('City not found');

  const { latitude, longitude, name } = geoData.results[0];
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=celsius`;
  const weatherResponse = await fetch(weatherUrl, { signal });
  if (!weatherResponse.ok) throw new Error('Weather fetch failed');
  const weatherData = await weatherResponse.json();

  return {
    tempC: weatherData.current.temperature_2m,
    code: weatherData.current.weather_code,
    fetchedAt: Date.now(),
    cityName: name,
    latitude,
    longitude,
  };
}

export const useWeather = (searchParams: SearchParams | null) => {
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prevSearch, setPrevSearch] = useState(searchParams);

  if (searchParams !== prevSearch) {
    setPrevSearch(searchParams);
    setIsLoading(true);
    setError(null);
  }

  useEffect(() => {
    if (!searchParams || !searchParams.city) return;
    const controller = new AbortController();

    fetchWeatherData(searchParams.city, controller.signal)
      .then((data) => setWeather(data))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;

        if (err instanceof Error && err.message === 'City not found') {
          setError('City not found. Please check the name.');
        } else {
          setError('Failed to fetch weather data.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [searchParams]);

  return { weather, isLoading, error };
};
