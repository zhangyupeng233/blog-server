# 博客系统后端

基于 NestJS + TypeScript + MySQL + Prisma 的博客 API，提供注册、登录、文章 CRUD、评论与点赞等功能。

## 技术栈

- **框架**: NestJS + TypeScript
- **数据库**: MySQL
- **ORM**: Prisma
- **认证**: JWT，密码 bcrypt 哈希
- **文档**: Swagger (`/api`)

## 本地开发（连接远程数据库）

1. 克隆并进入项目，切换到开发分支：
   ```bash
   git clone https://github.com/zhaoyupeng/blog-system.git
   cd blog-system
   git checkout develop
   ```

2. 安装依赖并配置环境变量：
   ```bash
   npm install
   cp .env.example .env
   ```
   编辑 `.env`，将 `DATABASE_URL` 改为远程 MySQL 连接串，并填写 `JWT_SECRET`。

3. 生成 Prisma Client 并执行迁移：
   ```bash
   npx prisma generate
   npx prisma migrate deploy
   ```

4. 启动：
   ```bash
   npm run start:dev
   ```

- 接口根地址: `http://localhost:3000`
- API 文档: `http://localhost:3000/api`
- 健康检查: `GET /health`

## 主要脚本

| 命令 | 说明 |
|------|------|
| `npm run start:dev` | 开发模式（热重载） |
| `npm run build` | 构建 |
| `npm run start:prod` | 生产运行 |
| `npm run lint` | 代码检查 |
| `npm run test` | 单元测试 |
| `npm run test:e2e` | 端到端测试 |

## 文档

- [架构说明](docs/ARCHITECTURE.md)
- [开发规范](docs/STANDARDS.md)
- [部署说明](docs/DEPLOYMENT.md)

## 接口概览（第一版）

- **认证**: `POST /auth/register`、`POST /auth/login`、`POST /auth/logout`
- **文章**: `GET/POST /articles`，`GET/PATCH/DELETE /articles/:id`
- **评论**: `GET/POST /articles/:articleId/comments`
- **点赞**: `POST /articles/:id/like`、`DELETE /articles/:id/like`

除注册、登录、文章列表/详情、评论列表外，其余接口需在 Header 中携带 `Authorization: Bearer <token>`。
