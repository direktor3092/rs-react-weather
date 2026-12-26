import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/products';
import { useProductsStore } from '../store/productsStore';

export interface UseProductsResult {
  isLoading: boolean;
  error: string | null;
}

export function useProducts(): UseProductsResult {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const setProducts = useProductsStore((state) => state.setProducts);

  useEffect(() => {
    const controller = new AbortController();

    fetchProducts(controller.signal)
      .then((products) => {
        setProducts(products);
        setError(null);
      })
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Failed to load products.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [setProducts]);

  return { isLoading, error };
}
