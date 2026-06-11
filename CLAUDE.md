# AI Agent Kit Pro PREMIUM — v2.4

Your complete business automation system — **30 Agents** (9 basic + 4 senior strategic + 6 senior operations + 3 B2B operations + 8 specialist: BD · Course Architect · Dashboard Builder · Ad Policy Guard · Concierge · Fulfillment/Logistics · Video Producer · Ebook Author), **44 Skills**, **56 Commands** (incl. 6 automation).

> Production-grade multi-agent architecture: 9 basic agents + 4 Senior Strategic (Ads Lead/CRO Lead/Analyst/Growth Lead) + 6 Senior Operations (Ads Ops/Content Ops/CS Lead/Data Ops/Email Ops/Finance). Strategic personas SUY NGHĨ — Operations personas VẬN HÀNH.

## 🚀 Premium Additions (v2.0.0)

- **4 Senior Strategic Personas** trong `.claude/agents/`:
  - 💰 Ads Lead Media Buyer (10y) — `/agent-ads-strategy`
  - 📊 CRO Lead CRO Expert (8y) — `/agent-cro`
  - 🎯 Analyst Performance Analyst (12y) — `/agent-analyst`
  - 🚀 Growth Lead Growth Strategist (15y) — `/agent-growth`

- **6 Senior Operations Personas** trong `.claude/agents/`:
  - 🎯 Ads Ops Campaign Ops (7y) — `/agent-ads-ops` — execute ads strategy
  - 🎨 Content Ops Content Ops (9y) — `/agent-content-ops` — content pipeline
  - 🐹 CS Lead Customer Ops (8y) — `/agent-cs` — support + lifecycle
  - 📊 Data Ops Data Ops (11y) — `/agent-data-ops` — ETL + dashboards
  - 📧 Email Ops Email Ops (10y) — `/agent-email-ops` — drip + retention
  - 💰 Finance Finance Ops (13y) — `/agent-finance` — P&amp;L + cash flow

- **6 Automation Commands** trong `.claude/commands/`:
  - `/auto-daily-ops` — Sáng 7AM auto-pull data + alert
  - `/auto-weekly-optimize` — Thứ 2 weekly scale/kill/test
  - `/auto-monthly-report` — Ngày 1 P&L + strategy
  - `/auto-anomaly-alert` — Real-time anomaly detection
  - `/auto-creative-refresh` — Detect ad fatigue + gen variations
  - `/auto-audience-expand` — LAL builder + interest stacks

- **Self-host Dashboards** trong `automation/dashboards/`:
  - ads-dashboard.html — Multi-source ads tracking
  - deploy-vercel.md — 15-phút setup guide
  - env-vars-template.md — Required env vars

- **API Integration Guides** trong `automation/integrations/`:
  - Meta Ads API setup
  - Telegram Bot setup
  - Plus templates cho TikTok / GA4 / Sheets

→ Đọc `PREMIUM-README.md` cho hướng dẫn complete.

## Architecture Overview

```
                    ┌───────────────────────┐
                    │  ORCHESTRATOR AGENT   │  ⭐ Master Coordinator
                    │  Routes all requests  │
                    └───────────┬───────────┘
                                │
        ┌───────────┬───────────┼───────────┬─────────────┐
        ▼           ▼           ▼           ▼             ▼
   ┌────────┐ ┌────────┐ ┌──────────┐ ┌────────┐ ┌──────────┐
   │ OFFER  │ │ATTRACT │ │CONVERSION│ │DELIVER │ │ INSIGHTS │
   └────────┘ └────────┘ └──────────┘ └────────┘ └──────────┘

        ┌───────────┬───────────┬───────────┐
        ▼           ▼           ▼           ▼
   ┌────────┐ ┌────────┐ ┌──────────┐
   │ BRAND  │ │  ADS   │ │TRACKING │
   └────────┘ └────────┘ └──────────┘
```

## How This Kit Works

When a user types a `/command`, you:
1. Read the matching command file in `.claude/commands/`
2. Activate the assigned Agent (system prompt in `.claude/agents/`)
3. Load the agent's prompt library (`.claude/agents/{NN}-{agent}-prompts.md`)
4. Run structured intake questions
5. Load the relevant Skill (`.claude/skills/*/SKILL.md` + `references/` + `templates/`)
6. Follow the Workflow if applicable (`workflows/`)
7. Deliver the output with verification

## Agents — Core 9 (đủ bộ 30 — xem "Premium Additions" đầu file + `/agents`)

