import type { Units } from '../types';

interface WeatherCardProps {
  cityName: string;
  temperature: number;
  units: Units;
  onSave: () => void;
}

export const WeatherCard = ({ cityName, temperature, units, onSave }: WeatherCardProps) => {
  const unitSymbol = units === 'metric' ? '°C' : '°F';

  return (
    <div className="weather-card">
      <h2>{cityName}</h2>
      <p className="weather-temp">
        {temperature} {unitSymbol}
      </p>
      <button onClick={onSave} className="save-btn">
        Save Location
      </button>
    </div>
  );
};
