import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore, selectCartCount, selectCartTotalCents } from './cartStore';

const productA = { id: 1, title: 'Alpha', price: 1000 };
const productB = { id: 2, title: 'Beta', price: 2500 };

beforeEach(() => {
  useCartStore.setState({ items: [] });
  window.localStorage.clear();
});

describe('cartStore: addItem', () => {
  it('adds a new product with quantity 1', () => {
    useCartStore.getState().addItem(productA);
    const items = useCartStore.getState().items;

    expect(items).toHaveLength(1);
    expect(items[0]).toEqual({
      productId: 1,
      title: 'Alpha',
      price: 1000,
      quantity: 1,
    });
  });

  it('increments quantity for an existing product instead of duplicating', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it('keeps different products as separate entries', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);

    expect(useCartStore.getState().items).toHaveLength(2);
  });
});

describe('cartStore: removeItem', () => {
  it('removes an item by productId', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);

    useCartStore.getState().removeItem(1);

    const items = useCartStore.getState().items;
    expect(items).toHaveLength(1);
    expect(items[0].productId).toBe(2);
  });

  it('does nothing when id does not exist', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().removeItem(999);

    expect(useCartStore.getState().items).toHaveLength(1);
  });
});

describe('cartStore: updateQuantity', () => {
  it('updates quantity when n > 0', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().updateQuantity(1, 5);

    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it('removes item when quantity <= 0', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().updateQuantity(1, 0);

    expect(useCartStore.getState().items).toHaveLength(0);
  });
});

describe('cartStore: clearCart', () => {
  it('empties items', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);

    useCartStore.getState().clearCart();

    expect(useCartStore.getState().items).toHaveLength(0);
  });
});

describe('cartStore: selectors', () => {
  it('selectCartCount sums quantities', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);

    const state = useCartStore.getState();
    expect(selectCartCount(state)).toBe(3);
  });

  it('selectCartTotalCents sums price * quantity', () => {
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productA);
    useCartStore.getState().addItem(productB);

    const state = useCartStore.getState();
    expect(selectCartTotalCents(state)).toBe(4500);
  });
});

describe('cartStore: persist', () => {
  it('writes items to localStorage under mini-shop-cart', () => {
    useCartStore.getState().addItem(productA);

    const raw = window.localStorage.getItem('mini-shop-cart');
    expect(raw).not.toBeNull();

    const parsed = JSON.parse(raw ?? '{}') as {
      state?: { items?: unknown[] };
    };
    expect(parsed.state?.items).toHaveLength(1);
  });
});
