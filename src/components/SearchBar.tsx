import { useState } from 'react';
import type { Units } from '../types';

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
        aria-label="City name"
      />
      <select
        className="search-select"
        value={units}
        onChange={(e) => setUnits(e.target.value as Units)}
        aria-label="Units"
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
