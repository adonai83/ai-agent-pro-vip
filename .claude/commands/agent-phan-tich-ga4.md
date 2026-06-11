---
description: 📈 Phân tích GA4 — sessions, funnel, attribution
argument-hint: [report-type]
---
Read GA4 data (CSV export or API in v2) and generate actionable insights.

<args>$ARGUMENTS</args>

## Actions
- `daily` - Yesterday's snapshot (sessions, conversions, top channels)
- `weekly` - WoW comparison + trends
- `funnel` - Funnel drop-off analysis (where users abandon)
- `attribution` - Compare first-touch vs last-touch vs data-driven
- `cohort` - Retention analysis by acquisition channel

## Process
1. Activate Ads Agent
2. Use GA4 Integration skill
3. Parse pasted CSV data (v1.0) or pull from GA4 Data API (v2.0)
4. Output: Insights report with specific actions

## Examples
- `/agent-ga4 daily [paste CSV]` — Yesterday's performance snapshot
- `/agent-ga4 funnel [paste data]` — Identify funnel bottleneck
- `/agent-ga4 attribution last-30-days` — Compare attribution models
- `/agent-ga4 weekly` — WoW performance review

## Tips
- v1.0 requires CSV export from GA4 — paste between `[GA4 DATA]` and `[/GA4 DATA]`
- Set GA4 property timezone to "Asia/Ho_Chi_Minh" or reports off by 12 hours
- Reconcile with SePay — GA4 may show 5-10% fewer conversions (ad blockers)
- Set up conversion events FIRST — without proper events, GA4 data is useless

## ✅ Next Step

After GA4 setup + conversions marked:
1. **`/agent-tracking-audit`** — Verify GA4 conversions match Meta + TikTok + SePay
2. **`/agent-analytics`** — Pull initial baseline data từ GA4
3. **`/agent-daily-report`** — Setup automated daily report từ GA4 data

→ **Full workflow chain**: `/agent-integration` → **`/agent-ga4`** → `/agent-tracking-audit` → `/agent-analytics` → `/agent-daily-report`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-ga4` giúp anh chị **analyze GA4 data** (sessions, conversions, funnel drop-off, attribution) → actionable insights. GA4 là "source of truth" cho cross-channel attribution — Meta/TikTok ROAS biased về their platform, GA4 neutral.

Ads Agent sẽ analyze:
- **Sessions + acquisition channels** (organic vs paid vs direct)
- **Conversion events** (purchase, lead, signup)
- **Funnel drop-off** (view → cart → checkout → purchase)
- **Attribution model comparison** (first-touch vs last-touch vs data-driven)
- **Cohort retention** by acquisition channel
- **VND revenue** tracking với correct currency

### ⏱️ Thời gian

**15-30 phút** per analysis (daily) hoặc **45-60 phút** weekly review

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Daily check yesterday's snapshot (5 phút)
- Weekly WoW comparison + trend
- Identify funnel bottleneck (where users abandon)
- Compare attribution models (first vs last vs data-driven)
- Reconcile với SePay revenue

❌ **KHÔNG dùng khi:**
- Conversion events chưa marked (set up trước trong GA4 Admin)
- < 100 sessions/day (data quá ít, noise > signal)
- Timezone chưa set "Asia/Ho_Chi_Minh" (reports off by 12 hours)

### 🚀 Step-by-step walkthrough

**Bước 1: Verify GA4 conversion setup**

Vào GA4 Admin:
1. Events → Mark events as Conversions
   - `purchase` (mandatory)
   - `add_to_cart` (recommended)
   - `initiate_checkout` (recommended)
   - `cta_buy_click` (optional)
2. Data Streams → Verify timezone = Asia/Ho_Chi_Minh
3. Data Streams → Set currency = VND

**Bước 2: Export data**

Option A: Manual export (v1.0)
1. Reports → Snapshot hoặc Explore
2. Set date range last 7 ngày
3. Export → CSV → Open → Copy

Option B: API pull (v2.0)
- Service Account credentials đã setup
- Agent auto-pull via API

**Bước 3: Run command với data**

```
/agent-ga4 daily
[Paste CSV data]
```

Or:
```
/agent-ga4 funnel last-30-days
```

**Bước 4: Đọc insights report**

```
📊 GA4 ANALYSIS — Last 7 days (15-21/05/2026)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📈 OVERVIEW
- Sessions: 4,520 (+18% WoW)
- Users: 3,890 (+22% WoW)
- Conversions (purchase): 32
- Revenue: 47.2M VND
- Conv rate: 0.71%
- AOV: 1.475M VND

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 ACQUISITION CHANNELS

Channel        | Sessions | Conversions | Revenue
─────────────────────────────────────────────
Paid Social    | 2,100    | 18 (56%)    | 26.5M
Direct         | 800      | 8 (25%)     | 11.8M
Organic Search | 720      | 4 (12%)     | 5.9M
Referral       | 480      | 2 (6%)      | 3M
Email          | 220      | 0           | 0

💡 Insight: Email channel 0 conversions — không setup tracking hoặc 
   email subscribers chưa nurture đúng. Action: /agent-content email-nurture

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📉 FUNNEL DROP-OFF (5-step)

