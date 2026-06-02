import { requestJson } from './http';
import type { ApiItemResponse, ApiListResponse, RandomErrorResponse } from '../types/api';
import type { BailiffInput } from '../types/bailiff';

export function getBailiffs(search?: string): Promise<ApiListResponse> {
  const query = search?.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';

  return requestJson<ApiListResponse>(`/api/bailiffs${query}`);
}

export function getBailiff(id: string): Promise<ApiItemResponse> {
  return requestJson<ApiItemResponse>(`/api/bailiffs/${encodeURIComponent(id)}`);
}

export function createBailiff(payload: BailiffInput): Promise<ApiItemResponse> {
  return requestJson<ApiItemResponse>('/api/bailiffs', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateBailiff(id: string, payload: BailiffInput): Promise<ApiItemResponse> {
  return requestJson<ApiItemResponse>(`/api/bailiffs/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function getRandomError(): Promise<RandomErrorResponse> {
  return requestJson<RandomErrorResponse>('/api/random-error', {}, 8000);
}
