import { APIClient } from './APIClient';
import {
  defaultRequestInterceptors,
  defaultResponseInterceptors,
} from './interceptors';

export const apiClient = new APIClient();

defaultRequestInterceptors.forEach((interceptor) => {
  apiClient.useRequestInterceptor(interceptor);
});

defaultResponseInterceptors.forEach((interceptor) => {
  apiClient.useResponseInterceptor(interceptor);
});
