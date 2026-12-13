import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('should call onSearch with city and units when form is submitted', () => {
    const handleSearchMock = vi.fn();
    render(<SearchBar onSearch={handleSearchMock} />);

    const input = screen.getByPlaceholderText('Enter city name');
    const select = screen.getByRole('combobox');
    const button = screen.getByRole('button', { name: /search/iu });

    fireEvent.change(input, { target: { value: 'London' } });
    fireEvent.change(select, { target: { value: 'imperial' } });
    fireEvent.click(button);

    expect(handleSearchMock).toHaveBeenCalledTimes(1);
    expect(handleSearchMock).toHaveBeenCalledWith('London', 'imperial');
  });
});
