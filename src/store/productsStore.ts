import { create } from 'zustand';
import type { Product } from '../types/shop';

interface ProductsState {
  items: Product[];
  setProducts: (items: Product[]) => void;
}

export const useProductsStore = create<ProductsState>((set) => ({
  items: [],
  setProducts: (items) => set({ items }),
}));

export const selectProducts = (state: ProductsState) => state.items;
