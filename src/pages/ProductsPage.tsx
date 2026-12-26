import { useProducts } from '../hooks/useProducts';
import { useProductsStore, selectProducts } from '../store/productsStore';
import { ProductCard } from '../components/ProductCard';

function ProductsSkeleton() {
  return (
    <section className="products-page">
      <h1>Products</h1>
      <ul className="product-grid" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <li key={i}>
            <div className="product-card-skeleton-full" />
          </li>
        ))}
      </ul>
      <p className="visually-hidden">Loading products…</p>
    </section>
  );
}

function ProductsError({ message }: { message: string }) {
  return (
    <section className="products-page">
      <h1>Products</h1>
      <p className="error-message">{message}</p>
      <button type="button" className="retry-btn" onClick={() => window.location.reload()}>
        Try again
      </button>
    </section>
  );
}

function ProductsEmpty() {
  return (
    <section className="products-page">
      <h1>Products</h1>
      <p className="status-message">No products found.</p>
    </section>
  );
}

export function ProductsPage() {
  const { isLoading, error } = useProducts();
  const products = useProductsStore(selectProducts);

  if (isLoading) return <ProductsSkeleton />;
  if (error) return <ProductsError message={error} />;
  if (products.length === 0) return <ProductsEmpty />;

  return (
    <section className="products-page">
      <h1>Products</h1>
      <ul className="product-grid">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
