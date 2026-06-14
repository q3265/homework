# 博客论坛后端服务器

## 项目概述

这是一个基于 Node.js 和 Express 的博客论坛后端服务器，提供完整的用户认证、帖子管理和评论功能。

## 技术栈

- **Node.js** - JavaScript 运行时环境
- **Express.js** - Web 框架
- **MongoDB** - 数据库（可选，支持测试模式）
- **JWT** - 用户认证
- **bcrypt** - 密码加密
- **Multer** - 文件上传

## 功能特性

### 用户认证
- 用户注册
- 用户登录
- JWT 令牌认证
- 用户信息管理

### 帖子功能
- 创建帖子
- 获取帖子列表
- 获取单个帖子详情
- 更新帖子（仅作者）
- 删除帖子（仅作者）
- 点赞功能
- 浏览数统计

### 评论功能
- 添加评论
- 获取评论列表
- 更新评论（仅作者）
- 删除评论（仅作者）
- 嵌套评论支持

### 文件上传
- 头像上传
- 图片文件支持（JPEG、PNG、GIF）

## 安装和运行

### 1. 安装依赖

```bash
cd server
npm install
```

### 2. 配置环境变量

编辑 `.env` 文件：

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/blog-forum
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
NODE_ENV=development
MAX_FILE_SIZE=5242880
ALLOWED_FILE_TYPES=image/jpeg,image/jpg,image/png,image/gif

# 测试模式（如果没有 MongoDB）
USE_TEST_MODE=true
```

### 3. 启动服务器

```bash
# 开发模式（自动重启）
npm run dev

# 生产模式
npm start
```

## API 接口

### 用户认证

#### 注册
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "用户名",
  "email": "邮箱",
  "password": "密码"
}
```

#### 登录
```
POST /api/auth/login
Content-Type: application/json

{
  "username": "用户名或邮箱",
  "password": "密码"
}
```

#### 获取当前用户
```
GET /api/auth/me
Authorization: Bearer <token>
```

### 帖子管理

#### 获取帖子列表
```
GET /api/posts?page=1&limit=10
```

#### 获取帖子详情
```
GET /api/posts/:id
```

#### 创建帖子
```
POST /api/posts
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "帖子标题",
  "content": "帖子内容",
  "tags": ["标签1", "标签2"]
}
```

#### 更新帖子
```
PUT /api/posts/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "新标题",
  "content": "新内容",
  "tags": ["新标签"]
}
```

#### 删除帖子
```
DELETE /api/posts/:id
Authorization: Bearer <token>
```

#### 点赞帖子
```
POST /api/posts/:id/like
Authorization: Bearer <token>
```

### 评论管理

#### 获取帖子评论
```
GET /api/comments/post/:postId
```

#### 添加评论
```
POST /api/comments
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "评论内容",
  "postId": "帖子ID",
  "parentId": "父评论ID（可选）"
}
```

#### 更新评论
```
PUT /api/comments/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "content": "新评论内容"
}
```

#### 删除评论
```
DELETE /api/comments/:id
Authorization: Bearer <token>
```

### 文件上传

#### 上传头像
```
POST /api/upload/avatar
Authorization: Bearer <token>
Content-Type: multipart/form-data

avatar: <文件>
```

## 项目结构

```
server/
├── src/
│   ├── app.js              # 应用入口
│   ├── config/
│   │   └── routes.js       # 路由配置
│   ├── controllers/
│   │   ├── auth.js         # 用户认证控制器
│   │   ├── auth.test.js    # 用户认证控制器（测试模式）
│   │   ├── post.test.js    # 帖子控制器（测试模式）
│   │   └── comment.test.js # 评论控制器（测试模式）
│   ├── middleware/
│   │   └── auth.js         # 认证中间件
│   ├── models/
│   │   ├── User.js         # 用户模型
│   │   ├── Post.js         # 帖子模型
│   │   └── Comment.js      # 评论模型
│   ├── routes/
│   │   ├── auth.js         # 认证路由
│   │   ├── posts.js        # 帖子路由
│   │   ├── comments.js     # 评论路由
│   │   └── upload.js       # 上传路由
│   └── utils/
│       ├── db.js           # 数据库连接
│       └── testDB.js       # 内存数据库（测试）
├── .env                    # 环境变量
├── package.json            # 项目配置
└── uploads/                # 上传文件目录
```

## 测试模式

项目支持测试模式，使用内存数据库，无需安装 MongoDB。

### 启用测试模式

在 `.env` 文件中设置：
```env
USE_TEST_MODE=true
```

### 测试模式特性
- 数据存储在内存中
- 服务器重启后数据会丢失
- 适合开发和测试
- 不需要 MongoDB 安装

## 安全性

### 已实现
- 密码加密存储
- JWT 令牌认证
- 请求频率限制
- 文件类型验证
- 文件大小限制

### 生产环境建议
- 使用环境变量存储敏感信息
- 更换 JWT_SECRET
- 启用 HTTPS
- 实现更严格的文件验证
- 添加请求日志
- 实现速率限制
- 添加 CSRF 保护

## 开发说明

### 添加新功能

1. 在 `models/` 中创建数据模型
2. 在 `controllers/` 中实现业务逻辑
3. 在 `routes/` 中定义路由
4. 在 `config/routes.js` 中注册路由

### 测试

```bash
# 运行测试
npm test

# 启动开发服务器
npm run dev
```

## 故障排除

### MongoDB 连接失败
- 检查 MongoDB 是否运行
- 检查 MONGODB_URI 是否正确
- 尝试使用测试模式

### 端口被占用
- 修改 `.env` 中的 PORT
- 或者关闭占用端口的程序

### 文件上传失败
- 检查 uploads 目录权限
- 检查文件大小限制
- 检查文件类型限制

## 许可证

MIT License