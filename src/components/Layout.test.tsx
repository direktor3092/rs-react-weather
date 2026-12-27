import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { beforeEach, describe, expect, it } from 'vitest';
import { Layout } from './Layout';
import { ThemeProvider } from '../context/ThemeContext';
import { useCartStore } from '../store/cartStore';

beforeEach(() => {
  useCartStore.setState({ items: [] });
  window.localStorage.clear();
  delete document.documentElement.dataset.theme;
});

function renderLayout() {
  return render(
    <MemoryRouter>
      <ThemeProvider>
        <Layout>
          <div>page content</div>
        </Layout>
      </ThemeProvider>
    </MemoryRouter>,
  );
}

describe('Layout', () => {
  it('renders header, children and theme toggle', () => {
    renderLayout();

    expect(screen.getByRole('heading', { name: /mini-shop/iu })).toBeInTheDocument();
    expect(screen.getByText('page content')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /switch to/iu })).toBeInTheDocument();
  });

  it('shows cart count from store', () => {
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 100 });
    useCartStore.getState().addItem({ id: 1, title: 'A', price: 100 });
    renderLayout();

    expect(screen.getByRole('button', { name: /cart \(2\)/iu })).toBeInTheDocument();
  });
});

describe('Layout: cart flyout toggle', () => {
  it('opens and closes flyout via cart button', () => {
    renderLayout();
    const cartBtn = screen.getByRole('button', { name: /cart \(0\)/iu });

    expect(cartBtn).toHaveAttribute('aria-expanded', 'false');
    expect(
      screen.queryByRole('complementary', { name: /shopping cart/iu }),
    ).not.toBeInTheDocument();

    fireEvent.click(cartBtn);
    expect(cartBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('complementary', { name: /shopping cart/iu })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /close cart/iu }));
    expect(
      screen.queryByRole('complementary', { name: /shopping cart/iu }),
    ).not.toBeInTheDocument();
  });
});
