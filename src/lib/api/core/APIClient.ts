import { config } from '@/lib/constants';
import type {
  APIResponse,
  RequestConfig,
  RequestInterceptor,
  ResponseInterceptor,
} from '../types';

export class APIClient {
  private baseURL: string;
  private timeout: number;
  private requestInterceptors: RequestInterceptor[] = [];
  private responseInterceptors: ResponseInterceptor[] = [];
  private pendingRequests = new Map<string, Promise<unknown>>();
  private abortControllers = new Map<string, AbortController>();

  constructor() {
    this.baseURL = config.api.baseURL;
    this.timeout = config.api.timeout;
  }

  useRequestInterceptor(interceptor: RequestInterceptor) {
    this.requestInterceptors.push(interceptor);
    return () => {
      const index = this.requestInterceptors.indexOf(interceptor);
      if (index > -1) this.requestInterceptors.splice(index, 1);
    };
  }

  useResponseInterceptor(interceptor: ResponseInterceptor) {
    this.responseInterceptors.push(interceptor);
    return () => {
      const index = this.responseInterceptors.indexOf(interceptor);
      if (index > -1) this.responseInterceptors.splice(index, 1);
    };
  }

  private async request<T>(config: RequestConfig): Promise<T> {
    const {
      endpoint,
      retry = 1,
      retryDelay = 1000,
      requestId,
      ...options
    } = config;

    const reqId = requestId || this.generateRequestId(endpoint, options);

    if (this.pendingRequests.has(reqId)) {
      this.log('info', `请求去重: ${endpoint}`);
      return this.pendingRequests.get(reqId) as Promise<T>;
    }

    const requestPromise = this.executeRequest<T>(
      config,
      reqId,
      retry,
      retryDelay
    );

    this.pendingRequests.set(reqId, requestPromise);

    try {
      const result = await requestPromise;
      return result;
    } finally {
      this.pendingRequests.delete(reqId);
      this.abortControllers.delete(reqId);
    }
  }

  private async executeRequest<T>(
    config: RequestConfig,
    requestId: string,
    retryCount: number,
    retryDelay: number
  ): Promise<T> {
    let lastError: Error | null = null;

    for (let attempt = 0; attempt <= retryCount; attempt++) {
      try {
        if (attempt > 0) {
          this.log(
            'warn',
            `重试请求 (${attempt}/${retryCount}): ${config.endpoint}`
          );
          await this.delay(retryDelay * attempt);
        }

        return await this.executeRequestOnce<T>(config, requestId);
      } catch (error) {
        lastError = error as Error;

        if (this.shouldNotRetry(error)) {
          throw error;
        }

        if (attempt === retryCount) {
          throw error;
        }
      }
    }

    throw lastError || new Error('Request failed');
  }

