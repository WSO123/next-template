#!/bin/bash

echo "===========jogo-overseas-web==========="
echo ""

# 加载系统环境变量
source /etc/profile 2>/dev/null || true

# 检查并加载 .env.production 文件
if [ -f ".env.production" ]; then
  echo -e "\033[32m加载 .env.production 文件 \033[0m"
  export $(cat .env.production | grep -v '^#' | xargs)
else
  echo -e "\033[33m警告：未找到 .env.production 文件 \033[0m"
fi

# 显示关键环境变量（用于调试）
echo "NODE_ENV: $NODE_ENV"

# 导出环境变量（如果使用 Apollo）
export NODE_ENV=${NODE_ENV:-production}

# 检查 Node.js 版本
nodeVersion=$(node -v)
echo "当前 Node.js 版本为：$nodeVersion"
if [[ $nodeVersion == "" ]]; then
  echo -e "\033[31m未安装 Node.js，请先安装 Node.js >= 18 \033[0m"
  exit 1
fi

# 检查 pnpm 是否安装
pnpmVersion=$(pnpm -v)
echo "当前 pnpm 版本为：$pnpmVersion"
if [[ $pnpmVersion == "" ]]; then
  echo "未安装 pnpm，即将开始安装"
  npm install -g pnpm
fi

# 检查 pm2 是否安装
pm2Version=$(pm2 -v)
echo "当前 pm2 版本为：$pm2Version"
if [[ $pm2Version == "" ]]; then
  echo "未安装 pm2，即将开始安装"
  sudo npm install -g pm2
fi

# 安装依赖
echo -e "\033[32m开始安装依赖... \033[0m"
# 跳过 husky 安装（生产环境不需要 git hooks）
HUSKY=0 pnpm install --frozen-lockfile --prod=false
install_status=$?
if [ $install_status -ne 0 ]; then
  echo -e "\033[31m依赖安装失败，退出部署！\033[0m"
  exit 1
fi

# 构建项目
echo -e "\033[32m开始构建项目... \033[0m"
pnpm run build
build_status=$?
if [ $build_status -ne 0 ]; then
  echo -e "\033[31m项目构建失败，退出部署！\033[0m"
  exit 1
fi

# 停止旧进程（如果存在）
echo -e "\033[33m检查并停止旧进程... \033[0m"
pm2 delete jogo-overseas-web 2>/dev/null || true

# 启动新进程
echo -e "\033[32m即将启动网站 \033[0m"
pm2 start --name "jogo-overseas-web" pnpm -- run start

# 保存 pm2 进程列表
pm2 save

# 显示进程状态
echo -e "\033[32m启动完成！进程状态如下： \033[0m"
pm2 list

# 等待服务启动
echo -e "\033[33m等待服务启动... \033[0m"
sleep 5

# 健康检查
echo -e "\033[32m执行健康检查... \033[0m"
if curl -f http://localhost:3000 > /dev/null 2>&1; then
  echo -e "\033[32m✓ 服务启动成功！ \033[0m"
else
  echo -e "\033[31m✗ 服务启动失败，请检查日志：pm2 logs jogo-overseas-web \033[0m"
  exit 1
fi

