import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchProducts } from '../api/products';
import { useProductsStore } from '../store/productsStore';

export interface UseProductsResult {
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useProducts(): UseProductsResult {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const setProducts = useProductsStore((state) => state.setProducts);
  const controllerRef = useRef<AbortController | null>(null);

  const load = useCallback(() => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    fetchProducts(controller.signal)
      .then((products) => setProducts(products))
      .catch((err: unknown) => {
        if (err instanceof Error && err.name === 'AbortError') return;
        setError(err instanceof Error ? err.message : 'Failed to load products.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });
  }, [setProducts]);

  useEffect(() => {
    load();
    return () => controllerRef.current?.abort();
  }, [load]);

  const retry = useCallback(() => {
    setIsLoading(true);
    setError(null);
    load();
  }, [load]);

  return { isLoading, error, retry };
}