  private async executeRequestOnce<T>(
    config: RequestConfig,
    requestId: string
  ): Promise<T> {
    const { endpoint, skipInterceptor, ...options } = config;

    let finalConfig = config;
    if (!skipInterceptor) {
      for (const interceptor of this.requestInterceptors) {
        if (interceptor.onFulfilled) {
          finalConfig = await interceptor.onFulfilled(finalConfig);
        }
      }
    }

    const controller = new AbortController();
    this.abortControllers.set(requestId, controller);

    const timeoutId = setTimeout(() => {
      controller.abort();
      this.log('error', `请求超时: ${endpoint}`);
    }, this.timeout);

    try {
      const url = `${this.baseURL}${finalConfig.endpoint}`;
      const startTime = Date.now();

      this.log('info', `请求开始: ${finalConfig.method || 'GET'} ${url}`);

      let res = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...this.getAuthHeaders(),
          ...options.headers,
        },
      });

      clearTimeout(timeoutId);

      if (!skipInterceptor) {
        for (const interceptor of this.responseInterceptors) {
          if (interceptor.onFulfilled) {
            res = await interceptor.onFulfilled(res.clone());
          }
        }
      }

      const duration = Date.now() - startTime;
      this.log('info', `请求完成: ${endpoint} (${duration}ms)`);

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        const error = new Error(
          errorData.message || `API Error: ${res.status}`
        ) as Error & {
          status?: number;
          response?: unknown;
        };
        error.status = res.status;
        error.response = errorData;
        throw error;
      }

      const data: APIResponse<T> = await res.json();

      if (data.code !== 0 && data.code !== 200) {
        const error = new Error(
          data.message || 'Unknown API error'
        ) as Error & {
          code?: number;
          response?: APIResponse<T>;
        };
        error.code = data.code;
        error.response = data;
        throw error;
      }

      return data.data;
    } catch (error) {
      clearTimeout(timeoutId);

      let finalError = error as Error;
      if (!skipInterceptor) {
        for (const interceptor of this.responseInterceptors) {
          if (interceptor.onRejected) {
            finalError = await interceptor.onRejected(finalError);
          }
        }
      }

      if (finalError.name === 'AbortError') {
        throw new Error('Request timeout');
      }

      this.log('error', `请求失败: ${endpoint}`, finalError);
      throw finalError;
    }
  }

  private generateRequestId(endpoint: string, options: RequestInit): string {
    const method = options.method || 'GET';
    const body = options.body ? JSON.stringify(options.body) : '';
    return `${method}:${endpoint}:${body}`;
  }

  private shouldNotRetry(error: unknown): boolean {
    if (error instanceof Error) {
      const status = (error as Error & { status?: number }).status;
      if (status && status >= 400 && status < 500) {
        return true;
      }

      if (error.name === 'AbortError' || error.message === 'Request timeout') {
        return false;
      }
    }
    return false;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private log(
    level: 'info' | 'warn' | 'error',
    message: string,
    data?: unknown
  ) {
    if (!config.isDevelopment) return;

    const styles = {
      info: 'color: #3b82f6',
      warn: 'color: #f59e0b',
      error: 'color: #ef4444',
    };

    // eslint-disable-next-line no-console
    console.log(`%c[API Client] ${message}`, styles[level], data || '');
  }

  private getAuthHeaders(): HeadersInit {
    if (typeof window === 'undefined') return {};

    const token = localStorage.getItem('auth_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  cancelRequest(requestId: string) {
    const controller = this.abortControllers.get(requestId);
    if (controller) {
      controller.abort();
      this.abortControllers.delete(requestId);
      this.pendingRequests.delete(requestId);
      this.log('warn', `请求已取消: ${requestId}`);
    }
  }

  cancelAllRequests() {
    this.abortControllers.forEach((controller, requestId) => {
      controller.abort();
      this.log('warn', `请求已取消: ${requestId}`);
    });
    this.abortControllers.clear();
    this.pendingRequests.clear();
  }

  async get<T>(
    endpoint: string,
    options?: Omit<RequestConfig, 'endpoint' | 'method'>
  ): Promise<T> {
    return this.request<T>({
      endpoint,
      ...options,
      method: 'GET',
    });
  }

  async post<T>(
    endpoint: string,
    data?: unknown,
    options?: Omit<RequestConfig, 'endpoint' | 'method' | 'body'>
  ): Promise<T> {
    return this.request<T>({
      endpoint,
      ...options,
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(
    endpoint: string,
    data?: unknown,
    options?: Omit<RequestConfig, 'endpoint' | 'method' | 'body'>
  ): Promise<T> {
    return this.request<T>({
      endpoint,
      ...options,
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(
    endpoint: string,
    options?: Omit<RequestConfig, 'endpoint' | 'method'>
  ): Promise<T> {
    return this.request<T>({
      endpoint,
      ...options,
      method: 'DELETE',
    });
  }

  async patch<T>(
    endpoint: string,
    data?: unknown,
    options?: Omit<RequestConfig, 'endpoint' | 'method' | 'body'>
  ): Promise<T> {
    return this.request<T>({
      endpoint,
      ...options,
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }
}
