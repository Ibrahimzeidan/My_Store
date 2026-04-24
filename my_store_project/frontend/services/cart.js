import { apiRequest } from './api';

export function getCart() {
  return apiRequest('/cart/');
}

export function addToCart(payload) {
  return apiRequest('/cart/items/', {
    method: 'POST',
    body: payload,
  });
}

export function updateCartItem(itemId, payload) {
  return apiRequest(`/cart/items/${itemId}/`, {
    method: 'PATCH',
    body: payload,
  });
}

export function removeCartItem(itemId) {
  return apiRequest(`/cart/items/${itemId}/remove/`, {
    method: 'DELETE',
  });
}
