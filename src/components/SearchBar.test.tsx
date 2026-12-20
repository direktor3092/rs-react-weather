import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SearchBar } from './SearchBar';

describe('SearchBar', () => {
  it('submits trimmed value', () => {
    const onSearch = vi.fn();
    render(<SearchBar initialValue="" onSearch={onSearch} />);

    fireEvent.change(screen.getByLabelText(/search characters/iu), {
      target: { value: '  rick  ' },
    });
    fireEvent.click(screen.getByRole('button', { name: /search/iu }));

    expect(onSearch).toHaveBeenCalledWith('rick');
  });

  it('shows initial value', () => {
    render(<SearchBar initialValue="morty" onSearch={vi.fn()} />);
    expect(screen.getByLabelText(/search characters/iu)).toHaveValue('morty');
  });
});
