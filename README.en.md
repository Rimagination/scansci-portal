<p align="center">
  <img src="assets/brand/scansci-logo.webp" alt="ScanSci" width="288">
</p>

<div align="center">

# ScanSci Portal

[简体中文](./README.md) · **English**

**[Open the ScanSci research tools portal](https://www.scansci.com/)** to find papers, research datasets, journal metrics and editable graphics. Each card leads to a tool or its instructions.

</div>

## Start with a task

Preparing a lab meeting? Open **Paper Atlas** and use a familiar paper to explore related research. When you need a diagram for your slides, look up an editable SVG in the **scientific graphics library**.

| Task | Open | Result |
| --- | --- | --- |
| Explore related studies | [Paper Atlas](https://paperatlas.scansci.com/) | A paper graph and reading candidates |
| Find open data | [DataRaven](https://dataset.scansci.com/) | Dataset records and source links |
| Check a journal | [Journal Scout](https://journal.scansci.com/) | Quartiles, impact factors and other metrics |
| Make a research illustration | [Graphics library](https://www.scansci.com/symbols/) | SVG files with editable components |
| Find tools for an agent | [Agent extensions](https://skills.scansci.com/) | Skills, plugins, MCP servers and CLI tools |

## Accounts and data

Register or sign in with an email verification code, sign in with GitHub OAuth, or link GitHub to an existing account. The portal supports favorites and recent activity. Check each application's documentation for setup requirements, data sources and usage limits.

## Repository layout

| Component | Location |
| --- | --- |
| GitHub Pages frontend | `index.html`, `styles.css`, `app.js` |
| App cards and covers | [Catalog](data/apps.json), [cover images](assets/covers/) |
| Authentication, sessions and activity | [Cloudflare Worker](worker/) and D1 |

### Add a tool

Deploy the tool first and check its URL. Follow the existing entries in `data/apps.json` to add a cover, name, description, URL and category. Once published, check the new card and its destination on the home page.

## Architecture

GitHub Pages serves `www.scansci.com`. A Cloudflare Worker handles `www.scansci.com/api/*` and stores data in Cloudflare D1. The frontend uses same-origin API routes without extra CORS configuration.

### Worker API

- `GET /api/auth/github/start`
- `GET /api/auth/github/link/start`
- `GET /api/auth/github/callback`
- `POST /api/auth/email/request-code`
- `POST /api/auth/email/verify-code`
- `POST /api/auth/logout`
- `GET /api/me`
- `POST /api/actions`
- `GET /api/actions?type=favorite|recent`

### Security

GitHub OAuth uses the authorization code flow with PKCE. Store `client_secret` only in Worker Secrets. Session cookies use `HttpOnly`, `Secure` and `SameSite=Lax`. POST requests check the `Origin` header.

## Worker deployment

1. Create a Cloudflare D1 database and set `database_id` in `worker/wrangler.toml`. Follow the [deployment guide](DEPLOYMENT.md) for `worker/sql/0001_init.sql` and `0002_auth_methods.sql`, then check subsequent migrations for enabled features.
2. Configure Worker Secrets for `GITHUB_CLIENT_ID`, `GITHUB_CLIENT_SECRET`, `JWT_SECRET`, `RESEND_API_KEY` and `EMAIL_FROM`.
3. Deploy the Worker, bind `www.scansci.com/api/*` and verify the GitHub OAuth callback URL.

For local development, run Wrangler from the repository root with a local database.

```bash
cd worker
wrangler d1 migrations apply scansci_auth --local
wrangler dev
```

## About the author

<p align="center">
  <a href="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp"><img src="https://raw.githubusercontent.com/Rimagination/easygee/main/assets/readme/author-card.webp" width="800" alt="Contact card for 川柏同学 with GitHub handle Rimagination and a WeChat QR code. Open the full-size image."></a>
</p>

## Star History

<p align="center">
  <a href="https://www.star-history.com/?repos=Rimagination%2Fscansci-portal&amp;type=date&amp;legend=top-left">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=Rimagination%2Fscansci-portal&amp;type=date&amp;legend=top-left&amp;theme=dark">
      <img src="https://api.star-history.com/svg?repos=Rimagination%2Fscansci-portal&amp;type=date&amp;legend=top-left&amp;theme=light" width="720" alt="GitHub star history for Rimagination/scansci-portal">
    </picture>
  </a>
</p>

[Open the interactive Star History chart](https://www.star-history.com/?repos=Rimagination%2Fscansci-portal&type=date&legend=top-left)
