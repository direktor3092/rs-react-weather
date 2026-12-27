import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CartFooter } from './CartFooter';

describe('CartFooter', () => {
  it('renders total and calls onClear when clicked', () => {
    const onClear = vi.fn();
    render(<CartFooter totalCents={10995} onClear={onClear} />);

    expect(screen.getByText('$109.95')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /clear cart/iu }));
    expect(onClear).toHaveBeenCalledTimes(1);
  });
});
