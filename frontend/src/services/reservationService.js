import { apiRequest } from './apiClient.js';

export async function createReservation(payload) {
  const response = await apiRequest('/reservations', {
    method: 'POST',
    body: payload,
  });
  return response.data;
}

export async function getReservations(status = '') {
  const query = status ? `?status=${encodeURIComponent(status)}` : '';
  const response = await apiRequest(`/reservations${query}`, {
    method: 'GET',
    auth: true,
  });
  return response.data;
}

export async function getReservationById(id) {
  const response = await apiRequest(`/reservations/${id}`, {
    method: 'GET',
    auth: true,
  });
  return response.data;
}

export async function updateReservationStatus(id, status) {
  const response = await apiRequest(`/reservations/${id}/status`, {
    method: 'PATCH',
    body: { status },
    auth: true,
  });
  return response.data;
}
