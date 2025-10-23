# 快速开始指南

## 项目已完成搭建

恭喜！Next.js 14 前端基础架构已完整搭建完成。以下是已实现的功能：

### 已完成的功能

- **核心框架配置**：Next.js 14 + React 18 + TypeScript
- **样式系统**：Tailwind CSS + SCSS Module + CSS Variables
- **国际化系统**：支持 English、Português (Brasil)、简体中文
- **主题系统**：亮色/暗色模式切换
- **状态管理**：Zustand + React Query
- **API 层**：统一的 fetch 封装 + Service 层
- **UI 组件库**：ShadcnUI (Button, Card, Dialog, Dropdown Menu)
- **通用组件**：Header, Footer, ThemeToggle, LocaleSwitcher
- **工具函数**：cn, format, request helpers
- **自定义 Hooks**：useDebounce, useMediaQuery, useLocalStorage, useMarketData
- **代码规范**：ESLint + Prettier + Husky + Commitlint
- **SEO 优化**：Sitemap, Robots.txt, hreflang

### 目录结构

```
jogo-overseas-web/
├── src/
│   ├── app/                    # Next.js App Router
│   ├── components/             # UI 组件
│   │   ├── ui/                 # ShadcnUI 组件
│   │   ├── common/             # 通用组件
│   │   └── features/           # 业务组件（待扩展）
│   ├── lib/                    # 业务逻辑
│   │   ├── api/                # API 层
│   │   ├── store/              # Zustand 状态
│   │   ├── contexts/           # React Context
│   │   └── constants/          # 常量配置
│   ├── hooks/                  # 自定义 Hooks
│   ├── utils/                  # 工具函数
│   ├── styles/                 # 样式文件
│   └── types/                  # 类型定义
├── locales/                    # 翻译文件
│   ├── en/
│   ├── pt-BR/
│   └── zh-CN/
└── public/                     # 静态资源
```

## 立即体验

### 1. 启动开发服务器

```bash
npm run dev
```

访问：[http://localhost:3000/en](http://localhost:3000/en)

### 2. 测试多语言

- 英语：[http://localhost:3000/en](http://localhost:3000/en)
- 葡萄牙语：[http://localhost:3000/pt-BR](http://localhost:3000/pt-BR)
- 简体中文：[http://localhost:3000/zh-CN](http://localhost:3000/zh-CN)

### 3. 测试主题切换

点击右上角的主题切换按钮，在浅色/暗色/系统模式之间切换。

### 4. 测试语言切换

点击右上角的语言切换按钮，在三种语言之间切换。

## 下一步开发

### 1. 添加业务页面

在 `src/app/[locale]/` 下创建新页面：

```bash
# 示例：创建市场页面
mkdir -p src/app/[locale]/market
touch src/app/[locale]/market/page.tsx
```

### 2. 添加业务组件

在 `src/components/features/` 下创建业务组件：

```bash
# 示例：创建商品卡片组件
mkdir -p src/components/features/market/ItemCard
touch src/components/features/market/ItemCard/index.tsx
touch src/components/features/market/ItemCard/ItemCard.module.scss
```

### 3. 添加 API Service

在 `src/lib/api/services/` 下创建新的 service：

```typescript
// src/lib/api/services/user.ts
import { apiClient } from '../client';

export const userService = {
  getProfile: () => apiClient.get('/user/profile'),
  updateProfile: (data) => apiClient.put('/user/profile', data),
};
```

### 4. 添加翻译

在 `locales/{语言}/` 下添加翻译文件：

```json
// locales/en/market.json
{
  "title": "Marketplace",
  "filter": {
    "search": "Search items...",
    "sort": "Sort by"
  }
}
```

然后在 `locales/en/index.ts` 中导出：

```typescript
import market from './market.json';

export default {
  common,
  error,
  validation,
  market, // 新增
};
```

### 5. 添加 ShadcnUI 组件

```bash
# 查看所有可用组件
npx shadcn@latest add --help

# 添加你需要的组件
npx shadcn@latest add input
npx shadcn@latest add select
npx shadcn@latest add table
```

## 常用命令

```bash
# 开发
npm run dev           # 启动开发服务器
npm run build         # 构建生产版本
npm run start         # 启动生产服务器

# 代码质量
npm run lint          # ESLint 检查
npm run format        # Prettier 格式化

# 添加组件
npx shadcn@latest add [component-name]

# Git 提交（会自动触发 lint-staged）
git add .
git commit -m "feat: add new feature"
```

## 样式开发

### Tailwind 方式（推荐快速开发）

```tsx
export function Button() {
  return (
    <button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90">
      Click me
    </button>
  );
}
```

### SCSS Module 方式（复杂样式）

```scss
// Button.module.scss
.button {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  background: hsl(var(--primary));

  &:hover {
    background: hsl(var(--primary) / 0.9);
  }

  &.large {
    padding: 0.75rem 1.5rem;
  }
}
```

```tsx
import styles from './Button.module.scss';
import { cn } from '@/utils/cn';

export function Button({ large }) {
  return (
    <button className={cn(styles.button, large && styles.large)}>
      Click me
    </button>
  );
}
```

## 调试工具

### React Query DevTools

开发模式下自动启用，可以在浏览器中查看所有查询状态。

### 浏览器控制台

- 查看路由：`console.log(window.location.pathname)`
- 查看主题：检查 `<html>` 标签的 `class` 属性
- 查看翻译：检查页面文本是否正确切换

## 参考文档

- **Next.js 14**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **ShadcnUI**: https://ui.shadcn.com
- **React Query**: https://tanstack.com/query/latest
- **next-intl**: https://next-intl-docs.vercel.app
- **Zustand**: https://zustand-demo.pmnd.rs

## 常见问题

### Q: 开发服务器启动失败？

A: 确保 Node.js 版本 >= 18，并且已正确安装依赖：

```bash
node -v  # 检查 Node 版本
rm -rf node_modules .next
npm install
```

### Q: 路由访问 404？

A: 确保使用带 locale 的路径，如 `/en`、`/pt-BR`、`/zh-CN`

### Q: 主题切换不生效？

A: 检查浏览器控制台是否有错误，确认 `ThemeProvider` 已正确配置

### Q: 翻译显示 key 而不是内容？

A: 检查 `locales/{语言}/index.ts` 是否正确导出了翻译文件

## 开始构建你的应用吧！

所有基础架构已准备就绪，现在可以专注于业务功能开发了！

如有问题，请查看 `README.md` 或 `next-js-frontend-infrastructure.plan.md` 获取详细文档。
