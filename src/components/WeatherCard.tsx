import type { Units } from '../types';

interface WeatherCardProps {
  cityName: string;
  tempC: number;
  units: Units;
  onSave: () => void;
}

export const WeatherCard = ({ cityName, tempC, units, onSave }: WeatherCardProps) => {
  const unitSymbol = units === 'metric' ? '°C' : '°F';
  return (
    <div className="weather-card">
      <h2>{cityName}</h2>
      <p className="weather-temp">
        {tempC} {unitSymbol}
      </p>
      <button onClick={onSave} className="save-btn">
        Save Location
      </button>
    </div>
  );
};
