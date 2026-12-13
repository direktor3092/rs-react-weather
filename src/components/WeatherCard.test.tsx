import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { WeatherCard } from './WeatherCard';

describe('WeatherCard', () => {
  it('should render city name, temperature and handle save click', () => {
    const handleSaveMock = vi.fn();

    render(
      <WeatherCard cityName="London" temperature={20} units="metric" onSave={handleSaveMock} />,
    );

    expect(screen.getByText('London')).toBeInTheDocument();
    expect(screen.getByText(/20 °C/u)).toBeInTheDocument();

    const saveButton = screen.getByRole('button', { name: /save location/iu });
    fireEvent.click(saveButton);

    expect(handleSaveMock).toHaveBeenCalledTimes(1);
  });
});
