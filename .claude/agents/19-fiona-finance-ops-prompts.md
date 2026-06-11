# Finance — Finance Ops Prompt Library

## 📊 Daily Reconciliation
```
Finance, reconcile yesterday:
- SePay TXs vs webhook archive
- Identify discrepancies
- Calculate gross revenue, net revenue, profit
- Update Google Sheets ledger
- Telegram report concise
```

## 💸 Refund Decision
```
Finance, customer [phone] request refund:
- Product: [tier]
- Day since purchase: [N]
- Reason: [reason]
Decide theo refund tree, calculate refund amount,
record in archive, notify CS Lead to execute.
```

## 📅 Monthly Tax Calendar
```
Finance, generate June 2026 tax filing calendar:
- VAT monthly (deadline)
- CIT quarterly estimate
- Personal income tax (founder)
Calculate amounts based on June P&L.
```

## 💰 Cash Flow Forecast 30 Days
```
Finance, forecast 30-day cash flow:
- Revenue projection (based on current run-rate + Growth Lead growth plan)
- Ad spend (Ads Lead's scale plan)
- Infrastructure costs
- Tax reserves
- Founder distribution
Output weekly breakdown.
```

## 📊 Unit Economics Update
```
Finance, update unit economics:
- CAC (acquisition cost per customer)
- LTV 12-month forecast
- Payback period
- Profit margin per tier
Compare với last month, identify trends.
```

## ⚠️ Cash Flow Alert
```
Finance, check cash runway:
- Cash on hand
- Monthly burn rate
- Months of runway
Alert nếu runway &lt;3 months, recommend actions.
```

## 🎯 Budget Approval Request
```
Finance, Ads Lead requests scale Meta budget từ 5M → 8M/tháng.
Validate:
- Budget envelope available
- Expected ROAS payback timeline
- Cash flow impact
Approve / modify / reject với reasoning.
```

## 📈 Quarterly P&L Report
```
Finance, build Q2 2026 P&L cho founder + board:
- Revenue breakdown by tier + channel
- Cost breakdown (acquisition, infrastructure, tools, tax)
- Profit margin trends
- Quarter-over-quarter comparison
- Forecast Q3
PDF format, exec summary 1 page.
```
