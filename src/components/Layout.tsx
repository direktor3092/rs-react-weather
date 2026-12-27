import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { NavLink } from 'react-router';
import { useCartStore, selectCartCount } from '../store/cartStore';
import { ThemeToggle } from './ThemeToggle';
import { CartFlyout } from './CartFlyout';

interface LayoutProps {
  children: ReactNode;
}

const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'nav-link active' : 'nav-link';

export function Layout({ children }: LayoutProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartCount = useCartStore(selectCartCount);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Mini-shop</h1>
        <nav className="app-nav" aria-label="Main navigation">
          <NavLink to="/products" className={navClass}>
            Products
          </NavLink>
          <NavLink to="/about" className={navClass}>
            About
          </NavLink>
        </nav>
        <div className="app-header-actions">
          <button
            type="button"
            className="cart-button"
            onClick={() => setIsCartOpen((open) => !open)}
            aria-expanded={isCartOpen}
            aria-label={`Cart (${cartCount})`}
          >
            <span className="shopping-bag-icon" aria-hidden="true" />
            <span className="cart-button-label">Cart</span>
            <span className="cart-count">{cartCount}</span>
          </button>
          <ThemeToggle />
        </div>
      </header>

      <main>{children}</main>

      {isCartOpen && <CartFlyout onClose={closeCart} />}
    </div>
  );
}
