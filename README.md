# ScanSci Portal

**[打开 ScanSci 科研工具导航](https://www.scansci.com/)**，按任务查找文献检索、科研绘图和学术汇报工具。维护者要更新应用卡片，可以从 [应用列表](data/apps.json) 开始。

**[Browse the ScanSci research tools portal](https://www.scansci.com/)** for literature search, scientific illustration and academic presentations. This repository contains the GitHub Pages frontend and the Cloudflare Worker API for accounts and usage events. Edit the catalog here and follow each tool's own documentation for installation.

支持两种账号路径：

- 邮箱验证码注册/登录
- GitHub OAuth 登录，或登录后关联 GitHub

## 目录

- `index.html` / `styles.css` / `app.js`：门户前端（GitHub Pages）
- `data/apps.json`：应用卡片数据源
- `assets/covers/`：卡片封面
- `worker/`：Cloudflare Worker + D1（OAuth、会话、用户行为）

## 架构

- 前端：`www.scansci.com`（GitHub Pages）
- API：`www.scansci.com/api/*`（Cloudflare Worker 路由）
- 数据库：Cloudflare D1

这样前端调用 `/api/*` 是同域路径，不需要额外 CORS 配置。

## API（Worker）

- `GET /api/auth/github/start`
- `GET /api/auth/github/link/start`
- `GET /api/auth/github/callback`
- `POST /api/auth/email/request-code`
- `POST /api/auth/email/verify-code`
- `POST /api/auth/logout`
- `GET /api/me`
- `POST /api/actions`
- `GET /api/actions?type=favorite|recent`

## 安全策略

- GitHub OAuth 使用 Authorization Code + PKCE
- `client_secret` 仅存放在 Worker Secrets
- 会话使用 `HttpOnly + Secure + SameSite=Lax` Cookie
- 写接口（POST）校验 `Origin`（同源请求）

## Worker 部署

1. 在 Cloudflare 创建 D1 数据库并执行 `worker/sql/0001_init.sql`
2. 编辑 `worker/wrangler.toml`：填入 `database_id`
3. 设置 secrets：
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET`
   - `JWT_SECRET`
   - `RESEND_API_KEY`
   - `EMAIL_FROM`
4. 部署 Worker 并绑定路由 `www.scansci.com/api/*`

本地开发示例：

```bash
cd worker
wrangler d1 migrations apply scansci_auth --local
wrangler dev
```

## 上新流程

1. 新应用独立部署到二级域名
2. 在 `data/apps.json` 新增一条记录
3. 提交后门户自动新增卡片
