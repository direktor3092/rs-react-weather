import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CartFlyout } from './CartFlyout';
import { useCartStore } from '../store/cartStore';

beforeEach(() => {
  useCartStore.setState({ items: [] });
  window.localStorage.clear();
});

describe('CartFlyout: empty', () => {
  it('shows empty message', () => {
    render(<CartFlyout onClose={vi.fn()} />);
    expect(screen.getByText(/your cart is empty/iu)).toBeInTheDocument();
  });
});

describe('CartFlyout: close handlers', () => {
  beforeEach(() => {
    useCartStore.getState().addItem({ id: 1, title: 'Alpha', price: 1000 });
  });

  it('calls onClose on Close button', () => {
    const onClose = vi.fn();
    render(<CartFlyout onClose={onClose} />);

    fireEvent.click(screen.getByRole('button', { name: /^close$/iu }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose on backdrop', () => {
    const onClose = vi.fn();
    render(<CartFlyout onClose={onClose} />);

    fireEvent.click(screen.getByRole('button', { name: /close cart/iu }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose on Escape key', () => {
    const onClose = vi.fn();
    render(<CartFlyout onClose={onClose} />);

    const panel = screen.getByRole('complementary', { name: /shopping cart/iu });
    fireEvent.keyDown(panel, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});

describe('CartFlyout: items', () => {
  beforeEach(() => {
    useCartStore.getState().addItem({ id: 1, title: 'Alpha', price: 1000 });
    useCartStore.getState().addItem({ id: 2, title: 'Beta', price: 2500 });
  });

  it('renders items and total', () => {
    render(<CartFlyout onClose={vi.fn()} />);

    expect(screen.getByText('Alpha')).toBeInTheDocument();
    expect(screen.getByText('Beta')).toBeInTheDocument();
    expect(screen.getByText('$35.00')).toBeInTheDocument();
  });

  it('removes item on Remove click', () => {
    render(<CartFlyout onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /remove alpha from cart/iu }));

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0].productId).toBe(2);
  });

  it('clears cart on Clear cart click', () => {
    render(<CartFlyout onClose={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: /clear cart/iu }));

    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
