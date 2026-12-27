import { useState } from 'react';
import type { Product } from '../types/shop';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils/formatPrice';

interface ProductCardProps {
  product: Product;
}

function ProductImage({ src, alt }: { src: string; alt: string }) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  return (
    <div className="product-card-image">
      {status === 'loading' && <div className="product-card-skeleton" aria-hidden="true" />}
      {status !== 'error' && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`product-card-avatar${status === 'loaded' ? ' is-loaded' : ''}`}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}
      {status === 'error' && (
        <div className="product-card-placeholder" aria-label={alt}>
          {alt.charAt(0).toUpperCase()}
        </div>
      )}
    </div>
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const quantityInCart = useCartStore(
    (state) => state.items.find((item) => item.productId === product.id)?.quantity ?? 0,
  );

  const handleAdd = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: Math.round(product.price * 100),
      image: product.image,
    });
  };

  return (
    <article className="product-card">
      <ProductImage src={product.image} alt={product.title} />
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
        <div className="product-card-hint-slot">
          {quantityInCart > 0 && (
            <span className="product-card-hint">In cart: {quantityInCart}</span>
          )}
        </div>
      </div>
    </article>
  );
}
