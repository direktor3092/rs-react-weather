import { useCallback, useState } from 'react';
import type { ReactNode } from 'react';
import { useCartStore, selectCartCount } from '../store/cartStore';
import { ThemeToggle } from './ThemeToggle';
import { CartFlyout } from './CartFlyout';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartCount = useCartStore(selectCartCount);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Mini-shop</h1>
        <div className="app-header-actions">
          <button
            type="button"
            className="cart-button"
            onClick={() => setIsCartOpen((open) => !open)}
            aria-expanded={isCartOpen}
          >
            Cart ({cartCount})
          </button>
          <ThemeToggle />
        </div>
      </header>

      <main>{children}</main>

      {isCartOpen && <CartFlyout onClose={closeCart} />}
    </div>
  );
}
