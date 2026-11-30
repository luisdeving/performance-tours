import { apiRequest } from './apiClient.js';

export async function getServices(params = {}, { auth = false, signal } = {}) {
  const searchParams = new URLSearchParams();

  if (params.category) searchParams.set('category', params.category);
  if (params.region) searchParams.set('region', params.region);
  if (params.search) searchParams.set('search', params.search);
  if (params.featured) searchParams.set('featured', 'true');
  if (params.includeInactive) searchParams.set('includeInactive', 'true');

  const queryString = searchParams.toString();
  const path = queryString ? `/services?${queryString}` : '/services';

  const response = await apiRequest(path, { auth, signal });
  return response.data;
}

export async function getServiceById(id, { auth = false } = {}) {
  const response = await apiRequest(`/services/${id}`, { auth });
  return response.data;
}

export async function createService(payload) {
  const response = await apiRequest('/services', {
    method: 'POST',
    body: payload,
    auth: true,
  });
  return response.data;
}

export async function updateService(id, payload) {
  const response = await apiRequest(`/services/${id}`, {
    method: 'PUT',
    body: payload,
    auth: true,
  });
  return response.data;
}

export async function deleteService(id) {
  const response = await apiRequest(`/services/${id}`, {
    method: 'DELETE',
    auth: true,
  });
  return response;
}
