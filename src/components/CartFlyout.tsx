import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';
import { useCartStore, selectCartTotalCents } from '../store/cartStore';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { CartItemRow } from './CartItemRow';
import { CartFooter } from './CartFooter';

interface CartFlyoutProps {
  onClose: () => void;
  returnFocusTo?: RefObject<HTMLElement | null>;
}

function CartBackdrop({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      className="cart-backdrop"
      aria-label="Close cart"
      onClick={onClose}
      tabIndex={-1}
    />
  );
}

function CartFlyoutHeader({ onClose }: { onClose: () => void }) {
  return (
    <header className="cart-flyout-header">
      <h2>Cart</h2>
      <button type="button" className="cart-flyout-close" onClick={onClose}>
        Close
      </button>
    </header>
  );
}

export function CartFlyout({ onClose, returnFocusTo }: CartFlyoutProps) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalCents = useCartStore(selectCartTotalCents);
  const panelRef = useRef<HTMLElement>(null);

  useFocusTrap({ containerRef: panelRef, returnFocusRef: returnFocusTo, onEscape: onClose });

  useEffect(() => {
    if (items.length === 0) {
      panelRef.current?.focus();
    }
  }, [items.length]);

  return (
    <>
      <CartBackdrop onClose={onClose} />
      <aside ref={panelRef} className="cart-flyout" aria-label="Shopping cart" tabIndex={-1}>
        <CartFlyoutHeader onClose={onClose} />
        {items.length === 0 ? (
          <p className="cart-flyout-empty">Your cart is empty.</p>
        ) : (
          <>
            <ul className="cart-flyout-list">
              {items.map((item) => (
                <CartItemRow
                  key={item.productId}
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeItem}
                />
              ))}
            </ul>
            <CartFooter totalCents={totalCents} onClear={clearCart} />
          </>
        )}
      </aside>
    </>
  );
}
