import type { SavedLocation } from '../types';

interface SavedLocationItemProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onRefetch: (location: SavedLocation) => void;
}

export const SavedLocationItem = ({ location, onRemove, onRefetch }: SavedLocationItemProps) => {
  const unitSymbol = location.units === 'metric' ? '°C' : '°F';

  return (
    <li className="saved-item">
      <div className="saved-item-info">
        <strong>{location.name}</strong>
        <span>({unitSymbol})</span>

        {location.status === 'loading' && (
          <span style={{ fontSize: '12px', color: '#666' }}>Updating...</span>
        )}

        {location.status === 'error' && (
          <span style={{ color: 'red', fontSize: '12px' }}>{location.error}</span>
        )}

        {}
        {location.weather && location.status !== 'loading' && (
          <span style={{ color: '#6c63ff', fontWeight: 'bold' }}>
            Temp: {location.weather.temperature} {unitSymbol}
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
