import { ApiError, type ApiErrorBody } from '../types/api';

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

export async function requestJson<T>(path: string, options: RequestInit = {}, timeoutMs = 7000): Promise<T> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        Accept: 'application/json',
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
      signal: controller.signal,
    });

    const body = await parseBody(response);

    if (!response.ok) {
      const apiError = body as ApiErrorBody;
      throw new ApiError(
        apiError.error?.message ?? apiError.message ?? 'Request failed.',
        response.status,
        apiError.error?.code,
        apiError.error?.fields,
      );
    }

    return body as T;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiError('Request timed out.', 0, 'CLIENT_TIMEOUT');
    }

    throw error;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

async function parseBody(response: Response): Promise<unknown> {
  const text = await response.text();

  if (!text) {
    return {};
  }

  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}
