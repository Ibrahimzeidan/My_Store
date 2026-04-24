import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

import MessageBox from '../../components/MessageBox';
import ProtectedPage from '../../components/ProtectedPage';
import { getOrder } from '../../services/orders';

export default function OrderDetailPage() {
  const router = useRouter();
  const { id } = router.query;

  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) {
      return;
    }

    async function loadOrder() {
      try {
        const data = await getOrder(id);
        setOrder(data);
      } catch (loadError) {
        setError(loadError.message);
      }
    }

    loadOrder();
  }, [id]);

  if (error && !order) {
    return <MessageBox variant="error">{error}</MessageBox>;
  }

  if (!order) {
    return <MessageBox>Loading order...</MessageBox>;
  }

  return (
    <ProtectedPage>
      <div className="details-card">
        <h1>Order #{order.id}</h1>
        <p>Status: {order.status}</p>
        <p>Payment method: {order.payment_method_display || order.payment_method}</p>
        <p>Total: ${order.total_price}</p>
        <p>Shipping address: {order.address}</p>

        <div className="stack">
          {order.items.map((item) => (
            <div key={item.id} className="list-card">
              <div>
                <h3>{item.product_name}</h3>
                <p>Quantity: {item.quantity}</p>
              </div>
              <p>${item.subtotal}</p>
            </div>
          ))}
        </div>
      </div>
    </ProtectedPage>
  );
}
