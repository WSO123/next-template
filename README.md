#  Overseas Web

> 高可用、易维护、符合工程最佳实践的 Next.js 14 游戏饰品交易平台前端

## 技术栈

### 核心框架

- **Next.js 14.2.15** (App Router) + **React 18.3.1** + **TypeScript 5.6.3**
- **Tailwind CSS 3.4.14** - 快速迭代、响应式、工具优先
- **SCSS Module** - 精细控制和高度自定义（支持变量、嵌套、Mixin）
- **ShadcnUI** - 基础 UI 组件库（按需添加）

### 状态与数据管理

- **Zustand 5.0.1** - 轻量状态管理
- **React Query 5.59.16** - 服务端状态、缓存、轮询
- **fetch (原生)** - 统一 HTTP 客户端

### 国际化与主题

- **next-intl 3.23.5** - App Router 原生国际化（支持 en, pt-BR, zh-CN）
- **next-themes 0.4.3** - 主题切换（亮/暗模式）

### UI 增强库

- **lucide-react 0.454.0** - 现代图标库
- **framer-motion 11.11.11** - 流畅动画库
- **sonner 1.7.1** - Toast 通知组件
- **react-hook-form 7.53.2** + **zod 3.23.8** - 表单处理和验证

## 目录结构

```
jogo-overseas-web/
├── src/
│   ├── app/                      # Next.js 14 App Router
│   │   ├── _components/          # 全局 Providers
│   │   │   └── Providers.tsx
│   │   ├── [locale]/             # 国际化路由
│   │   │   ├── layout.tsx        # 根布局
│   │   │   ├── page.tsx          # 首页
│   │   │   ├── error.tsx         # 错误边界
│   │   │   ├── loading.tsx       # 加载状态
│   │   │   └── not-found.tsx     # 404 页面
│   │   ├── sitemap.ts            # 动态 Sitemap
│   │   └── robots.ts             # SEO 爬虫配置
│   ├── components/
│   │   ├── ui/                   # ShadcnUI 组件
│   │   ├── common/               # 通用组件
│   │   │   ├── Header/
│   │   │   ├── Footer/
│   │   │   ├── ThemeToggle/
│   │   │   └── LocaleSwitcher/
│   │   └── features/             # 业务组件
│   ├── lib/
│   │   ├── api/                  # API 封装
│   │   │   ├── client.ts         # APIClient 类
│   │   │   ├── types.ts          # API 类型
│   │   │   └── services/         # Service 层
│   │   ├── contexts/             # React Context
│   │   ├── store/                # Zustand stores
│   │   └── constants/            # 常量配置
│   ├── hooks/                    # 自定义 Hooks
│   │   ├── useDebounce.ts
│   │   ├── useMediaQuery.ts
│   │   ├── useLocalStorage.ts
│   │   └── useMarketData.ts
│   ├── utils/                    # 工具函数
│   │   ├── cn.ts                 # 类名合并
│   │   ├── format.ts             # 格式化工具
│   │   └── request.ts            # 请求辅助
│   ├── styles/                   # 样式文件
│   │   ├── globals.scss          # 全局样式
│   │   ├── variables.scss        # CSS Variables
│   │   └── mixins.scss           # SCSS Mixins
│   ├── types/                    # 类型定义
│   ├── i18n.ts                   # 国际化配置
│   └── middleware.ts             # Next.js 中间件
├── locales/                      # 翻译文件
│   ├── en/
│   ├── pt-BR/
│   └── zh-CN/
├── public/                       # 静态资源
├── .husky/                       # Git hooks
└── ...配置文件
```

## 开始使用

### 安装依赖

```bash
npm install
# 或
pnpm install
```

### 配置环境变量

复制 `.env.example` 并重命名为 `.env.development`：

```bash
NEXT_PUBLIC_API_URL=https://api-dev.example.com
NEXT_PUBLIC_CDN_URL=https://cdn-dev.example.com
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_ENV=development
```

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

支持的语言路由：

