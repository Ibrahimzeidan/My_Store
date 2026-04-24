import { apiRequest, clearTokens, getRefreshToken, saveTokens } from './api';

export function registerUser(payload) {
  return apiRequest('/auth/register/', {
    method: 'POST',
    body: payload,
    auth: false,
  });
}

export async function loginUser(payload) {
  const tokens = await apiRequest('/auth/login/', {
    method: 'POST',
    body: payload,
    auth: false,
  });

  saveTokens(tokens);
  return tokens;
}

export async function logoutUser() {
  const refresh = getRefreshToken();
  if (refresh) {
    try {
      await apiRequest('/auth/logout/', {
        method: 'POST',
        body: { refresh },
      });
    } finally {
      clearTokens();
    }
    return;
  }

  clearTokens();
}

export function getProfile() {
  return apiRequest('/users/profile/');
}

export function updateProfile(payload) {
  return apiRequest('/users/profile/', {
    method: 'PATCH',
    body: payload,
  });
}

export function changePassword(payload) {
  return apiRequest('/users/profile/change-password/', {
    method: 'POST',
    body: payload,
  });
}

export function getAddresses() {
  return apiRequest('/users/addresses/');
}

export function createAddress(payload) {
  return apiRequest('/users/addresses/', {
    method: 'POST',
    body: payload,
  });
}

export function updateAddress(addressId, payload) {
  return apiRequest(`/users/addresses/${addressId}/`, {
    method: 'PATCH',
    body: payload,
  });
}

export function deleteAddress(addressId) {
  return apiRequest(`/users/addresses/${addressId}/`, {
    method: 'DELETE',
  });
}

export function requestPasswordReset(payload) {
  return apiRequest('/auth/password-reset/', {
    method: 'POST',
    body: payload,
    auth: false,
  });
}

export function confirmPasswordReset(payload) {
  return apiRequest('/auth/password-reset/confirm/', {
    method: 'POST',
    body: payload,
    auth: false,
  });
}
