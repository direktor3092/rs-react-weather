import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ProductsPage } from './ProductsPage';
import { useProductsStore } from '../store/productsStore';
import * as useProductsModule from '../hooks/useProducts';
import type { Product } from '../types/shop';

vi.mock('../hooks/useProducts');

const mockProduct: Product = {
  id: 1,
  title: 'Alpha',
  price: 10,
  description: 'd',
  category: 'c',
  image: 'i',
};

beforeEach(() => {
  useProductsStore.setState({ items: [] });
  vi.mocked(useProductsModule.useProducts).mockReset();
  vi.mocked(useProductsModule.useProducts).mockReturnValue({
    isLoading: false,
    error: null,
    retry: vi.fn(),
  });
});

describe('ProductsPage: loading', () => {
  it('shows skeleton while loading', () => {
    vi.mocked(useProductsModule.useProducts).mockReturnValue({
      isLoading: true,
      error: null,
      retry: vi.fn(),
    });

    render(<ProductsPage />);
    expect(screen.getByText(/loading products/iu)).toBeInTheDocument();
  });
});

describe('ProductsPage: error', () => {
  it('shows message and calls retry on Try again', () => {
    const retry = vi.fn();
    vi.mocked(useProductsModule.useProducts).mockReturnValue({
      isLoading: false,
      error: 'Failed',
      retry,
    });

    render(<ProductsPage />);
    expect(screen.getByText('Failed')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /try again/iu }));
    expect(retry).toHaveBeenCalledTimes(1);
  });
});

describe('ProductsPage: empty', () => {
  it('shows empty state when no products', () => {
    render(<ProductsPage />);
    expect(screen.getByText(/no products found/iu)).toBeInTheDocument();
  });
});

describe('ProductsPage: list', () => {
  it('renders product grid when data present', () => {
    useProductsStore.setState({ items: [mockProduct] });

    render(<ProductsPage />);
    expect(screen.getByText('Alpha')).toBeInTheDocument();
  });
});