- `/en` - English
- `/pt-BR` - Português (Brasil)
- `/zh-CN` - 简体中文

### 构建生产版本

```bash
npm run build
npm run start
```

### 代码检查和格式化

```bash
# ESLint 检查
npm run lint

# Prettier 格式化
npm run format
```

## 主题系统

项目内置亮色/暗色主题切换，基于 **CSS Variables** 和 **next-themes**。

### 使用主题色

```tsx
// Tailwind 方式
<div className="bg-background text-foreground">
  <h1 className="text-primary">标题</h1>
  <p className="text-muted-foreground">描述</p>
</div>

// SCSS Module 方式
.card {
  background: hsl(var(--background));
  color: hsl(var(--foreground));
}
```

### 业务主题色

- `text-price-up` / `--price-up` - 涨价绿
- `text-price-down` / `--price-down` - 跌价红
- `text-rarity-legendary` / `--rarity-legendary` - 传说橙
- `text-rarity-epic` / `--rarity-epic` - 史诗紫

## 国际化

### 添加翻译

在 `locales/{语言}/common.json` 中添加翻译：

```json
{
  "nav": {
    "home": "Home"
  }
}
```

### 使用翻译

```tsx
import { useTranslations } from 'next-intl';

export function Component() {
  const t = useTranslations('common');
  return <h1>{t('nav.home')}</h1>;
}
```

## 添加 ShadcnUI 组件

```bash
npx shadcn@latest add [component-name]

# 示例：添加 input 组件
npx shadcn@latest add input
```

## 核心功能

### API 请求

增强版 API Client 提供企业级功能：**拦截器、自动重试、请求去重、请求取消、日志**等。

#### 基础使用

```typescript
import { apiClient } from '@/lib/api/client';

// GET 请求
const data = await apiClient.get('/items');

// POST 请求
const result = await apiClient.post('/orders', { itemId: '123' });

// PUT 请求
const updated = await apiClient.put('/users/123', { name: 'John' });

// DELETE 请求
await apiClient.delete('/items/123');
```

#### 高级功能

**1. 自动重试**

```typescript
// 失败后自动重试 3 次，每次延迟 2 秒
const data = await apiClient.get('/items', {
  retry: 3,
  retryDelay: 2000,
});
```

**2. 请求去重**

```typescript
// 相同请求自动去重，只发送一次
const promise1 = apiClient.get('/items?page=1');
const promise2 = apiClient.get('/items?page=1'); // 复用第一个请求
```

**3. 请求取消**

```typescript
// 取消指定请求
const requestId = 'my-request';
apiClient.get('/items', { requestId });
apiClient.cancelRequest(requestId);

// 取消所有请求
apiClient.cancelAllRequests();
```

**4. 拦截器**

```typescript
// 请求拦截器：添加自定义 Header
apiClient.useRequestInterceptor({
  onFulfilled: (config) => {
    config.headers = { ...config.headers, 'X-Custom': 'value' };
    return config;
  },
});

// 响应拦截器：统一错误处理
apiClient.useResponseInterceptor({
  onRejected: async (error) => {
    if (error.status === 403) {
      toast.error('权限不足');
    }
    return error;
  },
});
```

**5. 开发日志**

开发环境自动输出彩色日志：

```
[API Client] 请求开始: GET /items  (蓝色)
[API Client] 请求去重: /items      (蓝色)
[API Client] 请求完成: /items (234ms) (蓝色)
[API Client] 重试请求 (1/3): /items (黄色)
[API Client] 请求超时: /items      (红色)
```

📖 **完整文档**: 查看 [`src/lib/api/API_CLIENT_GUIDE.md`](./src/lib/api/API_CLIENT_GUIDE.md)

### React Query Hooks

React Query 提供三个核心 API：

#### 1. `useQuery` - 查询数据（GET 请求）

用于读取数据的场景，自动管理缓存、loading、error 状态。

