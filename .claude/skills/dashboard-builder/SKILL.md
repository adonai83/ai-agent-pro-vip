---
name: dashboard-builder
description: "Build a deployable self-host admin/business dashboard (orders, revenue/P&L, CRM, ad ROAS, KPIs) as a single-file HTML + serverless API, key-gated, deployed on Vercel — modeled on the society-automation admin dashboard"
version: 1.0.0
category: deliver
tags: [dashboard, admin, bi, internal-tools, kpi, pnl, crm, roas, vercel, self-host]
---

# Dashboard Builder Skill

## When to Use This Skill

Activate when the user wants to:
- Build an **admin/ops dashboard** like `society-automation.com/admin-dashboard` (orders + revenue + P&L + CRM + ads ROAS)
- Consolidate scattered numbers (bank, Sheets, Ads Manager) into **one gated page**
- Add a **lightweight CRM** or **auto P&L** view
- Ship a dashboard fast without a heavy app framework

## Design Principles

1. **Question-first** — every dashboard answers a specific business question. No vanity charts.
2. **KPI → action** — each KPI has a threshold that implies a decision (scale/kill/fix/giao tay).
3. **Single-file HTML + Tailwind + vanilla JS** — deploy in minutes, no build step.
4. **Mobile-first** — owners check on phones.
5. **Server-side gating** — never trust the client; never hardcode keys in HTML.

## Build Process

### 1. Spec (from intake)
Map: business question → 4-8 KPIs → tabs → data sources → who-can-view.

### 2. Start from the template
Use `templates/dashboard-template.html`. It ships with:
- Auth modal + `?key=` gate (calls a protected API; 401 → prompt for key)
- KPI cards row (revenue today/7d/30d, orders, AOV, ROAS, profit, margin)
- Tabs: Overview · Orders · CRM · Expenses/P&L · Ads · Tools
- `fetch()` helpers + table renderer + money/timeAgo formatters
- Dark theme, responsive

### 3. Wire data
Point fetch calls at the user's endpoints. Recommended contract:
- `GET /api/orders/list?key=` → `{ todayRevenue, todayCount, last7dRevenue, totalRevenue, orders:[{name,phone,email,amount,products,createdAt,status}] }`
- `GET /api/ads/stats?key=&date_preset=last_7d` → `{ campaign:{ roas, cpa, aov, spend } }`
- `GET /api/admin?action=...&key=` → flexible admin actions (expenses, data-health)
- All return **401** if key invalid.

→ Full data contract + KV schema + security: `references/data-sources-and-api.md`.

### 4. Auth & security (non-negotiable)
- Key lives in **env** (`ORDERS_VIEW_KEY`), compared **server-side** in each API.
- Client passes `?key=` or stores in `localStorage` after first entry — but the **API** is the gate, not the HTML.
- Add `<meta name="robots" content="noindex,nofollow">`.
- Never commit real keys/tokens into the HTML or repo.

### 5. Deploy
Use `vercel-deployment` skill / `/agent-deploy`. Add a health-check list in the dashboard that pings key routes (200 = green).

### 6. Maintain
Hand ongoing data freshness to **Data Ops** (ETL, data-health endpoint).

## Coordinates With

- **vercel-deployment** — ship it
- **revenue-report / optimization-advisor** — KPI definitions
- **fb-ads-optimizer / tiktok-ads-optimizer** — ROAS/CPA feed
- **notification-setup-guide** — pair with Telegram order alerts

## Anti-Patterns

- ❌ Hardcoding the view key in the HTML (anyone viewing source gets in)
- ❌ Charts with no decision attached
- ❌ Pulling ad spend both from API and manual entry (double counts)
- ❌ Heavy SPA framework for a 1-page internal tool
