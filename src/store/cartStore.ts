import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { PersistedCartSchema } from '../types/shop';
import type { CartItem } from '../types/shop';

interface CartProduct {
  id: number;
  title: string;
  price: number;
  image?: string;
}

interface CartState {
  items: CartItem[];
  addItem: (product: CartProduct) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
}

function addProductToItems(items: CartItem[], product: CartProduct): CartItem[] {
  const existing = items.find((item) => item.productId === product.id);

  if (existing) {
    return items.map((item) =>
      item.productId === product.id
        ? {
            ...item,
            quantity: item.quantity + 1,
            image: item.image ?? product.image,
          }
        : item,
    );
  }

  return [
    ...items,
    {
      productId: product.id,
      title: product.title,
      price: product.price,
      quantity: 1,
      image: product.image,
    },
  ];
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product) =>
        set((state) => ({
          items: addProductToItems(state.items, product),
        })),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),

      updateQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.productId !== productId),
            };
          }
          return {
            items: state.items.map((item) =>
              item.productId === productId ? { ...item, quantity } : item,
            ),
          };
        }),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'mini-shop-cart',
      storage: createJSONStorage(() => localStorage),
      merge: (persistedState, currentState) => {
        const parsed = PersistedCartSchema.safeParse(persistedState);
        return parsed.success ? { ...currentState, items: parsed.data.items } : currentState;
      },
    },
  ),
);

export const selectCartItems = (state: CartState) => state.items;

export const selectCartCount = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotalCents = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
