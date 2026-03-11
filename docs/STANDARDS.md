# 开发规范

## 目录与命名

- 按资源划分模块，每模块包含：`*.module.ts`、`*.controller.ts`、`*.service.ts`，可选 `dto/`、`guards/`、`strategies/`。
- 文件名：kebab-case（如 `create-article.dto.ts`）。
- 类名：PascalCase（如 `CreateArticleDto`、`ArticleService`）。

## 分支与提交

- 开发在 `develop` 分支进行，稳定后合并到 `main`。
- 提交信息建议：`feat: 简述` / `fix: 简述` / `docs: 简述`。

## API 设计

- REST 风格：资源名词复数（如 `/articles`、`/auth/login`）。
- 状态码：200 成功、201 创建成功、400 参数错误、401 未认证、403 无权限、404 不存在、409 冲突、500 服务器错误。
- 错误响应体统一为：`{ statusCode, message[], error, path, timestamp }`。

## 环境与配置

- 敏感信息不提交，使用 `.env`（不纳入版本控制），仓库内仅保留 `.env.example`。
- 必填环境变量：`DATABASE_URL`、`JWT_SECRET`；可选：`JWT_EXPIRES_IN`、`PORT`、`NODE_ENV`。