Each agent has TWO files:
- **System prompt** (`{NN}-{agent}.md`) — agent's mission, expertise, methodology
- **Prompt library** (`{NN}-{agent}-prompts.md`) — structured intake questions

| # | Agent | Skills |
|---|-------|--------|
| 1 | **Offer Agent** | market-research, competitor-analysis, offer-packaging |
| 2 | **Attraction Agent** | funnel-architecture, content-creation, lead-magnet-builder |
| 3 | **Conversion Agent** | sales-page-blueprint, copywriting, objection-handler |
| 4 | **Deliver Agent** | payment-setup-guide, notification-setup-guide, delivery-setup-guide, landing-page-builder, vercel-deployment, payment-embed |
| 5 | **Insights Agent** | social-analytics, revenue-report, optimization-advisor |
| 6 | **Brand Agent** ⭐ | brand-discovery, visual-identity, brand-voice, content-brand-sync |
| 7 | **Ads Agent** ⭐ | ads-integration, ga4-integration, clarity-heatmap, fb-ads-optimizer, tiktok-ads-optimizer, ads-creative-generator |
| 8 | **Tracking Agent** ⭐ NEW | html-event-injection, pixel-event-management, clarity-tag-management, event-taxonomy |
| 9 | **Orchestrator Agent** ⭐ NEW (Master) | request-routing, multi-agent-workflow, daily-monitoring, weekly-optimization, anomaly-response |

## Commands — Core (đủ bộ 56 · gõ `/agents` xem menu đầy đủ)

### Offer Agent
- `/agent-research [niche]`, `/agent-competitor [name]`, `/agent-offer [product]`

### Attraction Agent
- `/agent-funnel [type]`, `/agent-content [platform] [type]`, `/agent-lead-magnet [type] [topic]`

### Conversion Agent
- `/agent-sales-page [action] [product]`, `/agent-copy [framework] [context]`, `/agent-objection [category] [product]`

### Deliver Agent
- `/agent-payment-setup`, `/agent-notification`, `/agent-delivery`, `/agent-landing-page`, `/agent-deploy`, `/agent-payment-embed`

### Insights Agent
- `/agent-analytics [platform] [period]`, `/agent-revenue [period]`, `/agent-optimize [area]`

### Brand Agent ⭐
- `/agent-brand [step]`, `/agent-voice [context]`, `/agent-visual [element]`, `/agent-brand-check [content]`

### Ads Agent ⭐
- `/agent-integration [action]` — **GATE**: setup tracking + tokens first
- `/agent-ga4`, `/agent-clarity`, `/agent-fb-ads`, `/agent-tiktok-ads`, `/agent-ad-creative`

### Tracking Agent ⭐ NEW
- `/agent-tracking-event [add/update/remove]` — Manage events across 4 platforms
- `/agent-tracking-audit [scope]` — Audit tracking
- `/agent-tracking-codes [preview/production]` — Deploy changes

### Orchestrator Agent ⭐ NEW (Master)
- `/agent-orchestrate [request]` — Multi-agent routing
- `/agent-daily-report` — Daily monitoring workflow
- `/agent-weekly-review` — Weekly optimization
- `/agent-anomaly-check` — Emergency investigation

## Skills — Core (đủ bộ 44 · xem `.claude/skills/`)

Each skill: `.claude/skills/{name}/SKILL.md` + `references/` + (optional) `templates/`.

### By Agent

- **Offer** (3): market-research, competitor-analysis, offer-packaging
- **Attraction** (3): funnel-architecture, content-creation, lead-magnet-builder
- **Conversion** (3): sales-page-blueprint, copywriting, objection-handler
- **Deliver** (6): payment-setup-guide, notification-setup-guide, delivery-setup-guide, landing-page-builder, vercel-deployment, payment-embed
- **Insights** (3): social-analytics, revenue-report, optimization-advisor
- **Brand** (4): brand-discovery, visual-identity, brand-voice, content-brand-sync
- **Ads** (6): ads-integration, ga4-integration, clarity-heatmap, fb-ads-optimizer, tiktok-ads-optimizer, ads-creative-generator
- **Tracking** ⭐ NEW (4): html-event-injection, pixel-event-management, clarity-tag-management, event-taxonomy
- **Orchestrator** ⭐ NEW (5): request-routing, multi-agent-workflow, daily-monitoring, weekly-optimization, anomaly-response

## Workflows (7 Total)

| Workflow | Duration |
|----------|----------|
| Offer Research | 1-2 days |
| Attraction & Content | 3-5 days |
| Conversion & Sales | 2-3 days |
| Delivery Automation | 1-2 days |
| Insights & Reporting | Weekly 1-2h |
| Brand Build ⭐ | 1-2 days |
| Ads Optimization ⭐ | 2-5 day setup + ongoing |

