import { apiRequest } from './apiClient.js';

export async function login(credentials) {
  const response = await apiRequest('/auth/login', {
    method: 'POST',
    body: credentials,
  });
  return response.data;
}

export async function getMe() {
  const response = await apiRequest('/auth/me', {
    method: 'GET',
    auth: true,
  });
  return response.data.user;
}
