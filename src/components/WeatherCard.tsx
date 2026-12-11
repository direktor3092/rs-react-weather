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
    <div style={{ border: '1px solid gray', padding: '16px', marginTop: '16px' }}>
      <h2>{cityName}</h2>
      <p>
        Temperature: {temperature} {unitSymbol}
      </p>
      <button onClick={onSave} style={{ marginTop: '8px' }}>
        Save Location
      </button>
    </div>
  );
};
