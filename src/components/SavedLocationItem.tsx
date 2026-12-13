import type { SavedLocation } from '../types';

interface SavedLocationItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onRefetch: (location: SavedLocation) => void;
}

export const SavedLocationItem = ({ location, onRemove, onRefetch }: SavedLocationItemProps) => {
  const unitSymbol = location.units === 'metric' ? '°C' : '°F';

  const displayTemp = location.weather
    ? location.units === 'imperial'
      ? (location.weather.tempC * 9) / 5 + 32
      : location.weather.tempC
    : null;

  return (
    <li className="saved-item">
      <div className="saved-item-info">
        <strong>{location.name}</strong> <span>({unitSymbol})</span>
        {location.status === 'loading' && (
          <span style={{ fontSize: '12px', color: '#666' }}>Updating...</span>
        )}
        {location.status === 'error' && (
          <span style={{ color: 'red', fontSize: '12px' }}>{location.error}</span>
        )}
        {displayTemp !== null && location.status !== 'loading' && (
          <span style={{ color: '#6c63ff', fontWeight: 'bold' }}>
            Temp: {Math.round(displayTemp)} {unitSymbol}
          </span>
        )}
      </div>
      <div className="saved-item-actions">
        <button
          className="btn-refresh"
          onClick={() => onRefetch(location)}
          disabled={location.status === 'loading'}
        >
          Refresh
        </button>
        <button className="btn-remove" onClick={() => onRemove(location.id)}>
          Remove
        </button>
      </div>
    </li>
  );
};
