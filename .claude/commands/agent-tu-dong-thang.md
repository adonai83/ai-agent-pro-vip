---
description: 📊 Monthly report ngày 1 — P&L breakdown + strategy next month
argument-hint: "[brand-id] [month]"
---

# /auto-monthly-report [brand-id] [month]

> **Premium command** — Mùng 1 mỗi tháng, AI senior team build comprehensive monthly review + next-month strategy.

## Workflow

1. Pull cả tháng vừa qua (30-31 ngày)
2. P&L breakdown: revenue, ad spend, profit
3. Channel performance comparison
4. Customer cohort retention update
5. Ads Lead's monthly scorecard
6. CRO Lead's funnel evolution
7. Analyst's LTV update + forecast
8. Growth Lead's strategic plan next month
9. Generate PDF + Telegram summary

## Output (Telegram concise)

```
📊 MONTHLY REPORT — May 2026

═════════════════════════
💰 P&L
═════════════════════════
Revenue: 5.29M VND (+12% MoM)
Ad spend: 1.22M
Profit: 4.07M (77% margin)
Total customers: 11 (LTM: 11)
AOV: 740K
LTV (12m forecast): 1.45M

═════════════════════════
📈 vs Goal
═════════════════════════
Goal: 5M revenue ✅ (+5%)
Goal: 8 customers ✅ (+38%)
Goal: ROAS 3x ✅ (achieved 4.34x)

═════════════════════════
🎯 Channel Mix
═════════════════════════
Meta Ads: 87% revenue (true 78%)
TikTok: 0% (not started)
Organic: 13% (WoM + Direct)

═════════════════════════
🔥 What Worked
═════════════════════════
1. Day-parting saved 30% spend
2. Winner ad "Da-mua-nhieu" ROAS 30x
3. OTO Niche Pack 30% attach rate

═════════════════════════
🔴 What Didn't
═════════════════════════
1. Bottom 3 ads burned 92K, 0 sale
2. 53% webhook miss rate (auto-recovery saved)
3. Some Mac customers stuck (v1.0.18 fix)

═════════════════════════
🚀 Next Month Plan (Growth Lead)
═════════════════════════
Acquisition: Add TikTok Ads (30% budget test)
Conversion: A/B test 4-field form
Retention: Day 7 email automated
Forecast: 75 customers, 60M revenue

→ Full PDF: ops.your-domain.com/reports/2026-05.pdf
```

## PDF Report Includes

1. Executive summary (1 page)
2. P&L detailed (revenue source breakdown)
3. Channel performance charts
4. Customer cohort tables
5. Ads Lead's ad-level analysis (top 10 / bottom 10)
6. CRO Lead's funnel evolution chart
7. Analyst's attribution model + LTV analysis
8. Growth Lead's 30/60/90-day strategy update
9. Action items next month (priority order)

## Setup Schedule

cron-job.org URL:
```
https://your-domain.com/api/auto-monthly-report?key=YOUR_KEY&brand=BRAND_ID
```
Schedule: `0 1 1 * *` (Day 1 of month, 8AM VN = 1 UTC)

## Manual Trigger

```
/auto-monthly-report society-automation 2026-05
```

→ Specify month nếu cần generate historical report.

## Integration Required

- ✅ Same as weekly optimize
- ⚙️ PDF generation: Vercel Function với puppeteer-core OR Resend attachment

## Email Recipients

Default: Founder email only (set trong env `FOUNDER_EMAIL`).

Anh chị có thể add team:
- CMO/Marketing lead
- Investors (board update)
- Co-founders

## Next Step

Sau khi monthly report ra:
- Review action items với team (Cowork mode nếu nhiều người)
- Update OKRs/quarterly goals
- Growth Lead's plan execute tuần 1 monthly cycle

---

🐹 Tất cả 4 personas đóng góp. Growth Lead owns final synthesis.
