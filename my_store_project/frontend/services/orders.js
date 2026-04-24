import { apiRequest } from './api';

export function checkout(payload) {
  return apiRequest('/orders/checkout/', {
    method: 'POST',
    body: payload,
  });
}

export function getOrders() {
  return apiRequest('/orders/');
}

export function getOrder(id) {
  return apiRequest(`/orders/${id}/`);
}
