'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { testService } from '@/lib/api/services/test';
import type { PaginationParams } from '@/lib/api/types';
import { toast } from 'sonner';

interface TestListParams extends PaginationParams {
  keyword?: string;
}

export function useTestList(params: TestListParams) {
  return useQuery({
    queryKey: ['test', 'list', params],
    queryFn: () => testService.getList(params),
    staleTime: 60000,
  });
}

export function useTestDetail(id?: string) {
  return useQuery({
    queryKey: ['test', 'detail', id],
    queryFn: () => testService.getDetail(id!),
    enabled: !!id,
  });
}

export function useCreateTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: testService.create,
    onSuccess: () => {
      toast.success('创建成功');
      queryClient.invalidateQueries({ queryKey: ['test', 'list'] });
    },
    onError: (error: Error) => {
      toast.error(error.message || '创建失败');
    },
  });
}

export function useUpdateTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<{ name: string; value: number }>;
    }) => testService.update(id, data),
    onSuccess: () => {
      toast.success('更新成功');
      queryClient.invalidateQueries({ queryKey: ['test'] });
    },
    onError: (error: Error) => {
      toast.error(error.message || '更新失败');
    },
  });
}

export function useDeleteTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: testService.delete,
    onSuccess: () => {
      toast.success('删除成功');
      queryClient.invalidateQueries({ queryKey: ['test', 'list'] });
    },
    onError: (error: Error) => {
      toast.error(error.message || '删除失败');
    },
  });
}
