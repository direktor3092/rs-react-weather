import type { SavedLocation, SearchParams } from '../types';
import type { WeatherData } from '../hooks/useWeather';
import { WeatherCard } from './WeatherCard';
import { SavedLocations } from './SavedLocations';
import { ErrorBoundary } from './ErrorBoundary';
import { TestErrorButton } from './TestErrorButton';

interface ResultsAreaProps {
  weather: WeatherData | null;
  isLoading: boolean;
  error: string | null;
  searchParams: SearchParams | null;
  onSave: () => void;
  savedLocations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (location: SavedLocation) => void;
}

export const ResultsArea = ({
  weather,
  isLoading,
  error,
  searchParams,
  onSave,
  savedLocations,
  onRemove,
  onRefetch,
}: ResultsAreaProps) => {
  return (
    <div id="results-area">
      <p>Saved locations: {savedLocations.length}</p>

      {isLoading && <p>Loading...</p>}
      {error && <p className="error-message">{error}</p>}

      {}
      {!isLoading && !error && !weather && <p>Search results will appear here...</p>}

      <ErrorBoundary>
        {!isLoading && !error && weather && searchParams && (
          <WeatherCard
            cityName={weather.cityName}
            temperature={weather.temperature}
            units={searchParams.units}
            onSave={onSave}
          />
        )}
        <TestErrorButton />
      </ErrorBoundary>

      <div className="saved-list">
        <SavedLocations locations={savedLocations} onRemove={onRemove} onRefetch={onRefetch} />
      </div>
    </div>
  );
};
