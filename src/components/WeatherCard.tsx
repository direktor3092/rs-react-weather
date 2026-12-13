import type { Units } from '../types';

interface WeatherCardProps {
  cityName: string;
  tempC: number;
  units: Units;
  onSave: () => void;
}

export const WeatherCard = ({ cityName, tempC, units, onSave }: WeatherCardProps) => {
  const displayTemp = units === 'imperial' ? (tempC * 9) / 5 + 32 : tempC;
  const unitSymbol = units === 'metric' ? '°C' : '°F';

  return (
    <div className="weather-card">
      <h2>{cityName}</h2>
      <p className="weather-temp">
        {Math.round(displayTemp)} {unitSymbol}
      </p>
      <button onClick={onSave} className="save-btn">
        Save Location
      </button>
    </div>
  );
};
