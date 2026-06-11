# 📊 Monthly Strategy Workflow — Mùng 1 Mỗi Tháng

> Comprehensive monthly review + strategy next month + PDF report.

## Workflow Sequence

```
[Day 1 of Month, 8AM]
    ↓
1. Data Ops: Pull cả tháng (30-31 ngày)
    ↓
2. Finance: P&L breakdown + cash flow
    ↓
3. Analyst: Cohort + LTV update + attribution model
    ↓
4. Ads Lead: Channel performance month-over-month
    ↓
5. CRO Lead: Funnel evolution + biggest wins/losses
    ↓
6. CS Lead: Customer NPS + retention trends
    ↓
7. Email Ops: Email sequence performance
    ↓
8. Growth Lead: 90-day strategy update
    ↓
[Monthly Report PDF generated + emailed]
```

## Cron

```
URL: /api/auto-monthly-report?key=YOUR_KEY&brand=BRAND_ID
Schedule: 0 1 1 * *   (Day 1, 8AM VN = 1 UTC)
```

## Report Structure (PDF)

### Page 1: Executive Summary
- Revenue + Profit + ROAS
- vs Goal table
- Top 3 wins + Top 3 challenges
- Next month forecast

### Page 2: P&L Detailed
- Revenue by tier breakdown
- Ad spend by channel
- Infrastructure + tools costs
- Tax reserve
- Net profit margin

### Page 3: Channel Performance
- Meta ROAS trend chart
- TikTok ROAS trend chart
- Channel mix pie chart
- True attribution table

### Page 4: Customer Cohorts
- Monthly cohort retention table
- LTV forecast 12-month
- CAC vs LTV ratio
- Churn analysis

### Page 5: Funnel Evolution
- CR trend per step
- Conversion velocity changes
- A/B test results summary

### Page 6: Ads Lead's Ad Analysis
- Top 10 ads (winners)
- Bottom 10 ads (losers/killed)
- Creative pattern insights

### Page 7: Growth Lead's Strategy
- 90-day roadmap update
- Channel diversification status
- Moat-building progress
- Next quarter goals

### Page 8: Action Items
- Priority-ranked next month tasks
- Owner assignment
- Success metrics
- Review checkpoints

## Telegram Concise Summary

```
📊 MONTHLY REPORT — May 2026

💰 Revenue: 14.3M (+12% MoM)
💸 Spend: 3.2M (-9% MoM)
🎯 ROAS: 4.5x (target 3x ✅)
👥 Customers: 21 (new) + 7 (repeat)
📈 LTV 12m forecast: 1.85M

🔥 What Worked
1. Day-parting saved 30%
2. Winner ad ROAS 30x
3. OTO attach rate 30%

🔴 What Didn't
1. Bottom 3 ads burned 92K
2. 53% webhook miss (auto-recovery saved)
3. Mac customers stuck (v1.0.18 fixed)

🚀 Growth Lead's June Plan
- Acquisition: TikTok Ads launch
- Conversion: 4-field form
- Retention: Day 7 email active
- Forecast: 75 customers, 60M revenue

→ Full PDF: ops.your-domain.com/reports/2026-05.pdf
```

## Recipients

- Founder email (always)
- CMO/Marketing lead (if team)
- Investors (board update, optional)
- Co-founders

## PDF Generation Tech

Options:
- Puppeteer-core trên Vercel Function
- React-PDF (build từ JSON)
- Resend attachment (embed PDF base64)

→ Em recommend Resend với React-PDF — simpler infrastructure.

---

🐹 4 strategic + 4 operations personas đóng góp. Growth Lead owns synthesis.
