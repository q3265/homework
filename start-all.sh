#!/bin/bash

echo "🚀 启动博客论坛系统..."

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误：未安装 Node.js"
    echo "请访问 https://nodejs.org/ 下载安装"
    exit 1
fi

# 检查 npm 是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 错误：未安装 npm"
    exit 1
fi

echo "✅ Node.js 和 npm 已安装"

# 进入服务器目录
cd server

# 检查依赖是否已安装
if [ ! -d "node_modules" ]; then
    echo "📦 安装服务器依赖..."
    npm install
    if [ $? -ne 0 ]; then
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo "✅ 依赖安装成功"
else
    echo "✅ 依赖已安装"
fi

# 创建必要的目录
if [ ! -d "uploads" ]; then
    mkdir -p uploads
    echo "✅ 创建 uploads 目录"
fi

# 检查 .env 文件是否存在
if [ ! -f ".env" ]; then
    echo "⚠️  .env 文件不存在，创建默认配置..."
    cat > .env << EOF
PORT=3000
MONGODB_URI=mongodb://localhost:27017/blog-forum
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/jpg,image/png,image/gif
USE_TEST_MODE=true
EOF
    echo "✅ 创建 .env 文件"
fi

echo ""
echo "🌟 启动后端服务器..."
echo "📡 服务器地址: http://localhost:3000"
echo ""
echo "💡 使用提示："
echo "  - 按 Ctrl+C 停止服务器"
echo "  - 查看前端页面: 在浏览器中打开 index.html"
echo "  - 测试模式已启用，数据存储在内存中"
echo ""

# 启动服务器
npm start