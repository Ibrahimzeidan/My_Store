import { apiRequest } from './api';

export function submitContactMessage(payload) {
  return apiRequest('/contact/', {
    method: 'POST',
    body: payload,
    auth: false,
  });
}
