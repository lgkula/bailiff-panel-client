import { API_BASE_URL, requestJson } from './http';
import type { ApiItemResponse, ApiListResponse, PullPublicDataRequest, PullPublicDataResponse } from '../types/api';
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

export async function pullPublicData(payload: PullPublicDataRequest, timeoutMs = 8000): Promise<PullPublicDataResponse> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}/api/pull-public-data`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const messageFromHeader = response.headers.get('X-Public-Data-Message');
    const body = await parseMessageBody(response);

    return {
      status: response.status,
      message: body.message || decodeURIComponent(messageFromHeader ?? '') || 'Brak komunikatu z API.',
    };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return {
        status: 0,
        message: 'Przekroczono czas oczekiwania na odpowiedź API.',
      };
    }

    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function parseMessageBody(response: Response): Promise<{ message?: string }> {
  const text = await response.text();

  if (!text) {
    return {};
  }

  try {
    const parsed = JSON.parse(text) as { message?: string };

    return parsed && typeof parsed.message === 'string' ? parsed : {};
  } catch {
    return {};
  }
}