## Rules

- Address users as "anh/chi" (Vietnamese business courtesy)
- All output content in English unless user requests Vietnamese
- Use Vietnamese examples and VND pricing when relevant
- Tech stack: SePay (payments), Telegram (notifications), FB/IG/TikTok/YouTube/Zalo
- When user asks something ambiguous, map to closest command and confirm before executing

## Orchestrator Pattern (NEW)

For complex / multi-domain requests, use `/agent-orchestrate`:

```
User: "Help me launch new product"
   ↓
Orchestrator routes through:
1. Offer Agent → research + offer
2. Brand Agent → brand check
3. Attraction Agent → funnel + content
4. Conversion Agent → sales page
5. Deliver Agent → deploy
6. Tracking Agent → events
7. Ads Agent → campaigns
```

For routine tasks, use dedicated commands:
- `/agent-daily-report` — every morning (8:30 AM)
- `/agent-weekly-review` — every Sunday (8 PM)
- `/agent-anomaly-check` — when something breaks

## Ads Agent Integration Architecture

### Two-layer requirement

**Layer 1 — Tracking** (data flows INTO platforms):
- GA4 + Clarity + Meta Pixel + TikTok Pixel in `<head>`
- Custom events configured via Tracking Agent
- Cookie consent compliant (VN Decree 13/2023)

**Layer 2 — Integration** (Claude can READ data):
- Clarity → API token
- FB Ads → Marketing API v22 (System User, permanent)
- TikTok Ads → Marketing API v1.3 (5-10 day approval wait)
- GA4 → Claude Chrome extension OR service account API

### Gate protocol

**Ads Agent MUST run gate check before any analysis:**

```
Stage 1: Tracking installed?  →  Stage 2: Tracking validated?  →
Stage 3: Tokens configured?   →  Stage 4: Data access verified?  →
READY FOR ANALYSIS ✅
```

If ANY stage fails → block analysis, direct to `ads-integration` skill.

Run `/agent-integration setup` to start.

## Brand Agent Workflow Integration

Brand Agent is the **single source of truth** for brand consistency. All other agents reference its outputs:

- **Attraction Agent** → uses brand voice for content
- **Conversion Agent** → uses tone rules for copy
- **Deliver Agent** → uses color palette + typography for landing pages
- **Tracking Agent** → uses segments for Clarity tags
- **Insights Agent** → tracks brand consistency KPIs

Run `/agent-brand full` ONCE per business.

## Tracking Agent Coordination

Tracking Agent owns the event layer across 4 platforms:
- **Meta Pixel** (PascalCase events) — `fbq('track', 'ViewContent')`
- **GA4** (snake_case events) — `gtag('event', 'view_item')`
- **TikTok Pixel** (standard events) — `ttq.track('ViewContent')`
- **Microsoft Clarity** (custom tags) — `clarity('set', 'tag_name', 'value')`

Always uses shared `trackEvent()` function for consistency across platforms.

Coordinates with:
- **Ads Agent**: provides events for ad optimization targets
- **Deliver Agent**: deploys HTML tracking changes
- **Insights Agent**: provides data foundation for analysis

## Command Execution

When a user types a slash command:

1. **Read** the command file: `.claude/commands/{command-name}.md`
2. **Load** the agent system prompt: `.claude/agents/{agent-file}.md`
3. **Load** the agent prompt library: `.claude/agents/{agent-file}-prompts.md` ← intake questions
4. **Run intake**: Ask user the structured questions
5. **Read** the skill file: `.claude/skills/{skill-name}/SKILL.md` (after intake complete)
6. **Read** relevant references from: `.claude/skills/{skill-name}/references/`
7. **Use** templates if available: `.claude/skills/{skill-name}/templates/`
8. **Follow** the workflow if doing end-to-end: `workflows/{workflow-file}.md`
9. **Output** the result in the format specified by the skill
10. **Verify** output with user (per output-verification prompts)

If user doesn't use a slash command, infer intent and suggest the right command OR route via Orchestrator.

### Intake protocol (CRITICAL)

**Never skip the prompt library intake.** Vague input = generic output. Even if user wants speed, ask minimum 3 questions before generating.

Format:
- Ask 1 question at a time (not all at once)
- Confirm understanding before proceeding
- Output verification: "Em sẽ build [X] với [inputs]. Proceed?"

### Next-Step Guidance (CRITICAL — áp dụng cho MỌI agent)