```typescript
import { useTestList, useTestDetail } from '@/hooks/useTestData';

// 示例 1：获取列表
function TestList() {
  const { data, isLoading, isError, error } = useTestList({
    page: 1,
    pageSize: 20,
  });

  if (isLoading) return <div>加载中...</div>;
  if (isError) return <div>错误: {error.message}</div>;

  return (
    <div>
      {data?.list.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}

// 示例 2：依赖查询（只有 id 存在时才请求）
function TestDetail({ id }: { id?: string }) {
  const { data } = useTestDetail(id); // enabled: !!id

  return <div>{data?.name}</div>;
}
```

#### 2. `useMutation` - 修改数据（POST/PUT/DELETE 请求）

用于创建、更新、删除等修改操作，支持成功/失败回调。

```typescript
import { useCreateTest } from '@/hooks/useTestData';

function CreateButton() {
  const createTest = useCreateTest();

  const handleCreate = () => {
    createTest.mutate(
      { name: 'Test', value: 100 },
      {
        onSuccess: (data) => {
          console.log('创建成功', data);
        },
      }
    );
  };

  return (
    <button onClick={handleCreate} disabled={createTest.isPending}>
      {createTest.isPending ? '创建中...' : '创建'}
    </button>
  );
}
```

#### 3. `useQueryClient` - 操作缓存

用于手动刷新、更新、预取缓存数据。

```typescript
import { useQueryClient } from '@tanstack/react-query';
import { testService } from '@/lib/api/services/test';

function RefreshButton() {
  const queryClient = useQueryClient();

  // 失效缓存（触发重新请求）
  const handleRefresh = () => {
    queryClient.invalidateQueries({ queryKey: ['test', 'list'] });
  };

  // 手动设置缓存数据（乐观更新）
  const handleOptimisticUpdate = (newItem) => {
    queryClient.setQueryData(['test', 'list'], (oldData) => ({
      ...oldData,
      list: [...oldData.list, newItem],
    }));
  };

  // 预取数据（提前加载下一页）
  const handlePrefetch = () => {
    queryClient.prefetchQuery({
      queryKey: ['test', 'list', { page: 2 }],
      queryFn: () => testService.getList({ page: 2, pageSize: 20 }),
    });
  };

  return <button onClick={handleRefresh}>刷新数据</button>;
}
```

**三者配合使用：**

```typescript
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { testService } from '@/lib/api/services/test';
import { useTestList } from '@/hooks/useTestData';

function TestPage() {
  const queryClient = useQueryClient();

  // 1. 查询数据
  const { data: items } = useTestList({ page: 1, pageSize: 20 });

  // 2. 修改数据
  const createTest = useMutation({
    mutationFn: testService.create,
    onSuccess: () => {
      // 3. 修改成功后刷新缓存
      queryClient.invalidateQueries({ queryKey: ['test', 'list'] });
    },
  });

  return <div>{/* 组件内容 */}</div>;
}
```

### Zustand 状态管理

```typescript
import { useCartStore } from '@/lib/store';

function Cart() {
  const { items, addItem, getTotalPrice } = useCartStore();

  return <div>Total: ${getTotalPrice()}</div>;
}
```

## Git 工作流

项目配置了以下 Git Hooks：

- **pre-commit**: 自动运行 ESLint 和 Prettier
- **commit-msg**: 检查 Commit Message 规范

### Commit Message 规范

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
test: 测试相关
chore: 构建/工具链更新
perf: 性能优化
```

示例：

```bash
git commit -m "feat: add user login page"
git commit -m "fix: resolve theme toggle issue"
```

## 技术决策

### 为什么选择 App Router？

- 服务端组件减少客户端 JS 体积
- 嵌套布局、平行路由更灵活
- Next.js 14 官方推荐方向

### 为什么 Tailwind 和 SCSS 并存？

- Tailwind：快速原型、响应式（80% 场景）
- SCSS Module：复杂动画、精细控制（20% 场景）
- 两者通过 `cn()` 无缝结合

### 为什么 Zustand + React Query？

- 职责分离：UI 状态 vs 服务端状态
- 轻量简洁：比 Redux 更易用
- 自动缓存、重试、轮询
