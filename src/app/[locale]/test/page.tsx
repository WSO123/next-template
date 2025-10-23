'use client';

import { useState } from 'react';
import { useTestList } from '@/hooks/useTestData';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Loader2,
  RefreshCw,
  CheckCircle2,
  XCircle,
  AlertCircle,
} from 'lucide-react';

export default function TestPage() {
  const [manualRefresh, setManualRefresh] = useState(false);

  const { data, isLoading, error, refetch } = useTestList({
    page: 1,
    pageSize: 20,
  });

  const handleRefresh = async () => {
    setManualRefresh(true);
    await refetch();
    setManualRefresh(false);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold">API Test Page</h1>
          <p className="text-muted-foreground">
            测试页面 - 演示如何使用 API 架构获取外部数据
          </p>
        </div>

        {/* 功能说明卡片 */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="text-primary" size={24} />
              重要说明
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>
              <strong>关于 CORS：</strong>
              由于浏览器的同源策略限制，直接从前端请求百度等第三方网站会遇到
              CORS 错误。
            </p>
            <p>
              <strong>解决方案：</strong>
            </p>
            <ul className="ml-6 list-disc space-y-1">
              <li>在生产环境中，应该通过后端 API 作为代理来获取第三方数据</li>
              <li>使用 Next.js API Routes（`/api/*`）作为中间层</li>
              <li>或者使用专门的后端服务来处理跨域请求</li>
            </ul>
          </CardContent>
        </Card>

        {/* API 测试卡片 */}
        <Card>
          <CardHeader>
            <CardTitle>API 请求测试</CardTitle>
            <CardDescription>
              演示 React Query + API Client 的使用方式
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* 操作按钮 */}
            <div className="mb-6 flex gap-3">
              <Button
                onClick={handleRefresh}
                disabled={isLoading || manualRefresh}
                variant="default"
              >
                {isLoading || manualRefresh ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    加载中...
                  </>
                ) : (
                  <>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    刷新数据
                  </>
                )}
              </Button>
            </div>

            {/* 加载状态 */}
            {isLoading && !data && (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-primary" />
                  <p className="text-muted-foreground">正在获取数据...</p>
                </div>
              </div>
            )}

            {/* 错误状态 */}
            {error && (
              <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4">
                <div className="flex items-start gap-3">
                  <XCircle className="mt-0.5 text-destructive" size={20} />
                  <div>
                    <h3 className="mb-1 font-semibold text-destructive">
                      请求失败
                    </h3>
                    <p className="text-sm text-destructive/90">
                      {error instanceof Error ? error.message : '未知错误'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 成功状态 - 显示数据 */}
            {data && !error && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-green-600 dark:text-green-400">
                  <CheckCircle2 size={20} />
                  <span className="font-semibold">请求成功</span>
                </div>

                {/* 数据展示 */}
                <div className="rounded-lg bg-muted p-4">
                  <pre className="overflow-x-auto text-sm">
                    {JSON.stringify(data, null, 2)}
                  </pre>
                </div>

                {/* 数据详情 */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-lg border bg-card p-4">
                    <div className="mb-1 text-sm text-muted-foreground">
                      总数
                    </div>
                    <div className="text-sm">{data.total}</div>
                  </div>

                  <div className="rounded-lg border bg-card p-4">
                    <div className="mb-1 text-sm text-muted-foreground">
                      记录数量
                    </div>
                    <div className="font-mono text-sm">
                      {data.list?.length || 0}
                    </div>
                  </div>

                  <div className="rounded-lg border bg-card p-4 sm:col-span-2">
                    <div className="mb-1 text-sm text-muted-foreground">
                      数据详情
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="py-2 text-left">ID</th>
                            <th className="py-2 text-left">名称</th>
                            <th className="py-2 text-left">值</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data.list?.map((item) => (
                            <tr key={item.id} className="border-b">
                              <td className="py-2">{item.id}</td>
                              <td className="py-2">{item.name}</td>
                              <td className="py-2">{item.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 架构说明 */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>架构说明</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <h4 className="mb-2 font-semibold">本示例展示了：</h4>
              <ul className="ml-6 list-disc space-y-1 text-muted-foreground">
                <li>
                  如何在{' '}
                  <code className="rounded bg-muted px-1">
                    src/lib/api/services/
                  </code>{' '}
                  中创建 API Service
                </li>
                <li>
                  如何在{' '}
                  <code className="rounded bg-muted px-1">src/hooks/</code>{' '}
                  中创建 React Query Hook
                </li>
                <li>如何在页面组件中使用 Hook 获取数据</li>
                <li>如何处理加载、错误、成功等不同状态</li>
                <li>如何使用 ShadcnUI 组件构建 UI</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-2 font-semibold">代码位置：</h4>
              <ul className="ml-6 list-disc space-y-1 text-muted-foreground">
                <li>
                  <code className="rounded bg-muted px-1">
                    src/lib/api/services/test.ts
                  </code>{' '}
                  - API Service 层
                </li>
                <li>
                  <code className="rounded bg-muted px-1">
                    src/hooks/useTestData.ts
                  </code>{' '}
                  - React Query Hook
                </li>
                <li>
                  <code className="rounded bg-muted px-1">
                    src/app/[locale]/test/page.tsx
                  </code>{' '}
                  - 本页面
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
