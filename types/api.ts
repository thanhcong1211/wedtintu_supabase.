// types/api.ts
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface ApiListResponse<T> {
  success: boolean;
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ApiError {
  success: false;
  error: string;
  message?: string;
  status: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface SortOptions {
  sort?: string;
  order?: 'asc' | 'desc';
}
