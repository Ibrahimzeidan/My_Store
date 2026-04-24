export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:8000/api';

export function getAccessToken() {
  if (typeof window === 'undefined') {
    return '';
  }

  return localStorage.getItem('accessToken') || '';
}

export function getRefreshToken() {
  if (typeof window === 'undefined') {
    return '';
  }

  return localStorage.getItem('refreshToken') || '';
}

export function saveTokens(tokens) {
  localStorage.setItem('accessToken', tokens.access);
  localStorage.setItem('refreshToken', tokens.refresh);
}

export function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
}

function extractErrorMessage(data) {
  if (!data) {
    return 'Something went wrong.';
  }

  if (typeof data === 'string') {
    return data;
  }

  if (data.detail) {
    return data.detail;
  }

  const firstKey = Object.keys(data)[0];
  const firstValue = data[firstKey];

  if (Array.isArray(firstValue)) {
    return firstValue[0];
  }

  if (typeof firstValue === 'string') {
    return firstValue;
  }

  return 'Something went wrong.';
}

export async function apiRequest(path, options = {}) {
  const headers = {
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...(options.headers || {}),
  };

  const token = getAccessToken();
  if (token && options.auth !== false) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json') ? await response.json() : null;

  if (!response.ok) {
    throw new Error(extractErrorMessage(data));
  }

  return data;
}

export function getPaginationItems(data) {
  if (Array.isArray(data)) {
    return data;
  }

  return data?.results || [];
}
