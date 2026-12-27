import { formatPrice } from '../utils/formatPrice';

interface CartFooterProps {
  totalCents: number;
  onClear: () => void;
}

export function CartFooter({ totalCents, onClear }: CartFooterProps) {
  return (
    <footer className="cart-flyout-footer">
      <div className="cart-flyout-total">
        Total: <strong>{formatPrice(totalCents)}</strong>
      </div>
      <button type="button" className="cart-flyout-clear" onClick={onClear}>
        Clear cart
      </button>
    </footer>
  );
}
