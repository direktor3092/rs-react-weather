import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CartItemRow } from './CartItemRow';
import type { CartItem } from '../types/shop';

const item: CartItem = {
  productId: 42,
  title: 'Alpha',
  price: 1000,
  quantity: 2,
};

describe('CartItemRow', () => {
  it('renders item info and calls handlers', () => {
    const onUpdateQuantity = vi.fn();
    const onRemove = vi.fn();

    render(<CartItemRow item={item} onUpdateQuantity={onUpdateQuantity} onRemove={onRemove} />);

    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('$10.00')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /increase quantity of alpha/iu }));
    expect(onUpdateQuantity).toHaveBeenCalledWith(42, 3);

    fireEvent.click(screen.getByRole('button', { name: /decrease quantity of alpha/iu }));
    expect(onUpdateQuantity).toHaveBeenCalledWith(42, 1);

    fireEvent.click(screen.getByRole('button', { name: /remove alpha from cart/iu }));
    expect(onRemove).toHaveBeenCalledWith(42);
  });
  it('renders product image and handles loading error', () => {
    const image = 'https://example.com/product.png';

    render(<CartItemRow item={{ ...item, image }} onUpdateQuantity={vi.fn()} onRemove={vi.fn()} />);

    const thumbnail = screen.getByAltText('');
    expect(thumbnail).toHaveAttribute('src', image);

    fireEvent.error(thumbnail);

    expect(screen.queryByAltText('')).not.toBeInTheDocument();
  });
});
