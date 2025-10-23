export interface APIResponse<T = unknown> {
  code: number;
  message: string;
  data: T;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
}

export interface PaginationResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

export type Interceptor<T> = (value: T) => T | Promise<T>;

export interface RequestConfig extends RequestInit {
  endpoint: string;
  retry?: number;
  retryDelay?: number;
  skipInterceptor?: boolean;
  requestId?: string;
}

export interface RequestInterceptor {
  onFulfilled?: Interceptor<RequestConfig>;
  onRejected?: (error: Error) => Error | Promise<Error>;
}

export interface ResponseInterceptor {
  onFulfilled?: Interceptor<Response>;
  onRejected?: (error: Error) => Error | Promise<Error>;
}
