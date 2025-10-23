# 环境变量配置说明

## 1. 创建 `.env.development` 文件

在项目根目录创建 `.env.development` 文件，内容如下：

```env
NEXT_PUBLIC_API_URL=https://api-dev.example.com
NEXT_PUBLIC_CDN_URL=https://cdn-dev.example.com
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_ENV=development
```

## 2. 创建 `.env.production` 文件

在项目根目录创建 `.env.production` 文件，内容如下：

```env
NEXT_PUBLIC_API_URL=https://api.example.com
NEXT_PUBLIC_CDN_URL=https://cdn.example.com
NEXT_PUBLIC_BASE_URL=https://yourdomain.com
NEXT_PUBLIC_ENV=production
NEXT_PUBLIC_ARMS_PID=your-arms-pid-here
```

## 3. 创建 `.env.example` 文件（可选）

用于团队共享配置模板：

```env
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_CDN_URL=
NEXT_PUBLIC_BASE_URL=
NEXT_PUBLIC_ENV=development
NEXT_PUBLIC_ARMS_PID=
```

## 环境变量说明

- `NEXT_PUBLIC_API_URL`: 后端 API 地址
- `NEXT_PUBLIC_CDN_URL`: CDN 资源地址
- `NEXT_PUBLIC_BASE_URL`: 网站域名（用于 SEO）
- `NEXT_PUBLIC_ENV`: 环境标识（development/production）
- `NEXT_PUBLIC_ARMS_PID`: 阿里云 ARMS 监控应用 PID（生产环境必填，开发环境可省略）

## 注意事项

1. 以 `NEXT_PUBLIC_` 开头的环境变量会暴露到客户端
2. 不要在这些变量中存储敏感信息（如密钥、Token）
3. 敏感信息应该存储在服务端环境变量中
4. `.env.local` 文件不会被 Git 追踪（已在 .gitignore 中）
5. **获取 ARMS PID**: 登录[阿里云 ARMS 控制台](https://arms.console.aliyun.com/) → 前端监控 → 应用列表 → 复制 PID

## 快速开始

```bash
# 1. 创建开发环境配置
cat > .env.development << 'EOF'
NEXT_PUBLIC_API_URL=https://api-dev.example.com
NEXT_PUBLIC_CDN_URL=https://cdn-dev.example.com
NEXT_PUBLIC_BASE_URL=http://localhost:3000
NEXT_PUBLIC_ENV=development
EOF

# 2. 启动开发服务器
npm run dev
```
