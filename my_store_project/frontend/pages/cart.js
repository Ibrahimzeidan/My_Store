import Link from 'next/link';
import { useEffect, useState } from 'react';

import CartItem from '../components/CartItem';
import Loader from '../components/Loader';
import MessageBox from '../components/MessageBox';
import ProtectedPage from '../components/ProtectedPage';
import { getCart, removeCartItem, updateCartItem } from '../services/cart';

export default function CartPage() {
  const [cart, setCart] = useState(null);
  const [quantityValues, setQuantityValues] = useState({});
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function loadCart() {
    try {
      const data = await getCart();
      setCart(data);

      const nextValues = {};
      data.items.forEach((item) => {
        nextValues[item.id] = item.quantity;
      });
      setQuantityValues(nextValues);
      setError('');
    } catch (loadError) {
      setError(loadError.message);
    }
  }

  useEffect(() => {
    loadCart();
  }, []);

  async function handleUpdate(itemId) {
    try {
      const data = await updateCartItem(itemId, {
        quantity: Number(quantityValues[itemId]),
      });
      setCart(data);
      setMessage('Cart updated successfully.');
      setError('');
    } catch (updateError) {
      setError(updateError.message);
      setMessage('');
    }
  }

  async function handleRemove(itemId) {
    try {
      const data = await removeCartItem(itemId);
      setCart(data);
      setMessage('Item removed from cart.');
      setError('');
    } catch (removeError) {
      setError(removeError.message);
      setMessage('');
    }
  }

  if (!cart && !error) {
    return (
      <ProtectedPage>
        <Loader label="Loading cart..." />
      </ProtectedPage>
    );
  }

  return (
    <ProtectedPage>
      <div className="space-y-8">
        <div className="section-heading">
          <div>
            <h1>Your cart</h1>
            <p>Minimal layout, clear totals, and enough breathing room to make checkout feel easy.</p>
          </div>
        </div>

        {message && <MessageBox variant="success">{message}</MessageBox>}
        {error && <MessageBox variant="error">{error}</MessageBox>}

        {cart && cart.items.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="space-y-4">
              {cart.items.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  quantityValue={quantityValues[item.id]}
                  onQuantityChange={(event) =>
                    setQuantityValues((currentValues) => ({
                      ...currentValues,
                      [item.id]: event.target.value,
                    }))
                  }
                  onUpdate={() => handleUpdate(item.id)}
                  onRemove={() => handleRemove(item.id)}
                />
              ))}
            </div>

            <aside className="summary-box space-y-5 self-start">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-bronze">Cart total</p>
                <h2 className="mt-2 text-4xl sm:text-5xl">${cart.total_price}</h2>
              </div>
              <p className="text-sm leading-7 text-stone">
                Review quantities, keep what you want, and move to checkout when everything feels right.
              </p>
              <Link href="/checkout" className="button-primary w-full">
                Go to checkout
              </Link>
            </aside>
          </div>
        ) : (
          <MessageBox>Your cart is empty.</MessageBox>
        )}
      </div>
    </ProtectedPage>
  );
}
