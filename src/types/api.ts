import type { Bailiff } from './bailiff';

export interface ApiErrorBody {
  message?: string;
  error?: {
    code: string;
    message: string;
    fields?: Record<string, string>;
  };
}

export interface ApiListResponse {
  data: Bailiff[];
  meta: {
    count: number;
    search: string | null;
  };
}

export interface ApiItemResponse {
  data: Bailiff;
}

export interface PullPublicDataRequest {
  dateFrom: string;
  dateTo: string;
}

export interface PullPublicDataResponse {
  status: number;
  message: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly code?: string,
    public readonly fields?: Record<string, string>,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}
