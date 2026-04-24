import Link from 'next/link';
import { useEffect, useState } from 'react';

import MessageBox from '../components/MessageBox';
import ProtectedPage from '../components/ProtectedPage';
import { getCart } from '../services/cart';
import { getAddresses } from '../services/auth';
import { checkout } from '../services/orders';

export default function CheckoutPage() {
  const [cart, setCart] = useState(null);
  const [order, setOrder] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    address: '',
    phone_number: '',
    payment_method: 'cash_on_delivery',
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function loadCart() {
      try {
        const [cartData, addressData] = await Promise.all([getCart(), getAddresses()]);
        setCart(cartData);
        setAddresses(addressData);
        const defaultAddress = addressData.find((item) => item.is_default);
        if (defaultAddress) {
          setFormData((currentData) => ({
            ...currentData,
            full_name: defaultAddress.full_name,
            address: `${defaultAddress.street}, ${defaultAddress.city}, ${defaultAddress.country}`,
            phone_number: defaultAddress.phone_number,
          }));
        }
      } catch (loadError) {
        setError(loadError.message);
      }
    }

    loadCart();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const data = await checkout(formData);
      setOrder(data);
      setMessage('Order created successfully.');
      setError('');
      setCart((currentCart) => (currentCart ? { ...currentCart, items: [], total_price: '0.00' } : currentCart));
    } catch (checkoutError) {
      setError(checkoutError.message);
      setMessage('');
    }
  }

  return (
    <ProtectedPage>
      <div className="space-y-6">
        <div className="section-heading">
          <div>
            <h1>Checkout</h1>
            <p>Enter your shipping details and create your order.</p>
          </div>
        </div>

        {message && <MessageBox variant="success">{message}</MessageBox>}
        {error && <MessageBox variant="error">{error}</MessageBox>}

        {order ? (
          <div className="summary-box space-y-4">
            <h2>Order #{order.id} created</h2>
            <p>Total paid: ${order.total_price}</p>
            <Link href={`/orders/${order.id}`} className="button w-full sm:w-auto">
              View Order Details
            </Link>
          </div>
        ) : (
          <div className="checkout-grid items-start">
            <form className="form-card" onSubmit={handleSubmit}>
              <label>
                Full name
                <input name="full_name" value={formData.full_name} onChange={handleChange} required />
              </label>

              <label>
                Email
                <input name="email" type="email" value={formData.email} onChange={handleChange} required />
              </label>

              <label>
                Address
                <textarea name="address" value={formData.address} onChange={handleChange} required />
              </label>

              <label>
                Phone number
                <input name="phone_number" value={formData.phone_number} onChange={handleChange} />
              </label>

              <label>
                Payment method
                <select name="payment_method" value={formData.payment_method} onChange={handleChange} required>
                  <option value="cash_on_delivery">Cash on Delivery</option>
                  <option value="card">Credit or Debit Card</option>
                  <option value="bank_transfer">Bank Transfer</option>
                </select>
              </label>

              <button className="button w-full sm:w-auto" type="submit">
                Place Order
              </button>
            </form>

            <div className="summary-box space-y-4">
              <h2>Order Summary</h2>
              {addresses.length > 0 && <p>Default saved address will be used as a starting point.</p>}
              <div className="summary-row">
                <span>Payment method</span>
                <strong>
                  {{
                    cash_on_delivery: 'Cash on Delivery',
                    card: 'Credit or Debit Card',
                    bank_transfer: 'Bank Transfer',
                  }[formData.payment_method]}
                </strong>
              </div>
              {cart && cart.items.length > 0 ? (
                <>
                  {cart.items.map((item) => (
                    <div key={item.id} className="summary-row">
                      <span>
                        {item.product.name} x {item.quantity}
                      </span>
                      <span>${item.subtotal}</span>
                    </div>
                  ))}
                  <hr className="border-bronze/20" />
                  <div className="summary-row">
                    <strong>Total</strong>
                    <strong>${cart.total_price}</strong>
                  </div>
                </>
              ) : (
                <p>Your cart is empty.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </ProtectedPage>
  );
}