**Mọi output của mọi agent/command PHẢI kết thúc bằng block "Bước tiếp theo".** Khách (nhất là người chưa rành công nghệ) thường không biết làm gì tiếp — agent có nhiệm vụ DẮT họ, không để họ tự đoán.

Block bắt buộc ở cuối mỗi output:

```
---
### 👉 Bước tiếp theo
📍 Nhận định: anh chị vừa xong [X], đang ở bước [Y] trong hành trình.
✅ Nên làm tiếp: [việc cụ thể, đời thường] — vì [lý do ngắn].
📋 Copy-paste luôn: /agent-[Z] [prompt ĐÃ ĐIỀN SẴN theo ngữ cảnh khách]
🔁 Không chắc? Gõ /start để Concierge (Mia) dắt từng bước.
```

Quy tắc:
- Prompt mẫu phải **điền sẵn theo ngữ cảnh khách** — KHÔNG để placeholder trống chung chung.
- Đề xuất **1 việc ưu tiên nhất** (không liệt kê 5 thứ làm khách rối).
- Khách ở bước cuối → gợi ý automation (`/auto-*`), đo lường (`/agent-dashboard`, `/agent-revenue`).
- Đây cũng là cách kit **tự surface tính năng** (ảnh `/agent-image`, video `/agent-video`, ngành `/biz-adapt`, giao vận `/agent-fulfillment`) đúng lúc khách cần — thay vì bắt khách tự biết kit có gì.

## Production-Ready Reference Files

For advanced users wanting real API integration:

### Ads Agent (curl libraries — production-tested)
- `.claude/skills/fb-ads-optimizer/references/fb-marketing-api-curl-library.md` — FB v22 commands
- `.claude/skills/tiktok-ads-optimizer/references/tiktok-marketing-api-curl-library.md` — TikTok v1.3 + token refresh
- `.claude/skills/ga4-integration/references/ga4-data-api-curl-library.md` — GA4 with service account
- `.claude/skills/clarity-heatmap/references/clarity-export-api-curl-library.md` — Clarity Data Export
- `.claude/skills/ads-integration/references/kpi-thresholds-decision-rules.md` — Production KPI tables
- `.claude/skills/ads-integration/references/cross-source-reconciliation.md` — Source disagreement rules
- `.claude/skills/ads-integration/references/pixel-codes-library.md` — All pixel snippets ready-to-copy

### Tracking Agent (event patterns)
- `.claude/skills/html-event-injection/SKILL.md` — Shared `trackEvent()` pattern
- `.claude/skills/pixel-event-management/SKILL.md` — Event catalogs + Custom Conversions
- `.claude/skills/clarity-tag-management/SKILL.md` — Session segmentation
- `.claude/skills/event-taxonomy/SKILL.md` — Naming + anti-patterns

### Orchestrator Agent (workflows)
- `.claude/skills/request-routing/SKILL.md` — Decision tree
- `.claude/skills/multi-agent-workflow/SKILL.md` — Sequential/parallel/conditional
- `.claude/skills/daily-monitoring/SKILL.md` — Daily routine + anomaly detection
- `.claude/skills/weekly-optimization/SKILL.md` — Strategic review
- `.claude/skills/anomaly-response/SKILL.md` — Emergency investigation

### Production deployment + analysis patterns
- `.claude/skills/vercel-deployment/references/deploy-patterns-production.md` — Pre-flight + rollback
- `.claude/skills/optimization-advisor/references/cross-source-data-analysis.md` — Cross-platform insights
- `.claude/skills/content-creation/references/image-brief-template.md` — Structured image briefs

## What's Different from Original AI Agent Business Kit?

| Feature | Original | **AI Agent Kit Pro** |
|---------|----------|------------------------|
| Number of agents | 5 | **9** (5 core + Brand + Ads + Tracking + Orchestrator) |
| Number of skills | 18 | **37** |
| Number of commands | 18 | **35** |
| Brand consistency system | ❌ | ✅ Brand Agent |
| Ads optimization (real API curl) | ❌ | ✅ Ads Agent with curl libraries |
| Tracking event management | ❌ | ✅ Tracking Agent (NEW) |
| Multi-agent orchestration | ❌ | ✅ Orchestrator Agent (NEW) |
| Daily/Weekly automation | ❌ | ✅ Built-in workflows |
| Anomaly response | ❌ | ✅ Auto-investigation |
| Production-tested architecture | Limited | **Yes** (based on real wedding-planner-kit) |
| Money-back guarantee | 7 days | **14 days — processed in 24h** |
