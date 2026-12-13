import { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { ResultsArea } from './components/ResultsArea';
import { useWeather } from './hooks/useWeather';
import { useSavedLocations } from './hooks/useSavedLocations';
import type { Units, SearchParams } from './types';
import './App.css';

export function App() {
  const [searchParams, setSearchParams] = useState<SearchParams | null>(null);
  const { savedLocations, saveLocation, removeLocation, refetchLocation } = useSavedLocations();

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
    <div className="app-container">
      <h1>Weather Dashboard</h1>
      <SearchBar onSearch={handleSearch} />
      <ResultsArea
        weather={weather}
        isLoading={isLoading}
        error={error}
        searchParams={searchParams}
        onSave={handleSave}
        savedLocations={savedLocations}
        onRemove={removeLocation}
        onRefetch={refetchLocation}
      />
    </div>
  );
}
