import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProductCard } from './ProductCard';
import { useCartStore } from '../store/cartStore';
import type { Product } from '../types/shop';

const product: Product = {
  id: 7,
  title: 'Test Backpack',
  price: 109.95,
  description: 'desc',
  category: 'cat',
  image: 'https://example.com/img.png',
};

beforeEach(() => {
  useCartStore.setState({ items: [] });
  window.localStorage.clear();
});

describe('ProductCard: cart', () => {
  it('adds product with price in cents', () => {
    render(<ProductCard product={product} />);

    fireEvent.click(screen.getByRole('button', { name: /add test backpack to cart/iu }));

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0]).toEqual({
      productId: 7,
      title: 'Test Backpack',
      price: 10995,
      quantity: 1,
      image: product.image,
    });
  });

  it('shows In cart badge when product is in cart', () => {
    useCartStore.getState().addItem({ id: 7, title: 'Test Backpack', price: 10995 });
    render(<ProductCard product={product} />);

    expect(screen.getByText(/in cart: 1/iu)).toBeInTheDocument();
  });

  it('does not show In cart badge when not in cart', () => {
    render(<ProductCard product={product} />);

    expect(screen.queryByText(/in cart:/iu)).not.toBeInTheDocument();
  });
});

describe('ProductCard: image', () => {
  it('marks image as loaded on load', () => {
    render(<ProductCard product={product} />);
    const img = screen.getByAltText('Test Backpack');

    fireEvent.load(img);

    expect(img).toHaveClass('is-loaded');
  });

  it('shows fallback placeholder when image fails', () => {
    render(<ProductCard product={product} />);
    fireEvent.error(screen.getByAltText('Test Backpack'));

    expect(screen.getByLabelText('Test Backpack')).toHaveTextContent('T');
  });
});
