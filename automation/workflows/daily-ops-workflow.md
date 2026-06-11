# 🌅 Daily Ops Workflow — 7AM Tự Động

> Mỗi sáng 7AM tự pull data + run 4 personas analysis + gửi Telegram report.

## Workflow Sequence

```
[7:00 AM Cron Trigger]
    ↓
1. Data Ops: Pull data 24h qua (Meta + TikTok + GA4 + SePay)
    ↓
2. Analyst: Validate attribution + compute ROAS true
    ↓
3. Ads Lead: Identify ads needing kill/scale/test
    ↓
4. CRO Lead: Check funnel CR vs benchmark
    ↓
5. Growth Lead: Top 3 strategic actions today
    ↓
6. CS Lead: Customer health snapshot (active vs at-risk)
    ↓
7. Finance: Yesterday's P&L summary
    ↓
[Telegram Report Generated + Sent to Founder]
```

## Cron Setup

### cron-job.org (Free, recommended)
```
URL: https://your-domain.com/api/auto-daily-ops?key=YOUR_KEY&brand=BRAND_ID
Schedule: 0 0 * * *   (7AM VN = 0 UTC)
Method: GET
```

### Vercel Cron (Pro plan)
```json
{
  "crons": [{
    "path": "/api/auto-daily-ops?brand=BRAND_ID",
    "schedule": "0 0 * * *"
  }]
}
```

## Telegram Report Template

```
☀️ DAILY OPS — [Date]

📊 24h Performance
Spend: X | Revenue: Y | ROAS: Z
Orders: N | CPA: M | AOV: A

🎯 Ads Lead's Top Actions
1. SCALE ad #X +30% (confidence HIGH)
2. KILL ad #Y (ROAS &lt;1.5x 3 days)
3. TEST LAL 3% từ buyer list

🔍 CRO Lead's Funnel
LP View CR: 12% (vs benchmark 15% ⚠️)
ATC CR: 8% (above benchmark ✅)
Recommend: hero section A/B test

📈 Analyst's True ROAS
Meta reported: 4.3x → True: 3.4x (-21%)
TikTok reported: 2.8x → True: 3.8x (+36%)
Action: shift 20% budget Meta → TikTok

🐹 CS Lead's Customer Health
Active: 23 (vs 25 yesterday)
At-risk: 3 customers silent 14+ days
Action: send re-engagement emails

💰 Finance's P&L (Yesterday)
Gross: 2.29M | Profit: 1.48M | Margin: 65%

🚨 Anomalies
None detected.

→ Drill down: /ads-dashboard
```

## Data Sources Required

| Source | API | Owner |
|--------|-----|-------|
| Meta Ads | Marketing API | Data Ops |
| TikTok Ads | Marketing API | Data Ops |
| GA4 | Data API | Data Ops |
| SePay | Real-time webhook + Admin API | Data Ops |
| Customer activity | Redis archive + Telegram bot | CS Lead |

## Failure Handling

- API timeout &gt;30s → skip source, note in report
- All sources fail → alert founder via error bot
- Telegram send fail → retry 2x with backoff
- Report empty → don't send (avoid spam)

## Cost

- API calls: $0 (within free tiers)
- Vercel function execution: 1 invocation/day
- Claude API: ~5K tokens per report ($0.015)
- Total: ~$0.45/month

## Customization

### Different timezone
Change cron schedule:
- 7AM VN (UTC+7) = `0 0 * * *` (0 UTC)
- 8AM Singapore (UTC+8) = `0 0 * * *` (same)
- 7AM EST (UTC-5) = `0 12 * * *` (12 UTC)

### Skip weekends
Schedule: `0 0 * * 1-5` (Monday-Friday only)

### Multi-brand
Run command với different `brand=` param mỗi brand.

---

🐹 Setup 1 lần, automation chạy mãi.
