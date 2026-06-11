---
description: 🤝 Account Mgmt Account Lead — onboarding, retention, expansion, churn rescue
argument-hint: "[account-id]"
---

# /agent-account [account-id]

> **Account Management Agent** — invoke Account Lead cho onboarding new customers, retention check-ins, expansion opportunities, hoặc churn rescue playbook.

## Quick Examples

```
/agent-account ACC-001               → Full account health review
/agent-account ACC-001 onboard       → 30-60-90 onboarding plan
/agent-account ACC-001 expand        → Upsell / cross-sell opportunities
/agent-account ACC-001 rescue        → Churn risk → save playbook
/agent-account portfolio-review      → All accounts health snapshot
```

## Workflow

1. **Pull account data** — purchase history, engagement, support tickets, NPS
2. **Account Lead calculates** health score (green/yellow/red) per account
3. **Identify lifecycle stage** — onboarding / adopting / mature / at-risk
4. **Surface expansion signals** — feature usage, team growth, integration depth
5. **Draft personalized outreach** — check-in, QBR invite, or rescue message
6. **Output dashboard** với priority accounts + next-touch recommendations

## Output Format

```
🤝 ACCOUNT MGMT — [Date]

📊 Portfolio Health
🟢 Healthy: X accounts (Y% MRR)
🟡 At-risk: N accounts (Z% MRR)
🔴 Churn-imminent: M accounts

🎯 Account Lead's Priority Accounts
1. ACC-007 — Expand: ready cho Tier 2 upgrade
2. ACC-013 — Rescue: 21 days inactive, send re-engage
3. ACC-022 — QBR due: schedule review call

💌 Outreach Drafts
- 4 check-in emails ready
- 2 expansion proposals
- 1 rescue sequence (3 touches)

📈 Expansion Pipeline
Potential ARR add: X VND from 5 accounts

→ Duyệt outreach hoặc /agent-account ACC-013 rescue
```

## Integration với Other Agents

- **Sales Ops** (Sales Ops) — receive newly closed deals cho onboarding handoff
- **Ops Lead** (Operations) — flag recurring support patterns cho process fix
- **Insights Agent** — feed retention data ngược về `/analytics retention [period]`
- **Deliver Agent** — coordinate product delivery + follow-up touchpoints

## Next Step Recommendations

Sau khi Account Lead output report:
- `/agent-ops [process]` — fix systemic issue Account Lead surface (e.g. onboarding gap)
- `/content email expansion` — build expansion campaign Account Lead ID'd
- `/sales-pipeline [period]` — joint Sales Ops + Account Lead pipeline + portfolio review
- `/optimize retention` — Insights Agent deep-dive churn drivers
