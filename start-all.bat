@echo off
chcp 65001 > nul
echo 🚀 启动博客论坛系统...

REM 检查 Node.js 是否安装
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 错误：未安装 Node.js
    echo 请访问 https://nodejs.org/ 下载安装
    pause
    exit /b 1
)

REM 检查 npm 是否安装
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 错误：未安装 npm
    pause
    exit /b 1
)

echo ✅ Node.js 和 npm 已安装

REM 进入服务器目录
cd server

REM 检查依赖是否已安装
if not exist "node_modules" (
    echo 📦 安装服务器依赖...
    call npm install
    if %errorlevel% neq 0 (
        echo ❌ 依赖安装失败
        pause
        exit /b 1
    )
    echo ✅ 依赖安装成功
) else (
    echo ✅ 依赖已安装
)

REM 创建必要的目录
if not exist "uploads" (
    mkdir uploads
    echo ✅ 创建 uploads 目录
)

REM 检查 .env 文件是否存在
if not exist ".env" (
    echo ⚠️  .env 文件不存在，创建默认配置...
    (
        echo PORT=3000
        echo MONGODB_URI=mongodb://localhost:27017/blog-forum
        echo JWT_SECRET=your-secret-key-change-this-in-production
        echo JWT_EXPIRE=7d
        echo NODE_ENV=development
        echo MAX_FILE_SIZE=5242880
        echo ALLOWED_FILE_TYPES=image/jpeg,image/jpg,image/png,image/gif
        echo USE_TEST_MODE=true
    ) > .env
    echo ✅ 创建 .env 文件
)

echo.
echo 🌟 启动后端服务器...
echo 📡 服务器地址: http://localhost:3000
echo.
echo 💡 使用提示：
echo   - 按 Ctrl+C 停止服务器
echo   - 查看前端页面：在浏览器中打开 index.html
echo   - 测试模式已启用，数据存储在内存中
echo.

REM 启动服务器
call npm start
pause