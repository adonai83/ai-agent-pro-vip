---
name: daily-monitoring
description: "Daily orchestration workflow — pull data from all sources, identify anomalies, generate report, send to Telegram"
version: 1.0.0
category: orchestration
tags: [daily, monitoring, automation, telegram-report]
---

# Daily Monitoring Skill

## When to Use

Activate when:
- User runs `/agent-daily-report`
- Scheduled trigger fires (8:30 AM)
- User says "morning check" or "tình hình hôm nay"
- After overnight ad campaigns running

## Workflow Overview

```
8:30 AM trigger
   ↓
1. Parallel data pull (5 min)
   - GA4 yesterday
   - Clarity yesterday
   - FB Ads yesterday
   - TikTok Ads yesterday (if running)
   - SePay yesterday
   ↓
2. KPI comparison (1 min)
   - vs target thresholds
   - vs previous day
   - vs same day last week
   ↓
3. Anomaly detection (1 min)
   - Any metric > 50% deviation
   - Any threshold breach
   ↓
4. Insight generation (2 min)
   - Top finding (most impactful)
   - Trend analysis
   - Cross-source reconciliation
   ↓
5. Format report (1 min)
   ↓
6. Send Telegram message
   ↓
Done (10 min total, parallelizable)
```

## Data Sources

### Required
- **GA4**: traffic, conversions, revenue (attributed)
- **SePay**: actual revenue (source of truth)
- **FB Ads** OR **TikTok Ads**: spend + performance

### Optional (skip if not available)
- **Clarity**: engagement quality
- **Telegram bot logs**: order notifications

## Standard Report Format

```markdown
📊 Daily Report YYYY-MM-DD

═══════════════════════════════════

TRAFFIC
👁 Visitors: X (vs target 50) [✅/🟡/🔴]
📱 Mobile: X%
🇻🇳 Vietnam: X%
⏱ Engagement: Xs avg

═══════════════════════════════════

FUNNEL
👀 View Content: X
🛒 Add to Cart: X (X% conv)
💳 Initiate Checkout: X (X% conv)
✅ Purchase: X (X% conv)

═══════════════════════════════════

REVENUE
💰 Revenue (SePay): Xđ
📈 vs target Yđ: [+/-Z%]
🎯 ROAS: X.Xx

═══════════════════════════════════

ADS
💸 FB Spend: Xđ
💸 TikTok Spend: Xđ
📊 Blended CPA: Xđ (vs target 200K)

═══════════════════════════════════

VERDICT: [1 line summary]

🟢 / 🟡 / 🔴 Status

═══════════════════════════════════

KEY FINDING:
[Most important insight from yesterday]

ACTION NEEDED:
[None / Investigate X / Fix Y]

═══════════════════════════════════
```

## KPI Thresholds (VN Digital Product Standard)

| Metric | ✅ | 🟡 | 🔴 |
|--------|------|------|------|
| Daily visitors | > 50 | 30-50 | < 30 |
| Mobile % | 60-80% | 40-60% | < 40% or > 90% |
| Vietnam % | > 90% | 80-90% | < 80% |
| Engagement avg | > 60s | 30-60s | < 30s |
| Bot rate | < 10% | 10-25% | > 25% |
| Conversion rate (overall) | > 1.5% | 0.8-1.5% | < 0.8% |
| CPA (FB) | < 200k | 200-400k | > 400k |
| CPA (TikTok) | < 180k | 180-300k | > 300k |
| ROAS | > 2.5x | 1-2.5x | < 1x |

## Anomaly Detection Rules

Flag any of these immediately:

| Anomaly | Threshold | Action |
|---------|-----------|--------|
| Sales drop > 50% from baseline | 1 day | URGENT — investigate |
| 0 conversions yesterday | All day | URGENT — check site/ads |
| CPA spike > 100% | Single day | High priority |
| Bot rate > 30% | Single day | Audience targeting issue |
| Traffic drop > 50% | Single day | Check ads + site |
| Refund rate > 15% | Yesterday | Product/expectation issue |
| Engagement drop > 40% | Single day | Page issue likely |

## Cross-Source Reconciliation

Before reporting, reconcile data:

```python
# Pseudo-code
total_traffic = max(ga4_sessions, clarity_real_sessions * 1.18)
real_revenue = sepay_revenue  # source of truth
ad_attributed_revenue = max(ga4_purchase_revenue, sepay_revenue * 0.85)
true_roas = real_revenue / total_ad_spend
```

Use reconciled numbers in report. Flag discrepancies in "Key Finding" if > 20%.

## Permission Model

### Auto-execute (no approval)
- ✅ Pull data from all sources (read-only)
- ✅ Generate report
- ✅ Send Telegram notification
- ✅ Cache data to ~/.cnt/data/

### Requires user approval
- ❌ Take any action based on report (pause ads, change budget, etc.)
- ❌ Escalate to Anomaly Response Workflow (if critical)

## Reference Files

- `references/kpi-thresholds-by-tier.md` — Per-product-tier thresholds
- `references/anomaly-detection-rules.md` — Detailed rule library
- `references/telegram-message-templates.md` — Format variations

## Best Practices

1. **Run early morning** (8:30 AM) — anh gets coffee + report together
2. **Mobile-readable format** — Telegram first-class
3. **Lead with verdict** — color emoji at top
4. **Highlight ONE key finding** — not 10 medium ones
5. **End with action** — never "FYI only"
6. **Compare to baselines** — single-day data needs context
7. **Cache data** — avoid re-pulling within same day

## Anti-patterns to AVOID

❌ Dumping raw numbers without interpretation
❌ Vague "performance was meh"
❌ Generic action items
❌ Sending report when no real new info
❌ Mixing weekend + weekday averages
❌ Comparing Tet vs non-Tet days

## Output Format

When daily monitoring complete:

```markdown
## Daily Monitoring — YYYY-MM-DD

### Data sources pulled
- ✅ GA4 (cached 9 AM)
- ✅ Clarity (cached 9 AM)
- ✅ FB Ads (cached 9:05 AM)
- ✅ TikTok Ads (cached 9:05 AM)
- ✅ SePay (real-time)

### KPI summary
[Standard report format above]

### Recommendation
[Specific action]

### Sent
- ✅ Telegram message at YYYY-MM-DD HH:MM:SS
```

## Scheduling

To run automatically:

### Option A: Cron (Linux/WSL)
```bash
# crontab -e
30 8 * * * cd /path/to/project && /usr/local/bin/node daily-monitoring.js
```

### Option B: Windows Task Scheduler
- Trigger: Daily at 8:30 AM
- Action: Run script

### Option C: Apps Script Time Trigger
```javascript
function setupDailyTrigger() {
  ScriptApp.newTrigger('dailyMonitoring')
    .timeBased()
    .atHour(8)
    .everyDays(1)
    .create();
}
```

### Option D: Claude with /loop
```
User: /loop 24h /agent-daily-report
```
Auto-runs every 24 hours.
