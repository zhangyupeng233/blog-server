# 架构说明

## 技术栈

- **框架**: NestJS + TypeScript
- **数据库**: MySQL
- **ORM**: Prisma
- **认证**: JWT (access token)，密码 bcrypt 哈希
- **API 文档**: Swagger (OpenAPI)

## 请求链路

```mermaid
sequenceDiagram
  participant Client
  participant Nest
  participant Guard
  participant Controller
  participant Service
  participant Prisma
  participant MySQL

  Client->>Nest: HTTP Request
  Nest->>Guard: 需认证路由
  Guard->>Guard: 校验 JWT
  Guard->>Controller: 注入 user
  Controller->>Service: 业务调用
  Service->>Prisma: 数据访问
  Prisma->>MySQL: SQL
  MySQL-->>Prisma: 结果
  Prisma-->>Service: 实体
  Service-->>Controller: 返回
  Controller-->>Client: JSON Response
```

## 模块划分

| 模块 | 职责 |
|------|------|
| `config` | 环境变量加载与校验 |
| `prisma` | 全局 Prisma 客户端，连接 MySQL |
| `auth` | 注册、登录、退出，JWT 签发与校验 |
| `article` | 文章 CRUD，作者校验 |
| `comment` | 评论的创建与按文章分页查询 |
| `like` | 文章点赞 / 取消点赞 |
| `health` | 健康检查（含数据库连通性） |
| `common` | 装饰器（如 CurrentUser）、全局异常过滤器 |

## 目录结构

```
src/
├── app.module.ts
├── main.ts
├── common/          # 装饰器、过滤器等
├── config/          # 配置与 env 校验
├── prisma/          # PrismaService、PrismaModule
├── auth/            # 认证
├── user/            # （预留）用户信息等
├── article/         # 文章
├── comment/         # 评论
├── like/            # 点赞
└── health/          # 健康检查
```
