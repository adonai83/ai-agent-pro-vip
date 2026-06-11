---
description: 🌅 Daily ops 7AM — pull data, anomaly check, Telegram report
argument-hint: "[brand-id]"
---

# /auto-daily-ops [brand-id]

> **Premium command** — chạy mỗi sáng 7AM tự động pull data + check anomaly + gửi Telegram report.

## Workflow

1. **Pull Meta Ads** spend + revenue 24h qua
2. **Pull TikTok Ads** (nếu có)
3. **Pull GA4** sessions + conversions
4. **Pull Orders** từ webhook archive
5. **Ads Lead analyzes** scale/kill candidates
6. **CRO Lead checks** funnel conversion drop
7. **Analyst validates** attribution + ROAS
8. **Gửi Telegram** concise report

## Output Format (Telegram)

```
☀️ DAILY OPS — [Date]

📊 24h Yesterday
Spend: X | Revenue: Y | ROAS: Z
Orders: N | CPA: M

🎯 Ads Lead's Top Actions
1. [Action ad X]
2. [Action ad Y]

🔍 CRO Lead's Funnel Watch
[Step] CR dropped/risen N%

📈 Analyst's Forecast
This week ROAS: X.Xx (confidence: H/M/L)

🚨 Anomalies
[None | Detail if any]

→ Vào /ads-dashboard để xem details
```

## Setup Cron 7AM

### Option 1: cron-job.org (Free, recommended)
URL: `https://your-domain.com/api/auto-daily-ops?key=YOUR_KEY&brand=BRAND_ID`
Schedule: `0 0 * * *` (7AM VN = 0 UTC)

### Option 2: Vercel Cron Pro plan
```json
{
  "crons": [{
    "path": "/api/auto-daily-ops?brand=BRAND_ID",
    "schedule": "0 0 * * *"
  }]
}
```

## Manual Trigger
```
/auto-daily-ops society-automation
```

Khi run manual, Claude sẽ:
1. Confirm brand-id valid
2. Pull last 24h data
3. Run 3 persona analyses (Ads Lead + CRO Lead + Analyst)
4. Output Telegram-formatted report ready to copy

## Integration Required

- ✅ Meta Ads API token (setup: `automation/integrations/meta-ads-api-setup.md`)
- ✅ GA4 service account (setup: `automation/integrations/ga4-api-setup.md`)
- ⚙️ TikTok Ads (optional)
- ✅ Telegram Bot token (setup: `automation/integrations/telegram-bot-setup.md`)

## Anomaly Triggers

Daily ops sẽ raise alert nếu:
- Spend +50% vs 7-day avg (over-pacing)
- ROAS drop >40% vs 7-day avg
- Zero conversions in 24h dù có spend
- CTR drop >50% (creative fatigue)
- Funnel any-step drop >30% CR

→ Sẽ ping kèm `/auto-anomaly-alert` deep-dive context.

## Next Step

Sau khi `/auto-daily-ops` show insights:
- Anh chị có thể trigger `/auto-creative-refresh` nếu CTR drop
- Hoặc `/auto-audience-expand` nếu LAL ROAS drop
- Hoặc anh duyệt actions từ Ads Lead trực tiếp Meta Ads Manager
