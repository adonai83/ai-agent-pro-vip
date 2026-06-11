---
name: weekly-optimization
description: "Weekly orchestration — analyze 7-day data, identify top/bottom performers, generate scaling decisions, execute with approval"
version: 1.0.0
category: orchestration
tags: [weekly, optimization, scaling, strategic]
---

# Weekly Optimization Skill

## When to Use

Activate when:
- User runs `/agent-weekly-review`
- Scheduled trigger fires (Sunday 8 PM)
- User says "weekly review" or "tuần này nhìn lại"
- Major decisions needed (budget reallocation)

## Workflow Overview

```
Sunday 8 PM trigger
   ↓
1. Aggregate 7-day data (15 min)
   - From all sources
   - WoW + MoM comparison
   - Per-ad-set, per-channel, per-product
   ↓
2. Identify performers (10 min)
   - Top 25% (scale candidates)
   - Bottom 25% (kill candidates)
   - Middle 50% (monitor)
   ↓
3. Cross-reference Clarity (15 min)
   - Friction patterns
   - UX issues from recordings
   ↓
4. Strategy proposal (15 min)
   - Budget reallocation
   - Creative refresh plan
   - Landing page fixes
   ↓
5. User approval (var)
   - Each major change reviewed
   ↓
6. Execute approved changes (15 min)
   - API calls to FB / TikTok
   - HTML edits via Tracking Agent
   - Deploy via Deliver Agent
   ↓
7. Generate weekly report (10 min)
   ↓
8. Telegram send + save to file
```

## Weekly Analysis Framework

### Tier 1: Performance scan
For each ad / ad set / campaign:

| Tier | Criteria | Action |
|------|----------|--------|
| **Top 25%** | ROAS > avg × 1.3 | SCALE +30% budget |
| **Top 5%** | ROAS > avg × 2 | SCALE +50% budget + duplicate |
| **Middle 50%** | Within ±30% of avg | CONTINUE, monitor |
| **Bottom 25%** | ROAS < avg × 0.7 | REFRESH creative or PAUSE |
| **Bottom 10%** | ROAS < 1x or 0 conv | KILL |

### Tier 2: Audience analysis
- Frequency by audience
- Saturation signals
- Lookalike expansion opportunities

### Tier 3: Creative analysis
- Fatigue patterns (CTR declining)
- Winning hook patterns (replicate)
- Losing pattern (avoid)

### Tier 4: Funnel analysis
- Where drop-offs concentrated?
- Page-level conversion rates
- Mobile vs desktop split

## Standard Weekly Report

```markdown
📊 Weekly Report MM/DD - MM/DD

═══════════════════════════════════

WEEK SUMMARY
📊 vs Last Week
- Visitors: X (+/-Y%)
- Conversions: X (+/-Y%)
- Revenue: Xđ (+/-Y%)
- CPA: Xđ (+/-Y%)
- ROAS: X.Xx (+/-Y%)

═══════════════════════════════════

TOP PERFORMERS 🟢
Ad #1: "Pain Hook v3"
- Spend: Xđ
- ROAS: 4.2x
- Recommendation: SCALE +30%

Ad #2: ...

═══════════════════════════════════

BOTTOM PERFORMERS 🔴
Ad #5: "Generic Promise"
- Spend: Xđ
- ROAS: 0.6x for 4 days
- Recommendation: KILL

Ad #7: ...

═══════════════════════════════════

CREATIVE INSIGHTS
✅ Winning patterns this week:
- Founder face + specific number → CTR +35% vs avg
- Story-led hooks → engagement +40%

❌ Losing patterns:
- Generic stock photos
- Long English copy

═══════════════════════════════════

AUDIENCE INSIGHTS
🎯 Best: Lookalike 1% engagers (ROAS 4.8x)
⚠️ Saturating: Cold interest "Marketing" (frequency 3.8)
🆕 Recommend test: LAL 1% purchasers

═══════════════════════════════════

PAGE INSIGHTS (from Clarity)
🔴 Friction at "Pricing section" — 40% drop
🟡 Mobile checkout slower than desktop (+30% abandons)
✅ Hero CTA clicks 72% of all clicks (working)

═══════════════════════════════════

DECISIONS NEEDED
1. SCALE: Ad #1 +30% (impact +1.5M revenue/week)
2. KILL: Ad #5 (save 1.4M wasted spend/week)
3. REFRESH: Ad #7 (creative fatigue)
4. TEST: New LAL 1% purchasers
5. FIX: Pricing section UX issue

═══════════════════════════════════

NEXT WEEK FORECAST
Expected revenue: Xđ (vs this week Yđ)
Expected ROAS: X.Xx
Expected spend: Xđ

═══════════════════════════════════
```

## Decision Approval Workflow

For each recommendation, ask user:

```
Decision 1: SCALE Ad #1 +30% budget (200K → 260K/day)
- Expected impact: +1.5M revenue/week, +700K profit
- Risk: ROAS may drop slightly as audience expands
- Approve? (y/n)
```

User responds → execute approved.

## Auto-execute Rules (Pre-approved)

If user pre-defines rules in workflow config, auto-execute:

```yaml
# ~/.cnt/auto-rules.yml
rules:
  - condition: "ROAS > 4x for 3+ days AND frequency < 2.5"
    action: "scale +30%"
    max_daily_change: 30  # percent

  - condition: "ROAS < 0.5x for 3+ days"
    action: "pause"
    notify: true

  - condition: "Frequency > 4 AND CTR dropped > 30%"
    action: "refresh_creative_brief"
    notify: true
```

Auto-execute matches → no approval needed, just notification.

## Reference Files

- `references/scaling-decision-trees.md` — Detailed scale/kill criteria
- `references/clarity-friction-patterns.md` — Common UX issues from data
- `references/creative-pipeline-planning.md` — Next week creative briefs

## Best Practices

1. **Sunday 8 PM run** — early enough to plan Monday actions
2. **Show before/after for each decision** — projected impact
3. **Approve in batch, not 1-by-1** — efficient user time
4. **Save full report to file** — historical record for trends
5. **Use Clarity to validate ad insights** — ad metric without UX context misleads

## Anti-patterns to AVOID

❌ Generic "performance was stable"
❌ 50 decisions, each tiny
❌ Auto-pause without notification
❌ Reacting to 1-day spikes (use 7-day average)
❌ Ignoring Clarity insights (UX issues affect ad performance)
❌ Forgetting to forecast next week (no learning)

## Output Format

```markdown
## Weekly Optimization — Week MM/DD - MM/DD

### Data summary
[Standard weekly report]

### Decisions executed (with approval)
- ✅ Scaled Ad #1 +30%
- ✅ Killed Ad #5
- 🟡 Refreshed Ad #7 (new creative briefs generated)

### Decisions deferred
- Test LAL 1% purchasers — awaiting anh's approval on budget
- Fix pricing section — needs Conversion Agent /agent-sales-page review

### Files generated
- plans/reports/weekly-MM-DD.md
- plans/reports/creative-briefs-next-week.md

### Next steps
- Anh review LAL test budget
- Anh approve pricing section A/B test
- Em monitor scaled Ad #1 daily 8:30 AM
```
