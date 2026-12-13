import { useState } from 'react';

export type Units = 'metric' | 'imperial';

interface SearchBarProps {
  onSearch: (city: string, units: Units) => void;
}

export const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [city, setCity] = useState('');
  const [units, setUnits] = useState<Units>('metric');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!city.trim()) return;

    onSearch(city.trim(), units);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        className="search-input"
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city name"
      />
      <select
        className="search-select"
        value={units}
        onChange={(e) => setUnits(e.target.value as Units)}
      >
        <option value="metric">Metric (°C)</option>
        <option value="imperial">Imperial (°F)</option>
      </select>
      <button className="search-btn" type="submit">
        Search
      </button>
    </form>
  );
};
