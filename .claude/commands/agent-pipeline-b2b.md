---
description: 📈 Sales Pipeline — full review joint Sales Ops + Account Lead cho given period
argument-hint: "[period]"
---

# /sales-pipeline [period]

> **Joint Sales + Account review** — Sales Ops analyzes deals in-flight, Account Lead reviews portfolio retention + expansion, combined output cho leadership decision.

## Quick Examples

```
/sales-pipeline weekly            → Last 7 days deals + accounts
/sales-pipeline monthly           → Full month review
/sales-pipeline Q3                → Quarterly business review (QBR)
/sales-pipeline last-30           → Trailing 30-day snapshot
/sales-pipeline ytd               → Year-to-date pipeline + ARR
```

## Workflow

1. **Pull period data** — new deals, closed-won, closed-lost, expansion, churn
2. **Sales Ops analyzes** new pipeline — sources, win rate, sales cycle, stuck deals
3. **Account Lead analyzes** existing portfolio — health, NRR, expansion booked, churn risks
4. **Combine forecast** — net new ARR + expansion ARR − churn ARR = net growth
5. **Identify themes** — best lead source, top objection, common churn reason
6. **Output executive summary** với decisions queued cho anh chị duyệt

## Output Format

```
📈 SALES PIPELINE — [Period]

💰 Period Snapshot
New ARR: X VND (Y deals)
Expansion ARR: Z VND (N accounts upgraded)
Churn ARR: -A VND (M accounts lost)
Net Growth: B VND (C% vs prior period)

🎯 Sales Ops's Sales View
Win rate: X% (vs Y% prior)
Avg cycle: N days
Top source: [Channel] (Z% pipeline)
Stuck deals: M deals >21 days no movement

🤝 Account Lead's Account View
NRR: X% (target 110%)
Expansion-ready: N accounts
Churn-saved this period: M
At-risk for next period: P

🚨 Joint Decisions Queued
1. KILL 4 dead deals (Sales Ops)
2. UPGRADE 3 accounts to Tier 2 (Account Lead)
3. RESCUE 2 churn-imminent (Account Lead + offer credit)
4. DOUBLE-DOWN on [top source] (Sales Ops)

📊 Next Period Forecast
Conservative: X VND
Likely: Y VND
Stretch: Z VND

→ Duyệt decisions hoặc /optimize sales-funnel
```

## Integration với Other Agents

- **Sales Ops** + **Account Lead** — primary drivers, generate joint report
- **Ops Lead** (Operations) — flagged systemic issues route to him
- **Insights Agent** — pulls source-of-truth analytics + revenue data
- **Offer Agent** — receives signal khi pricing / packaging cần adjust
- **Conversion Agent** — receives top-objection list cho rebuttal update

## Next Step Recommendations

Sau khi `/sales-pipeline` output:
- `/agent-sales deal-rescue` — execute stuck-deal playbook
- `/agent-account portfolio-review` — deep-dive at-risk accounts
- `/agent-ops automation-audit` — fix process bottleneck blocking growth
- `/revenue [period]` — Insights Agent reconcile booked vs collected
- `/forecast` — projection next period với confidence intervals
