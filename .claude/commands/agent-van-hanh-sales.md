---
description: 💼 Sales Ops Sales Ops — pipeline review, deal scoring, follow-up automation
argument-hint: "[action]"
---

# /agent-sales [action]

> **Sales Ops Agent** — invoke Sales Ops để run pipeline analysis, deal qualification, follow-up cadence, hoặc close-rate optimization.

## Quick Examples

```
/agent-sales pipeline-review        → Full pipeline health check
/agent-sales score-leads            → Score current leads (BANT framework)
/agent-sales followup-sequence      → Generate follow-up email cadence
/agent-sales forecast Q3            → Revenue forecast next quarter
/agent-sales deal-rescue            → Identify stuck deals + unstick playbook
```

## Workflow

1. **Pull deal data** từ CRM / Google Sheets (stage, value, age, last-touch)
2. **Sales Ops qualifies** mỗi deal theo BANT (Budget, Authority, Need, Timeline)
3. **Identify bottlenecks** — stage có nhiều deal stuck nhất
4. **Generate action plan** — top 3 deals cần push, top 3 cần kill
5. **Draft follow-up messages** cho high-value stuck deals
6. **Output Telegram-ready report** với CTAs anh duyệt

## Output Format

```
💼 SALES OPS — [Date]

📊 Pipeline Snapshot
Total: X deals | Value: Y VND
Hot (>70% close): N deals
Warm (40-70%): N deals
Cold (<40%): N deals

🎯 Sales Ops's Top 3 Actions
1. [Deal A] — Push: send case study + call invite
2. [Deal B] — Kill: 30+ days silent, deprioritize
3. [Deal C] — Nurture: educate on objection X

📞 Follow-up Drafts Ready
- 3 emails (high-intent)
- 2 Zalo messages (mid-funnel)

⚠️ Stuck Deals Alert
[Deal X] 14 days no response — playbook attached

→ Duyệt actions hoặc gõ /agent-sales deal-rescue
```

## Integration với Other Agents

- **Account Lead** (Account Mgmt) — handoff closed deals cho onboarding
- **Ops Lead** (Operations) — escalate process bottlenecks
- **Insights Agent** — feed conversion data ngược về `/optimize sales-funnel`
- **Conversion Agent** — generate fresh objection rebuttals khi Sales Ops flag pattern

## Next Step Recommendations

Sau khi Sales Ops output report:
- `/agent-account [account-id]` — onboard deals Sales Ops đã close
- `/objection [category] [product]` — build rebuttal cho objection Sales Ops flag
- `/copy follow-up [context]` — refine follow-up sequence Sales Ops drafted
- `/sales-pipeline [period]` — full Sales Ops + Account Lead joint review
