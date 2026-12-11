import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { useWeather } from './hooks/useWeather';
import { useSavedLocations } from './hooks/useSavedLocations';
import type { Units } from './types';
import { SavedLocations } from './components/SavedLocations';

interface SearchParams {
  city: string;
  units: Units;
}

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const { savedLocations, saveLocation, removeLocation } = useSavedLocations();

  const { weather, isLoading, error } = useWeather(
    searchParams?.city || '',
    searchParams?.units || 'metric',
  );

  const handleSearch = (city: string, units: Units) => {
    setSearchParams({ city, units });
  };

  const handleSave = () => {
    if (weather && searchParams) {
      saveLocation(weather, searchParams.units);
    }
  };

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />

      <div id="results-area">
        <p>Saved locations: {savedLocations.length}</p>

        {isLoading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {!isLoading && !error && weather && searchParams && (
          <WeatherCard
            cityName={weather.cityName}
            temperature={weather.temperature}
            units={searchParams.units}
            onSave={handleSave}
          />
        )}

        {!isLoading && !error && !weather && <p>Search results will appear here...</p>}
        <SavedLocations locations={savedLocations} onRemove={removeLocation} />
      </div>
    </main>
  );
}
