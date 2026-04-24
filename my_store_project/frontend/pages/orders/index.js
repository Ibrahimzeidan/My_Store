import Link from 'next/link';
import { useEffect, useState } from 'react';

import MessageBox from '../../components/MessageBox';
import ProtectedPage from '../../components/ProtectedPage';
import { getOrders } from '../../services/orders';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (loadError) {
        setError(loadError.message);
      }
    }

    loadOrders();
  }, []);

  return (
    <ProtectedPage>
      <div>
        <div className="section-heading">
          <h1>Your Orders</h1>
          <p>See the orders created from your cart checkout.</p>
        </div>

        {error && <MessageBox variant="error">{error}</MessageBox>}

        <div className="stack">
          {orders.map((order) => (
            <div key={order.id} className="list-card">
              <div>
                <h3>Order #{order.id}</h3>
                <p>Status: {order.status}</p>
                <p>Payment: {order.payment_method_display || order.payment_method}</p>
                <p>Total: ${order.total_price}</p>
              </div>
              <Link href={`/orders/${order.id}`} className="button w-full sm:w-auto">
                View Details
              </Link>
            </div>
          ))}
        </div>

        {!error && orders.length === 0 && <MessageBox>No orders yet.</MessageBox>}
      </div>
    </ProtectedPage>
  );
}
