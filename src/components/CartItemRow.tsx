import type { CartItem } from '../types/shop';
import { formatPrice } from '../utils/formatPrice';
import { useState } from 'react';

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
}

function CartItemThumbnail({ image }: { image?: string }) {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  return (
    <div className="cart-item-thumbnail">
      {image && failedImage !== image ? (
        <img src={image} alt="" onError={() => setFailedImage(image)} />
      ) : (
        <span className="shopping-bag-icon" aria-hidden="true" />
      )}
    </div>
  );
}

export function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  return (
    <li className="cart-flyout-item">
      <div className="cart-flyout-item-info">
        <CartItemThumbnail image={item.image} />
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
