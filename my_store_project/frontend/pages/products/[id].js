import { CheckBadgeIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import Button from '../../components/Button';
import Loader from '../../components/Loader';
import MessageBox from '../../components/MessageBox';
import { addToCart } from '../../services/cart';
import { getProduct } from '../../services/products';

export default function ProductDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      return;
    }

    async function loadProduct() {
      try {
        const data = await getProduct(id);
        setProduct(data);
        setError('');
      } catch (loadError) {
        setError(loadError.message);
      }
    }

    loadProduct();
  }, [id]);

  async function handleAddToCart() {
    try {
      await addToCart({
        product_id: product.id,
        quantity: Number(quantity),
      });
      setMessage('Product added to cart.');
      setError('');
    } catch (cartError) {
      setError(cartError.message);
      setMessage('');
    }
  }

  if (error && !product) {
    return <MessageBox variant="error">{error}</MessageBox>;
  }

  if (!product) {
    return <Loader label="Loading product..." />;
  }

  return (
    <div className="grid gap-6 sm:gap-8 lg:grid-cols-[1.05fr_0.95fr]">
      <section className="glass-card overflow-hidden p-3 sm:p-5">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="h-full min-h-[280px] w-full rounded-[28px] object-cover sm:min-h-[420px]"
          />
        ) : (
          <div className="flex min-h-[280px] items-center justify-center rounded-[28px] bg-gradient-to-br from-bronze/25 to-mist px-4 text-center text-sm uppercase tracking-[0.35em] text-stone sm:min-h-[420px]">
            Product image
          </div>
        )}
      </section>

      <section className="glass-card space-y-6 p-6 sm:p-8">
        <div className="space-y-3">
          <span className="inline-flex rounded-full bg-sand px-4 py-2 text-xs uppercase tracking-[0.3em] text-bronze">
            {product.category.name}
          </span>
          <h1 className="text-4xl leading-none sm:text-5xl">{product.name}</h1>
          <p className="text-lg text-stone">${product.price}</p>
          <p className="leading-8 text-stone">
            {product.description || 'A refined product page with room for imagery, detail, and confidence.'}
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-[24px] border border-bronze/20 bg-sand/70 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-stone">Availability</p>
            <p className="mt-2 flex items-center gap-2 text-sm font-medium text-ink">
              <CheckBadgeIcon className="h-5 w-5 text-bronze" />
              {product.stock > 0 ? `${product.stock} items ready` : 'Out of stock'}
            </p>
          </div>
          <div className="rounded-[24px] border border-bronze/20 bg-sand/70 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-stone">Category</p>
            <p className="mt-2 text-sm font-medium text-ink">{product.category.name}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(event) => setQuantity(event.target.value)}
            className="w-full sm:max-w-[120px]"
          />
          <Button className="w-full gap-2 sm:w-auto" onClick={handleAddToCart} disabled={product.stock === 0}>
            <ShoppingBagIcon className="h-5 w-5" />
            Add to cart
          </Button>
        </div>

        {message && <MessageBox variant="success">{message}</MessageBox>}
        {error && product && <MessageBox variant="error">{error}</MessageBox>}
      </section>
    </div>
  );
}
