import Link from 'next/link';
import { useEffect, useState } from 'react';

import MessageBox from '../components/MessageBox';
import ProtectedPage from '../components/ProtectedPage';
import { getAddresses, getProfile } from '../services/auth';
import { getOrders } from '../services/orders';

export default function AccountPage() {
  const [profile, setProfile] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadDashboard() {
      try {
        const [profileData, addressData, ordersData] = await Promise.all([
          getProfile(),
          getAddresses(),
          getOrders(),
        ]);
        setProfile(profileData);
        setAddresses(addressData);
        setOrders(ordersData);
        setError('');
      } catch (loadError) {
        setError(loadError.message);
      }
    }

    loadDashboard();
  }, []);

  const latestOrder = orders[0];
  const defaultAddress = addresses.find((address) => address.is_default);

  return (
    <ProtectedPage>
      <div className="stack">
        <div className="section-heading">
          <div>
            <h1>Account dashboard</h1>
            <p>Your profile, addresses, and recent orders now live in one place.</p>
          </div>
          <div className="row-actions">
            <Link href="/profile" className="button button-secondary">
              Manage profile
            </Link>
            <Link href="/orders" className="button">
              View all orders
            </Link>
          </div>
        </div>

        {error && <MessageBox variant="error">{error}</MessageBox>}

        <div className="checkout-grid">
          <div className="summary-box">
            <h2>Profile snapshot</h2>
            {profile ? (
              <div className="stack">
                <p><strong>{profile.first_name || profile.username}</strong></p>
                <p>{profile.email}</p>
                <p>{profile.phone_number || 'No phone number saved yet.'}</p>
                <p>{profile.address || 'No profile address saved yet.'}</p>
              </div>
            ) : (
              <p>Loading profile...</p>
            )}
          </div>

          <div className="summary-box">
            <h2>Order status tracking</h2>
            {latestOrder ? (
              <div className="stack">
                <p><strong>Latest order:</strong> #{latestOrder.id}</p>
                <p>Status: {latestOrder.status}</p>
                <p>Payment: {latestOrder.payment_method_display || latestOrder.payment_method}</p>
                <p>Total: ${latestOrder.total_price}</p>
                <Link href={`/orders/${latestOrder.id}`} className="button w-full sm:w-auto">
                  Track this order
                </Link>
              </div>
            ) : (
              <p>No orders yet.</p>
            )}
          </div>
        </div>

        <div className="checkout-grid">
          <div className="summary-box">
            <h2>Address management</h2>
            {defaultAddress ? (
              <div className="stack">
                <p><strong>{defaultAddress.label}</strong></p>
                <p>{defaultAddress.full_name}</p>
                <p>{defaultAddress.street}, {defaultAddress.city}, {defaultAddress.country}</p>
                <p>{defaultAddress.phone_number || 'No phone number on this address.'}</p>
              </div>
            ) : (
              <p>No default address saved yet.</p>
            )}
            <Link href="/profile" className="button button-secondary w-full sm:w-auto">
              Edit addresses
            </Link>
          </div>

          <div className="summary-box">
            <h2>Recent order history</h2>
            <div className="stack">
              {orders.slice(0, 3).map((order) => (
                <div key={order.id} className="list-card">
                  <div>
                    <h3>Order #{order.id}</h3>
                    <p>Status: {order.status}</p>
                    <p>Total: ${order.total_price}</p>
                  </div>
                  <Link href={`/orders/${order.id}`} className="button button-secondary w-full sm:w-auto">
                    Open
                  </Link>
                </div>
              ))}
              {orders.length === 0 && <p>No orders yet.</p>}
            </div>
          </div>
        </div>
      </div>
    </ProtectedPage>
  );
}
