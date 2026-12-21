<p align="center">
  <img src="assets/brand/scansci-logo.webp" alt="ScanSci" width="288">
</p>

<div align="center">

# ScanSci Portal

**简体中文** · [English](./README.en.md)

**[打开 ScanSci 科研工具导航](https://www.scansci.com/)**，按任务查找论文、科学数据、期刊信息和绘图素材。每张工具卡片会带你到对应的网站或使用指南。

</div>

## 先找一件工具

如果你在准备组会，先打开 **Paper Atlas**，用一篇熟悉的论文查找相关研究。需要在幻灯片中画示意图时，再打开**科研素材库**，按对象检索可编辑的 SVG。

| 任务 | 入口 | 可以得到什么 |
| --- | --- | --- |
| 追踪相关研究 | [Paper Atlas](https://paperatlas.scansci.com/) | 论文图谱与候选阅读清单 |
| 查找公开数据 | [DataRaven](https://dataset.scansci.com/) | 原始数据记录和来源链接 |
| 核对期刊信息 | [Journal Scout](https://journal.scansci.com/) | 期刊分区、影响因子等指标 |
| 制作科研插图 | [科研素材库](https://www.scansci.com/symbols/) | 可按部件编辑的 SVG |
| 让 Agent 参与工作 | [科研 Agent 拓展](https://skills.scansci.com/) | Skill、插件、MCP 和 CLI 的项目入口 |

## 账号与数据

可通过邮箱验证码注册或登录，也可用 GitHub OAuth 登录或关联已有账号。门户提供收藏和最近使用记录。各应用的安装要求、数据来源与使用限制以它们自己的文档为准。

## 目录

| 维护对象 | 路径 |
| --- | --- |
| GitHub Pages 前端 | `index.html`、`styles.css`、`app.js` |
| 工具卡片与封面 | [应用列表](data/apps.json)、[封面目录](assets/covers/) |
| 认证、会话与使用记录 | [Cloudflare Worker](worker/) 与 D1 |

### 上新流程

先部署新工具，确认入口可用，再按现有记录的格式更新 `data/apps.json`，添加封面、名称、说明、地址和分类。提交发布后，在首页核对卡片和跳转地址。

## 架构

GitHub Pages 提供 `www.scansci.com` 前端，Cloudflare Worker 处理同域 `www.scansci.com/api/*`，数据由 Cloudflare D1 保存。同域路由无需额外的跨域配置。

### API（Worker）

- `GET /api/auth/github/start`
- `GET /api/auth/github/link/start`
- `GET /api/auth/github/callback`
- `POST /api/auth/email/request-code`
- `POST /api/auth/email/verify-code`
- `POST /api/auth/logout`
- `GET /api/me`
- `POST /api/actions`
- `GET /api/actions?type=favorite|recent`

### 安全策略

GitHub OAuth 使用授权码和 PKCE。`client_secret` 只保存在 Worker Secrets。会话 Cookie 设置 `HttpOnly`、`Secure` 与 `SameSite=Lax`。POST 写请求检查 `Origin`。

## Worker 部署

1. 在 Cloudflare 建立 D1 数据库，把 `database_id` 写入 `worker/wrangler.toml`。按[部署说明](DEPLOYMENT.md)初始化 `worker/sql/0001_init.sql` 和 `0002_auth_methods.sql`，并核对当前功能所需的后续迁移。
2. 设置 Worker Secrets，包括 `GITHUB_CLIENT_ID`、`GITHUB_CLIENT_SECRET`、`JWT_SECRET`、`RESEND_API_KEY` 和 `EMAIL_FROM`。
3. 部署 Worker，绑定 `www.scansci.com/api/*`，核对 GitHub OAuth 的回调地址。

本地开发时，在仓库根目录用 Wrangler 启动独立的本地数据库和服务。

```bash
cd worker
wrangler d1 migrations apply scansci_auth --local
wrangler dev
```

## 作者名片

<p align="center">
  <a href="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp"><img src="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp" width="800" alt="川柏同学的名片，含 GitHub 账号 Rimagination 和微信二维码。点击查看原图。"></a>
</p>

## Star History

<p align="center">
  <a href="https://www.star-history.com/?repos=Rimagination%2Fscansci-portal&amp;type=date&amp;legend=top-left">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Rimagination%2Fscansci-portal&amp;type=date&amp;legend=top-left&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Rimagination%2Fscansci-portal&amp;type=date&amp;legend=top-left&amp;theme=light" width="720" alt="GitHub Star 变化曲线 · Rimagination/scansci-portal">
    </picture>
  </a>
</p>

[查看交互版 Star History](https://www.star-history.com/?repos=Rimagination%2Fscansci-portal&type=date&legend=top-left)
