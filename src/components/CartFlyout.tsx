import { useCartStore, selectCartTotalCents } from '../store/cartStore';
import { CartItemRow } from './CartItemRow';
import { CartFooter } from './CartFooter';

interface CartFlyoutProps {
  onClose: () => void;
}

export function CartFlyout({ onClose }: CartFlyoutProps) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalCents = useCartStore(selectCartTotalCents);

  return (
    <aside className="cart-flyout" aria-label="Shopping cart">
      <header className="cart-flyout-header">
        <h2>Cart</h2>
        <button type="button" className="cart-flyout-close" onClick={onClose}>
          Close
        </button>
      </header>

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
  );
}
