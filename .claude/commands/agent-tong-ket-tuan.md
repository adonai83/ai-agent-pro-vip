---
description: 🗓️ Weekly optimization — analyze 7d + scaling decisions
argument-hint: [scope: all / ads / funnel / content]
---
Weekly orchestration: analyze 7-day data, propose decisions, execute with approval.

<args>$ARGUMENTS</args>

## Actions
- `all` — Comprehensive review (default)
- `ads` — Only FB + TikTok ad optimization
- `funnel` — Only landing page / conversion path
- `content` — Only content performance
- `setup` — Configure auto-rules (pre-approved actions)

## Process
1. Activate Orchestrator Agent
2. Use `weekly-optimization` skill
3. Aggregate 7-day data from all sources
4. Identify top 25% / bottom 25% performers
5. Cross-reference Clarity for friction insights
6. Generate decisions (scale / kill / refresh / test)
7. Approval loop for each major decision
8. Execute approved actions via specialist agents
9. Generate creative briefs for next week
10. Send weekly report via Telegram + save file

## Examples
- `/agent-weekly-review` — Full review (Sunday 8 PM ideal)
- `/agent-weekly-review ads` — Just ad optimization
- `/agent-weekly-review setup` — Configure auto-rules

## Auto-schedule
Sunday 8 PM ideal time (data complete, plan Monday actions).

## Tips
- Approval batched (1 yes/no for multiple changes)
- Auto-rules reduce friction (define once, execute weekly)
- Always include next-week forecast
- Save reports for trend analysis
- Use insights to refine offer/agent-funnel/agent-content quarterly

## ✅ Next Step

After weekly optimization:
1. **`/agent-fb-ads optimize`** — Scale winning ads theo plan đã định
2. **`/agent-ad-creative [platform] [count]`** — Build creative mới refresh winning angles
3. **`/agent-anomaly-check`** — Verify no anomalies trước khi scale 20%/ngày

→ **Full workflow chain**: `/agent-clarity` → **`/agent-weekly-review`** → `/agent-fb-ads optimize` → `/agent-ad-creative` → `/agent-anomaly-check`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-weekly-review` là **weekly orchestrator command** — Orchestrator Agent aggregates data từ all sources (FB Ads, TikTok, GA4, Clarity, SePay) → propose decisions → execute via specialist agents → send report.

Đây là command quan trọng nhất tuần — thay vì manually check 5 dashboards, agent làm hết.

Orchestrator sẽ:
- **Aggregate 7-day data** (ads spend, conversions, revenue, traffic)
- **Identify top 25% / bottom 25%** performers across channels
- **Cross-reference Clarity insights** với ads data
- **Generate prioritized decisions** (scale/kill/refresh/test)
- **Batch approval loop** (1 yes/no cho multiple changes)
- **Execute approved actions** via specialist agents
- **Generate creative briefs** cho tuần tiếp theo
- **Send Telegram report** + save file

### ⏱️ Thời gian

**45-90 phút** (90% time anh chị review + approve, 10% là agent work)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Sunday 8 PM (data complete cuối tuần, plan Monday)
- Cuối tháng cho monthly strategic review
- Sau major launch để adjust course
- Anh chị bị overwhelm — agent tổng hợp giúp

❌ **KHÔNG dùng khi:**
- < 7 ngày data (chạy `/agent-daily-report` thay vì)
- Mới setup pixel tuần này (data chưa stable)
- Đang trong launch week (chờ post-launch review)

### 🚀 Step-by-step walkthrough

**Bước 1: Sunday 8 PM, mở Claude Code**

Recommend ngồi 90 phút dedicated — không multitask.

**Bước 2: Run command**

```
/agent-weekly-review
```

→ Orchestrator sẽ:
1. Hỏi data sources có sẵn (FB CSV / TikTok CSV / GA4 / SePay)
2. Hỏi anh chị paste data
3. Hỏi business goal tuần này (scale? launch? maintain?)

**Bước 3: Provide data**

```
🤖 Orchestrator: Em sẽ cần 4 inputs:
   1. FB Ads CSV last 7 days
   2. TikTok Ads CSV last 7 days
   3. GA4 weekly data (paste hoặc skip)
   4. SePay revenue last 7 days
   
   Anh chị paste từng cái khi sẵn sàng. Skip nếu không có.
```

Paste tuần tự — agent parse automatically.

**Bước 4: Đọc weekly report**

```
📊 WEEKLY OPTIMIZATION — Week 21/2026 (15-21/05)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💰 REVENUE: 47.2M VND (+22% WoW) ✅
🛒 ORDERS: 32 (+18% WoW)
📊 AOV: 1.475M (stable)
📈 ROAS: 4.2x (target > 3x) ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔍 KEY INSIGHTS (cross-channel)

#1. FB Ads winning Pain Hook (5.8x ROAS)
    + TikTok winning trend ride (4.9x ROAS)
    + Clarity: bouncers drop ở pricing section
    → Pattern: Strong top-funnel, weak mid-funnel

#2. Mobile = 71% traffic, conversion rate 2.1%
    Desktop = 29% traffic, conversion rate 3.8%
    → Mobile UX issue costing ~8 sales/tuần

