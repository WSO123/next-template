import { apiClient } from '../client';
import type { PaginationParams, PaginationResponse } from '../types';

interface TestItem {
  id: number;
  name: string;
  value: number;
}

interface TestListParams extends PaginationParams {
  keyword?: string;
}

export const testService = {
  getList: (_params: TestListParams) => {
    return apiClient.get<PaginationResponse<TestItem>>('/api/mock/test', {
      retry: 2,
    });
  },

  getDetail: (id: string) => {
    return apiClient.get<TestItem>(`/api/mock/test/${id}`);
  },

  create: (data: Omit<TestItem, 'id'>) => {
    return apiClient.post<TestItem>('/api/mock/test', data);
  },

  update: (id: string, data: Partial<TestItem>) => {
    return apiClient.put<TestItem>(`/api/mock/test/${id}`, data);
  },

  delete: (id: string) => {
    return apiClient.delete<void>(`/api/mock/test/${id}`);
  },
};
