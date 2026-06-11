---
description: 🚨 Real-time anomaly alert — detect spike/drop bất thường + Telegram alert
argument-hint: "[scope]"
---

# /auto-anomaly-alert [scope]

> **Premium command** — Real-time monitoring. Detect bất kỳ anomaly nào trong ads/conversion/revenue và alert Telegram NGAY.

## Anomaly Patterns

### Pattern 1: Spend Spike (Over-pacing)
- Spend last 4h > 2x 4h avg of last 7 days
- → "Có ad đang chạy quá nhanh — check budget cap"

### Pattern 2: Revenue Drop
- Revenue 24h < 50% of 24h avg last 7 days
- → "Conversion dropped — check funnel"

### Pattern 3: ROAS Crash
- 24h ROAS < 1.5x (lifetime ROAS 3x+)
- → "Either spike spend hoặc drop conversion"

### Pattern 4: CTR Decay
- CTR drop >40% vs peak last 14 days
- → "Creative fatigue — refresh now"

### Pattern 5: Funnel Anomaly
- Bất kỳ step nào trong funnel CR drop >30% vs 7-day avg
- → "Trang bị break OR creative misalign"

### Pattern 6: Zero Conversion
- 8+ hours spend WITHOUT a single conversion
- → "Pixel broken hoặc payment broken"

### Pattern 7: Webhook Miss Spike
- >20% webhook miss rate last hour
- → "SePay issue hoặc Vercel timeout"

## Telegram Alert Format

```
🚨 ANOMALY DETECTED — [Pattern]

⏰ Time: [HH:MM]
🎯 Scope: [Campaign/Funnel/Site]
📊 Metric: [Value] (expected [Range])

💡 Likely Cause:
[Ads Lead/CRO Lead/Analyst's hypothesis]

⚡ Suggested Actions:
1. [Quick fix - 5 min]
2. [If quick fix fails - 30 min]

🔍 Drill down:
https://your-domain.com/ads-dashboard?key=KEY
```

## Setup Real-time

### Option 1: cron-job.org every 5 min (recommended)
```
URL: https://your-domain.com/api/auto-anomaly-check?key=YOUR_KEY
Schedule: */5 * * * *
```

### Option 2: Vercel Cron Pro plan
```json
{
  "crons": [{
    "path": "/api/auto-anomaly-check",
    "schedule": "*/5 * * * *"
  }]
}
```

### Option 3: Event-driven (Vercel Queues)
- Pixel event arrives → enqueue check
- Function processes within 60s
- More efficient but needs more setup

## Manual Trigger

```
/auto-anomaly-alert all
/auto-anomaly-alert campaign-id
/auto-anomaly-alert funnel
/auto-anomaly-alert revenue
```

## Throttling

- Same pattern alerted max 1x per hour (avoid spam)
- Severity escalation: 1st alert info, 3rd+ alert urgent (CC founder email)
- Snooze button: anh chị reply "/snooze 2h" trong Telegram

## Integration Required

- ✅ Meta Ads + TikTok APIs (real-time data)
- ✅ Pixel events stream (GA4 + Clarity)
- ✅ SePay webhook log Redis (already setup)
- ✅ Telegram bot
- ⚙️ Vercel Queues (Pro plan, optional)

## False Positive Reduction

AI sẽ:
- Compare với cùng giờ + cùng ngày tuần (account weekday pattern)
- Check holidays calendar (Tết, lễ → expect drop)
- Look at parallel campaigns (only that one anomaly = creative issue)
- Multi-signal confirmation (spend spike + ROAS drop = HIGH confidence)

## Next Step

Khi anomaly detected, anh chị có thể:
- Trigger `/auto-creative-refresh` nếu CTR/Frequency issue
- Trigger `/agent-ads-strategy deep-dive ad-id` cho detailed analysis
- Manual action trong Meta Ads Manager (Ads Lead recommend exact button)

---

🐹 Ads Lead primary owner. CRO Lead + Analyst co-validate hypotheses.
