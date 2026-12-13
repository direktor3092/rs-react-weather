import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { WeatherCard } from './WeatherCard';

describe('WeatherCard', () => {
  it('should render city name, temperature and handle save click', () => {
    const handleSaveMock = vi.fn();
    render(<WeatherCard cityName="London" tempC={20} units="metric" onSave={handleSaveMock} />);

    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText(/20 °C/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /save location/iu }));
    expect(handleSaveMock).toHaveBeenCalledTimes(1);
  });
});
