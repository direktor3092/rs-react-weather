import type { SavedLocation } from '../types';
import { SavedLocationItem } from './SavedLocationItem';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefetch: (location: SavedLocation) => void;
}

export const SavedLocations = ({ locations, onRemove, onRefetch }: SavedLocationsProps) => {
  if (locations.length === 0) {
    return <p>No saved locations yet.</p>;
  }

  return (
    <div style={{ marginTop: '20px' }}>
      <h2>Saved Locations</h2>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {locations.map((loc) => (
          <SavedLocationItem
            key={loc.id}
            location={loc}
            onRemove={onRemove}
            onRefetch={onRefetch}
          />
        ))}
      </ul>
    </div>
  );
};