Step               | Users | Drop-off | %
────────────────────────────────────────
view_item          | 3,890 | -        | 100%
add_to_cart        | 580   | 85%      | 14.9%
initiate_checkout  | 180   | 69%      | 4.6%
add_payment_info   | 56    | 69%      | 1.4%
purchase           | 32    | 43%      | 0.82%

🚨 BIGGEST DROP-OFF: view_item → add_to_cart (85%)
   Root cause: User see page but not convinced
   Fix: 
   - /agent-clarity heatmap (verify scroll depth)
   - /agent-copy rewrite (stronger CTA)
   - /agent-sales-page audit

⚠️ SECONDARY: add_payment_info → purchase (43%)
   Root cause: Payment friction
   Fix: /agent-clarity audit /checkout

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔀 ATTRIBUTION MODEL COMPARISON

Model               | Paid Social Revenue
────────────────────────────────────────
First-touch         | 35.2M (75%)
Last-touch          | 22.1M (47%)
Data-driven         | 28.5M (60%)

💡 Insight: First-touch overweights paid social.
   Last-touch underweights — paid social DRIVES discovery,
   không capture final click.
   Recommend: Optimize với Data-driven model — most balanced.
```

**Bước 5: Reconcile với SePay**

```
GA4 Revenue: 47.2M
SePay Revenue: 52.8M
Gap: 5.6M (10.6%)

Normal gap 5-10% (ad blockers, cookie consent decline).
> 15% = real issue, check /agent-tracking-audit.
```

**Bước 6: Action items**

```
Top 3 Actions từ analysis:
1. Fix email tracking → /agent-tracking-event add email_click
2. Reduce view→cart drop-off → /agent-clarity sales-page
3. Switch attribution model → GA4 Admin → Data-driven
```

### 💡 Real-world example

```
Anh chị: /agent-ga4 funnel last-30-days
[Paste data]

🤖 Ads Agent: Em phân tích funnel 30 ngày...

   🎯 KEY INSIGHT: Mobile vs Desktop split
   
   Mobile:
   - 71% traffic
   - 0.42% conversion rate ❌
   - AOV: 1.42M VND
   
   Desktop:
   - 29% traffic
   - 1.85% conversion rate ✅ (4x mobile)
   - AOV: 1.51M VND
   
   💡 Mobile undermonetized 4x vs desktop.
   Lost revenue estimate: 12-15M VND/month
   
   ROOT CAUSES (cross-ref Clarity):
   1. Mobile CTA below fold
   2. Pricing table not responsive
   3. Checkout form fields too cramped
   
   PRIORITY ACTIONS:
   1. /agent-clarity audit /agent-sales-page (focus mobile)
   2. /agent-copy rewrite mobile-first sections
   3. /agent-tracking-codes preview → A/B test mobile redesign
   4. Re-measure 7 ngày sau → expect +50-80% mobile conv
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Conversion events chưa marked trong GA4 Admin | Data useless, không có conversions tracked | LUÔN mark purchase + add_to_cart + checkout as Conversions |
| Timezone wrong (default UTC) | Reports off 12 hours, daily report sai ngày | GA4 Admin → Data Streams → Asia/Ho_Chi_Minh |
| Currency default USD | Revenue display wrong, conversion value sai | Set currency = VND trong Property settings |
| Compare attribution không hiểu model | Sai decision allocate budget | Đọc kỹ — first-touch overweights top-funnel, last-touch overweights bottom |
| Không reconcile với SePay | Data drift, không biết khi nào broken | Weekly reconcile GA4 vs SePay, gap > 15% = issue |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| GA4 không thấy conversions | Verify event marked as Conversion + cookie consent accept |
| Revenue wrong currency | Property settings → Currency = VND |
| Sessions tăng vọt bất thường | Bot traffic — filter trong GA4 Admin → Data Filters |
| API pull fail | Service Account credentials expire — re-generate |
| Funnel report empty | Setup Funnel exploration trong GA4 Explore manually |

### 🎓 Pro tips

- **Daily 5-phút check** sáng — yesterday's snapshot, catch anomaly sớm
- **Weekly 45-phút deep dive Sunday** — full WoW + funnel + attribution
- **Reconcile SePay weekly** — gap < 10% = healthy, > 15% = investigate
- **Save weekly reports** — quarterly trend analysis
- **Cross-reference với Clarity** — GA4 says "what", Clarity says "why"

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-clarity`** | Deep-dive UX khi funnel drop-off > 30% |
| **`/agent-tracking-audit`** | Verify GA4 conversions match Meta + TikTok + SePay |
| **`/agent-analytics`** | Cross-platform analytics (social + GA4) |
| **`/agent-daily-report`** | Automated daily report từ GA4 |
| **`/agent-weekly-review`** | Sunday review includes GA4 insights |

### 📐 Workflow integration

```
GA4 Daily/Weekly Rhythm:
  Morning 9 AM:
       ↓
  /agent-ga4 daily [yesterday snapshot]
       ↓
  Identify any anomaly → action immediate
       ↓
  Weekly Sunday 8 PM:
       ↓
  /agent-ga4 weekly + /agent-ga4 funnel + /agent-ga4 attribution
       ↓
  Cross-ref /agent-clarity insights
       ↓
  /agent-weekly-review (orchestrator pulls all data)
       ↓
  Decisions executed Monday
```