#3. Saturday spike (8 sales, 4x avg day)
    → Family decision pattern — push budget weekend

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 PROPOSED DECISIONS (anh chị approve batch)

✅ SCALE
[A1] FB Ads "Pain Hook" budget 200K → 400K/ngày
[A2] TikTok "Tell me" trend → duplicate audience LAL 2-5%
[A3] Saturday budget boost +50% Fri-Sun

🛑 KILL
[K1] FB Ads "Generic CTA" (ROAS 1.8x, spent 800K, only 2 sales)
[K2] TikTok polished ad #3 (VTR 24%, way below benchmark)

🧪 TEST
[T1] Mobile redesign A/B test (vs current — 50/50 split)
[T2] Move money-back guarantee ABOVE pricing
[T3] New creative variations 3x cho FB (refresh fatigue)

📝 CREATIVE BRIEFS (Monday's task)
[C1] FB: 3 variations Pain Hook (different angles)
[C2] TikTok: 2 variations trend ride
[C3] 1 founder video story 60s

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 APPROVAL BATCH:
- Approve A1-A3 (scale)? [Y/N]
- Approve K1-K2 (kill)? [Y/N]
- Approve T1-T3 (test)? [Y/N]
- Approve C1-C3 (creative)? [Y/N]
```

**Bước 5: Approve / modify / reject từng batch**

Anh chị có thể:
- `Y` → execute hết
- `Y trừ K2` → execute trừ kill TikTok #3
- `N` → discard, agent ask reason để adjust

**Bước 6: Agent execute via specialist agents**

- Scale/Kill → Ads Agent applies
- Test → Tracking Agent setup A/B
- Creative briefs → Saved cho Monday handoff

**Bước 7: Telegram report + file saved**

```
✅ Weekly Report Sent (Telegram)
📁 Saved: outputs/weekly-reports/2026-W21.md
```

### 💡 Real-world example

```
Anh chị: /agent-weekly-review

🤖 Orchestrator: Sunday 8 PM, em sẵn sàng review tuần 21.
   Business goal tuần này là gì?
   a) Scale (winners đang work, push budget)
   b) Launch (sản phẩm mới)
   c) Maintain (giữ stable, fix friction)
   d) Pivot (đổi angle, đổi audience)

Anh chị: a) Scale — đang có 2 ads winning, muốn scale

🤖 Orchestrator: Em focus weekly report cho SCALE strategy.
   Em pull 7-day data. Anh chị paste:
   1. FB Ads CSV (last 7 days)
   2. TikTok Ads CSV
   3. SePay revenue
   [agent process...]

   📊 SCALE READINESS REPORT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   
   ✅ Green light scale 2 ads
   ⚠️ Caution: Frequency 2.8 → near saturation
   🚫 Don't scale: Audience saturated, refresh creative TRƯỚC scale
   
   Recommendation: Refresh tuần này → scale tuần sau
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip weekly review | Mất tracking, không scale được | Lock-in Sunday 8 PM, treat như sacred time |
| Approve hết without reading | Sai decision, lỗ tiền | Min 30 phút review decisions trước approve |
| Không document changes | Tuần sau không biết đã thay đổi gì | Save report file, reference back |
| Apply decisions without specialist agent | Manual + sai format | Let Orchestrator handoff cho Ads Agent / Tracking Agent |
| Scale 100% trong 1 tuần | Algo shock, performance crash | Max scale 40% per week, step-by-step |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Data sources thiếu (vd: GA4 chưa setup) | Provide gì có — agent adjust analysis với available data |
| Decisions không match goal | Re-prompt với clearer goal: "Focus chỉ profit, ignore growth" |
| Approval batch quá lớn | Ask agent split: "Decision 1 by 1, không batch" |
| Telegram report không gửi được | Check `/agent-notification` setup — bot token valid? |

### 🎓 Pro tips

- **Sunday 8 PM lock-in** — data complete, plan Monday actions, weekly rhythm
- **Save reports vô folder `weekly-reports/`** — quarterly review compares trends
- **Auto-rules pre-approved actions** — `/agent-weekly-review setup` define rules 1 lần, execute weekly
- **Batch approval saves time** — 1 yes/no thay vì 15 micro-decisions
- **Always include "next week forecast"** — anh chị plan ahead, không react

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-fb-ads optimize`** | Daily check giữa tuần — nhỏ hơn weekly |
| **`/agent-ad-creative`** | Generate creative briefs cho tuần tiếp |
| **`/agent-anomaly-check`** | Verify no anomaly trước khi scale 20%+ |
| **`/agent-daily-report`** | Daily report (lite version) trong tuần |
| **`/agent-clarity`** | Deep-dive UX insights khi report flag friction |

### 📐 Workflow integration

```
Weekly Rhythm:
  Mon-Sat: /agent-daily-report (5 phút/ngày)
       ↓
  Sat: Save winning ads vô bank
       ↓
  Sunday 7 PM: Export data từ FB, TikTok, GA4, SePay
       ↓
  Sunday 8 PM: /agent-weekly-review  ← anh chị đang ở đây
       ↓
  Review 90 phút + approve batches
       ↓
  Sunday 10 PM: Telegram report sent
       ↓
  Monday: Execute creative briefs from report
       ↓
  Repeat cycle
```
