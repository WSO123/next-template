import { config } from '@/lib/constants';
import type {
  RequestConfig,
  RequestInterceptor,
  ResponseInterceptor,
} from '../types';

export const defaultRequestInterceptors: RequestInterceptor[] = [];
export const defaultResponseInterceptors: ResponseInterceptor[] = [];

if (config.isDevelopment) {
  defaultRequestInterceptors.push({
    onFulfilled: (reqConfig: RequestConfig) => {
      (reqConfig as RequestConfig & { timestamp?: number }).timestamp =
        Date.now();
      return reqConfig;
    },
  });
}

defaultResponseInterceptors.push({
  onRejected: async (error: Error) => {
    const status = (error as Error & { status?: number }).status;

    // 401 未授权：跳转登录
    if (status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
    }

    return error;
  },
});
