import { useCartStore, selectCartTotalCents } from '../store/cartStore';
import { useEscapeKey } from '../hooks/useEscapeKey';
import { CartItemRow } from './CartItemRow';
import { CartFooter } from './CartFooter';

interface CartFlyoutProps {
  onClose: () => void;
}

function CartBackdrop({ onClose }: { onClose: () => void }) {
  return (
    <button type="button" className="cart-backdrop" aria-label="Close cart" onClick={onClose} />
  );
}

function CartFlyoutHeader({ onClose }: { onClose: () => void }) {
  return (
    <header className="cart-flyout-header">
      <h2>
        <span className="shopping-bag-icon" aria-hidden="true" />
        Cart
      </h2>
      <button type="button" className="cart-flyout-close" onClick={onClose} aria-label="Close">
        <span aria-hidden="true">×</span>
      </button>
    </header>
  );
}

export function CartFlyout({ onClose }: CartFlyoutProps) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalCents = useCartStore(selectCartTotalCents);

  useEscapeKey(onClose);

  return (
    <>
      <CartBackdrop onClose={onClose} />
      <aside className="cart-flyout" aria-label="Shopping cart">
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
