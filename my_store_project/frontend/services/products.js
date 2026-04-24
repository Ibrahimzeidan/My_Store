import { apiRequest } from './api';

function buildQueryString(filters = {}) {
  const params = new URLSearchParams();

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      params.append(key, value);
    }
  });

  const queryString = params.toString();
  return queryString ? `?${queryString}` : '';
}

export function getProducts(filters) {
  return apiRequest(`/products/${buildQueryString(filters)}`, { auth: false });
}

export function getProduct(id) {
  return apiRequest(`/products/${id}/`, { auth: false });
}

export function getCategories() {
  return apiRequest('/products/categories/', { auth: false });
}
