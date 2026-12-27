import type { CartItem } from '../types/shop';
import { formatPrice } from '../utils/formatPrice';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

export function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  return (
    <li className="cart-flyout-item">
      <div className="cart-flyout-item-info">
        <span className="cart-flyout-item-title">{item.title}</span>
        <span className="cart-flyout-item-price">
          <span className="cart-price-label">Unit price</span>
          <span>{formatPrice(item.price)}</span>
        </span>
      </div>
      <div className="cart-flyout-item-controls">
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.productId, item.quantity - 1)}
          aria-label={`Decrease quantity of ${item.title}`}
        >
          −
        </button>
        <span aria-label={`Quantity of ${item.title}`}>{item.quantity}</span>
        <button
          type="button"
          onClick={() => onUpdateQuantity(item.productId, item.quantity + 1)}
          aria-label={`Increase quantity of ${item.title}`}
        >
          +
        </button>
        <button
          type="button"
          className="cart-flyout-remove"
          onClick={() => onRemove(item.productId)}
          aria-label={`Remove ${item.title} from cart`}
        >
          <span className="cart-trash-icon" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}
