# 🚨 Anomaly Detection Workflow — Real-time

> Mỗi 5 phút check anomaly patterns, alert Telegram NGAY khi detect.

## Workflow Sequence

```
[Every 5 minutes - cron]
    ↓
1. Data Ops: Pull last 1h metrics (delta vs baseline)
    ↓
2. Check 7 anomaly patterns
    ↓
3. If detected:
   - Ads Lead/CRO Lead/Analyst provide hypothesis
   - Ads Ops prepare rollback plan
   - Telegram alert founder
   - Throttle 1h per pattern
    ↓
4. If clean: skip silently
```

## Cron

```
URL: /api/auto-anomaly-check?key=YOUR_KEY
Schedule: */5 * * * *   (every 5 minutes)
```

## 7 Anomaly Patterns

### Pattern 1: Spend Spike
- 4h spend > 2x 4h-avg-7day
- Cause: budget cap removed, audience expansion auto
- Action: pause campaign nếu unintended

### Pattern 2: Revenue Drop
- 24h revenue < 50% of 24h-avg-7day
- Cause: conversion broken, pixel issue, payment broken
- Action: check funnel + pixel

### Pattern 3: ROAS Crash
- 24h ROAS < 1.5x (lifetime ROAS 3x+)
- Cause: spike spend OR drop conversion
- Action: diagnose which

### Pattern 4: CTR Decay
- CTR drop >40% vs peak 14d
- Cause: creative fatigue
- Action: trigger /auto-creative-refresh

### Pattern 5: Funnel Anomaly
- Any step CR drop >30% vs 7-day avg
- Cause: page broken, creative misalign
- Action: CRO Lead diagnose step

### Pattern 6: Zero Conversion
- 8h+ spend WITHOUT conversion
- Cause: pixel broken OR payment broken
- Action: immediate manual check

### Pattern 7: Webhook Miss Spike
- >20% miss rate last hour
- Cause: SePay issue OR Vercel timeout
- Action: auto-recovery + investigate

## Alert Template

```
🚨 ANOMALY DETECTED — [Pattern]

⏰ Time: [HH:MM]
🎯 Scope: [Campaign/Funnel/Site]
📊 Metric: [Value] (expected [Range])

💡 Likely Cause:
[Ads Lead/CRO Lead/Analyst hypothesis]

⚡ Suggested Actions (priority):
1. [Quick fix - 5 min]
2. [If quick fails - 30 min]

↩️ Rollback ready:
/agent-ads-ops rollback [snapshot-id]

🔍 Drill down:
https://your-domain.com/ads-dashboard
```

## Throttling

- Same pattern max 1 alert/hour (avoid spam)
- Severity escalation:
  - 1st alert: info tone
  - 3rd alert: urgent + CC founder email
- Snooze: founder reply "/snooze 2h"

## False Positive Reduction

AI compare with:
- Same hour + same day of week (account weekday pattern)
- Holidays calendar (Tết, lễ → expected drop)
- Parallel campaigns (only 1 anomaly = isolated)
- Multi-signal confirmation (spike + drop = HIGH confidence)

## Integration Required

- ✅ Meta Ads + TikTok APIs (real-time)
- ✅ Pixel events stream (GA4 + Clarity)
- ✅ SePay webhook log Redis
- ✅ Telegram bot
- ⚙️ Vercel Queues (optional, Pro plan)

---

🐹 Ads Lead primary owner. CRO Lead + Analyst co-validate.
