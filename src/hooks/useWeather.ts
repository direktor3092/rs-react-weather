import { useState, useEffect } from 'react';
import type { Units } from '../types';

export interface WeatherData {
  temperature: number;
  weatherCode: number;
  cityName: string;
  latitude: number;
  longitude: number;
}

async function fetchWeatherData(city: string, units: Units, signal: AbortSignal) {
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`,
    { signal },
  );
  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error('City not found');
  }

  const { latitude, longitude, name } = geoData.results[0];
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code&temperature_unit=${units === 'metric' ? 'celsius' : 'fahrenheit'}`;

  const weatherResponse = await fetch(weatherUrl, { signal });
  const weatherData = await weatherResponse.json();

  return {
    temperature: weatherData.current.temperature_2m,
    weatherCode: weatherData.current.weather_code,
    cityName: name,
    latitude,
    longitude,
  };
}

export const useWeather = (city: string, units: Units) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prevCity, setPrevCity] = useState(city);

  if (city !== prevCity) {
    setPrevCity(city);
    setIsLoading(true);
    setError(null);
  }

  useEffect(() => {
    if (!city) return;

    const controller = new AbortController();

    fetchWeatherData(city, units, controller.signal)
      .then((data) => setWeather(data))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError('Failed to fetch weather data.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [city, units]);

  return { weather, isLoading, error };
};
