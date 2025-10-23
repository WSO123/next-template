# API 模块结构

```
lib/api/
├── client.ts                 # 统一导出入口
├── types.ts                  # 所有类型定义
├── core/                     # 核心实现
│   ├── APIClient.ts         # API Client 类
│   ├── instance.ts          # 单例实例
│   └── interceptors.ts      # 默认拦截器
├── services/                 # 业务服务层
│   └── test.ts              # 示例服务
└── README.md                # 本文件
```

## 文件职责

### `client.ts` - 统一入口

导出 `apiClient` 实例和所有类型，所有其他模块从这里导入。

### `types.ts` - 类型定义

包含所有 API 相关的类型定义：

- `APIResponse<T>` - 通用响应格式
- `PaginationParams` / `PaginationResponse<T>` - 分页
- `RequestConfig` - 请求配置
- `RequestInterceptor` / `ResponseInterceptor` - 拦截器

### `core/APIClient.ts` - 核心类

包含所有请求逻辑：

- 请求方法（GET、POST、PUT、DELETE、PATCH）
- 拦截器管理
- 请求去重、自动重试、请求取消、日志输出

### `core/instance.ts` - 单例

创建并导出 `apiClient` 实例，应用默认拦截器。

### `core/interceptors.ts` - 默认拦截器

定义默认的请求/响应拦截器：

- 开发环境：添加请求时间戳
- 401 错误：自动跳转登录页

### `services/` - 业务服务

按业务领域划分的 API 服务，调用 `apiClient` 封装具体接口。

## 如何封装 API

### 1. 定义类型（在 services 文件中或单独的 types 文件）

```typescript
// services/test.ts
interface TestItem {
  id: number;
  name: string;
  value: number;
}

interface TestListParams extends PaginationParams {
  keyword?: string;
}
```

### 2. 封装服务（推荐对象形式）

```typescript
// services/test.ts
import { apiClient } from '../client';
import type { PaginationResponse } from '../types';

export const testService = {
  // GET 请求 - 列表
  getList: (params: TestListParams) => {
    return apiClient.get<PaginationResponse<TestItem>>('/api/test', params);
  },

  // GET 请求 - 详情
  getDetail: (id: string) => {
    return apiClient.get<TestItem>(`/api/test/${id}`);
  },

  // POST 请求 - 创建
  create: (data: Omit<TestItem, 'id'>) => {
    return apiClient.post<TestItem>('/api/test', data);
  },

  // PUT 请求 - 更新
  update: (id: string, data: Partial<TestItem>) => {
    return apiClient.put<TestItem>(`/api/test/${id}`, data);
  },

  // DELETE 请求 - 删除
  delete: (id: string) => {
    return apiClient.delete<void>(`/api/test/${id}`);
  },
};
```

### 3. 使用服务

```typescript
// 在组件或 Hook 中使用
import { testService } from '@/lib/api/services/test';

// 获取列表
const list = await testService.getList({ page: 1, pageSize: 20 });

// 获取详情
const item = await testService.getDetail('123');

// 创建
const newItem = await testService.create({ name: 'Test', value: 100 });

// 更新
await testService.update('123', { value: 200 });

// 删除
await testService.delete('123');
```

### 4. 配合 React Query 使用

```typescript
// hooks/useTestData.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { testService } from '@/lib/api/services/test';

export function useTestList(params: TestListParams) {
  return useQuery({
    queryKey: ['test', 'list', params],
    queryFn: () => testService.getList(params),
  });
}

export function useCreateTest() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: testService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['test', 'list'] });
    },
  });
}
```

## 直接使用 apiClient

对于简单的请求，也可以直接使用 `apiClient`：

```typescript
import { apiClient } from '@/lib/api/client';

// 基础使用
const data = await apiClient.get('/api/users');

// 带类型
interface User {
  id: string;
  name: string;
}
const user = await apiClient.get<User>('/api/users/123');

// 带配置
const result = await apiClient.post('/api/orders', orderData, {
  retry: 3,
  retryDelay: 2000,
});
```
