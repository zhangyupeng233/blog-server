# 部署说明

## 本地开发（连接远程数据库）

1. 克隆仓库并进入项目目录，切换到 `develop` 分支。
2. 复制 `.env.example` 为 `.env`，将 `DATABASE_URL` 改为远程 MySQL 连接串（如 `mysql://user:password@host:3306/blog_system`），并填写 `JWT_SECRET` 等。
3. 安装依赖：`npm install`。
4. 生成 Prisma Client：`npx prisma generate`。
5. 在远程库执行迁移：`npx prisma migrate deploy`（需先创建数据库）。
6. 启动：`npm run start:dev`。API 文档：`http://localhost:3000/api`。

## Docker

- 构建镜像：`docker build -t blog-system .`
- 运行容器时通过 `-e` 或 env 文件传入 `DATABASE_URL`、`JWT_SECRET`、`PORT` 等。
- 健康检查：`GET /health`。

## CI/CD（GitHub Actions）

- 工作流文件：`.github/workflows/ci-cd.yml`。
- 流程：checkout → 安装依赖 → lint → 测试 → 构建 Docker 镜像 → 推送到镜像仓库。
- 敏感信息（如 `REGISTRY_TOKEN`、测试用 `DATABASE_URL`）配置为 GitHub Secrets。
- 生产库迁移不在此流水线自动执行，由发布流程或运维在目标环境执行 `prisma migrate deploy`。

## 回滚

- 应用回滚：拉取上一版本镜像并重启容器。
- 数据库：Prisma 迁移为向前兼容设计，回滚需依赖备份或手动编写向下迁移脚本。
