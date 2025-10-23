# ARMS 监控使用指南

## 快速开始

### 1. 配置环境变量

在 `.env.production` 中添加：

```bash
NEXT_PUBLIC_ENV=production
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_ARMS_PID=your-arms-pid-here
```

### 2. 设置用户信息（可选）

```typescript
import { setUser } from '@/lib/monitoring/arms';

// 用户登录后设置，方便在 ARMS 控制台按用户 ID 过滤问题
function handleLogin(user: User) {
  setUser(user.id);
}
```

## ARMS 自动监控

ARMS 会自动采集以下数据，无需手动上报：

- ✅ **JS 错误** - 所有未捕获的错误
- ✅ **API 请求** - 所有 fetch/XHR 请求
- ✅ **页面性能** - FCP, LCP, FID, CLS 等
- ✅ **资源加载** - 静态资源加载性能
- ✅ **PV/UV** - 页面访问统计
- ✅ **用户行为** - 点击、滚动等行为

## ARMS 控制台

登录阿里云 ARMS 控制台查看监控数据：

- 错误监控
- 性能监控
- API 调用监控
- 链路追踪

## 注意事项

- 只在生产环境初始化，开发环境自动跳过
- 链路追踪需要后端配合（设置 traceparent header）
- 用户登录后立即调用 `setUser()`
