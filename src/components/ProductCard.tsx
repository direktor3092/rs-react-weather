import { useState } from 'react';
import type { Product } from '../types/shop';
import { useCartStore, selectCartCount } from '../store/cartStore';
import { formatPrice } from '../utils/formatPrice';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [imageStatus, setImageStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const addItem = useCartStore((state) => state.addItem);
  const cartCount = useCartStore(selectCartCount);

  const handleAdd = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: Math.round(product.price * 100),
    });
  };

  return (
    <article className="product-card">
      <div className="product-card-image">
        {imageStatus === 'loading' && <div className="product-card-skeleton" aria-hidden="true" />}
        {imageStatus !== 'error' && (
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className={`product-card-avatar${imageStatus === 'loaded' ? ' is-loaded' : ''}`}
            onLoad={() => setImageStatus('loaded')}
            onError={() => setImageStatus('error')}
          />
        )}
        {imageStatus === 'error' && (
          <div className="product-card-placeholder" aria-label={product.title}>
            {product.title.charAt(0).toUpperCase()}
          </div>
        )}
      </div>

      <div className="product-card-body">
        <h3 className="product-card-title">{product.title}</h3>
        <p className="product-card-price">{formatPrice(Math.round(product.price * 100))}</p>
        <button
          type="button"
          className="product-card-add"
          onClick={handleAdd}
          aria-label={`Add ${product.title} to cart`}
        >
          Add to cart
        </button>
        {cartCount > 0 && <span className="product-card-hint">Cart: {cartCount}</span>}
      </div>
    </article>
  );
}
