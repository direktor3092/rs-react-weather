import { ProductsSchema } from '../types/shop';
import type { Product } from '../types/shop';

const API_URL = 'https://fakestoreapi.com/products';

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const response = await fetch(API_URL, { signal });

  if (!response.ok) {
    throw new Error(`Failed to fetch products (${response.status})`);
  }

  const data: unknown = await response.json();
  return ProductsSchema.parse(data);
}
