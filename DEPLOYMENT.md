# 部署指南

## 前置要求

### 服务器环境

- Node.js >= 18
- pnpm（脚本会自动安装）
- pm2（脚本会自动安装）
- curl（用于健康检查）

### 必需文件

- `.env.production` - 生产环境配置文件

## 部署步骤

### 1. 准备环境变量

在项目根目录创建 `.env.production` 文件：

```bash
# Next.js 环境变量配置（生产环境）
NEXT_PUBLIC_API_URL=https://api.yourdomain.com
NEXT_PUBLIC_CDN_URL=https://cdn.yourdomain.com
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
NEXT_PUBLIC_ENV=production
NEXT_PUBLIC_ENABLE_MOCK=false
NODE_ENV=production
```

### 2. 上传代码到服务器

```bash
# 方式1：使用 git
git clone <repository-url>
cd jogo-overseas-web

# 方式2：使用 rsync
rsync -avz --exclude 'node_modules' --exclude '.next' ./ user@server:/path/to/jogo-overseas-web/
```

### 3. 执行部署脚本

```bash
cd /path/to/jogo-overseas-web
./start.sh
```

## 脚本功能说明

`start.sh` 脚本会自动执行以下操作：

1. ✅ 加载环境变量（从 `.env.production` 和系统环境）
2. ✅ 检查 Node.js、pnpm、pm2 是否安装
3. ✅ 安装项目依赖（跳过 husky）
4. ✅ 构建生产版本
5. ✅ 停止旧进程（如果存在）
6. ✅ 启动新进程
7. ✅ 健康检查

## PM2 管理命令

```bash
# 查看进程状态
pm2 list

# 查看实时日志
pm2 logs jogo-overseas-web

# 查看错误日志
pm2 logs jogo-overseas-web --err

# 重启服务
pm2 restart jogo-overseas-web

# 停止服务
pm2 stop jogo-overseas-web

# 删除进程
pm2 delete jogo-overseas-web

# 监控面板
pm2 monit

# 查看详细信息
pm2 show jogo-overseas-web
```

## 设置开机自启

```bash
# 生成 pm2 启动脚本
pm2 startup

# 保存当前进程列表
pm2 save
```

## 更新部署

```bash
# 拉取最新代码
git pull

# 重新执行部署脚本
./start.sh
```

## 回滚

```bash
# 回退到上一个版本
git checkout <previous-commit>

# 重新部署
./start.sh
```

## 故障排查

### 服务启动失败

```bash
# 查看错误日志
pm2 logs jogo-overseas-web --err --lines 100

# 检查端口占用
lsof -i :3000

# 检查环境变量
pm2 show jogo-overseas-web
```

### 构建失败

```bash
# 检查 Node.js 版本
node -v  # 应该 >= 18

# 清理缓存重新构建
rm -rf node_modules .next
pnpm install
pnpm run build
```

### 内存不足

```bash
# 增加 Node.js 内存限制
pm2 delete jogo-overseas-web
pm2 start --name "jogo-overseas-web" --max-memory-restart 1G pnpm -- run start
pm2 save
```

## 性能优化

### 启用集群模式

```bash
# 停止当前进程
pm2 delete jogo-overseas-web

# 使用集群模式启动（根据 CPU 核心数）
pm2 start pnpm --name "jogo-overseas-web" -i max -- run start

# 保存配置
pm2 save
```

### 使用 PM2 配置文件

创建 `ecosystem.config.js`：

```javascript
module.exports = {
  apps: [
    {
      name: 'jogo-overseas-web',
      script: 'pnpm',
      args: 'start',
      instances: 'max',
      exec_mode: 'cluster',
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: './logs/err.log',
      out_file: './logs/out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      merge_logs: true,
    },
  ],
};
```

使用配置文件启动：

```bash
pm2 start ecosystem.config.js
pm2 save
```

## Nginx 反向代理配置

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 监控告警

```bash
# 安装 pm2-logrotate（日志轮转）
pm2 install pm2-logrotate

# 配置日志保留天数
pm2 set pm2-logrotate:retain 7

# 安装 pm2-server-monit（服务器监控）
pm2 install pm2-server-monit
```
