import { useProducts } from '../hooks/useProducts';
import { useProductsStore, selectProducts } from '../store/productsStore';
import { ProductCard } from '../components/ProductCard';

export function ProductsPage() {
  const { isLoading, error } = useProducts();
  const products = useProductsStore(selectProducts);

  if (isLoading) {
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

  if (error) {
    return (
      <section className="products-page">
        <h1>Products</h1>
        <p className="error-message">{error}</p>
        <button type="button" className="retry-btn" onClick={() => window.location.reload()}>
          Try again
        </button>
      </section>
    );
  }

  if (products.length === 0) {
    return (
      <section className="products-page">
        <h1>Products</h1>
        <p className="status-message">No products found.</p>
      </section>
    );
  }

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
