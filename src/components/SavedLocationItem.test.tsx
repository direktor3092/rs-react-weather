import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SavedLocationItem } from './SavedLocationItem';
import type { SavedLocation } from '../types';

describe('SavedLocationItem', () => {
  const mockLocation: SavedLocation = {
    id: '1',
    name: 'Paris',
    latitude: 48.8,
    longitude: 2.3,
    units: 'imperial',
    status: 'success',
    weather: { tempC: 20, code: 0, fetchedAt: 123 },
  };

  it('should render location and handle remove/refetch', () => {
    const onRemoveMock = vi.fn();
    const onRefetchMock = vi.fn();

    render(
      <SavedLocationItem
        location={mockLocation}
        onRemove={onRemoveMock}
        onRefetch={onRefetchMock}
      />,
    );

    expect(screen.getByText('Paris')).toBeInTheDocument();
    expect(screen.getByText(/68 °F/u)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /remove/iu }));
    expect(onRemoveMock).toHaveBeenCalledWith('1');

    fireEvent.click(screen.getByRole('button', { name: /refresh/iu }));
    expect(onRefetchMock).toHaveBeenCalledWith(mockLocation);
  });
});
