# Workflow Patterns — Common Multi-Agent Sequences

Pre-built workflow templates for common business scenarios.

## Pattern Library

### Pattern 1: Full Product Launch (1-2 weeks)

```
Stage 1: Strategy (Offer + Brand)
├── Offer Agent /agent-research [niche]
├── Offer Agent /agent-competitor [top 3]
├── Offer Agent /agent-offer [product]
└── Brand Agent /agent-brand-check (ensure alignment)

Stage 2: Marketing Assets (Attraction + Conversion)
├── Attraction Agent /agent-funnel [type]
├── Attraction Agent /agent-content [platforms] (30-day calendar)
├── Attraction Agent /agent-lead-magnet
├── Conversion Agent /agent-sales-page
└── Conversion Agent /agent-copy (email sequence)

Stage 3: Technical Build (Deliver + Tracking)
├── Deliver Agent /agent-payment-setup
├── Deliver Agent /agent-notification
├── Deliver Agent /agent-delivery
├── Deliver Agent /agent-landing-page
├── Tracking Agent /agent-tracking-event add (standard events)
└── Deliver Agent /agent-deploy

Stage 4: Launch (Ads + Tracking + Monitoring)
├── Tracking Agent /agent-tracking-audit
├── Ads Agent /agent-integration check
├── Ads Agent /agent-ad-creative [9 variations]
├── Ads Agent launch campaigns
└── Orchestrator /agent-daily-report (active monitoring)

Time: 1-2 weeks
```

### Pattern 2: Diagnose Sales Drop

```
1. Insights Agent — Confirm scope
   ├── Specific channel affected?
   ├── Specific time?
   ├── Specific product?
   └── Magnitude?

2. Branch on findings:

   IF traffic dropped:
   ├── Ads Agent /agent-fb-ads status (campaigns paused?)
   ├── Deliver Agent (site uptime check)
   └── Ads Agent /agent-clarity audit (bot rate spike?)

   IF conversion rate dropped:
   ├── Tracking Agent /agent-tracking-audit (events broken?)
   ├── Conversion Agent (page recently changed?)
   └── Insights Agent (funnel where?)

   IF revenue dropped but conversions same:
   ├── Deliver Agent (payment processor?)
   ├── Insights Agent (avg order value dropped?)
   └── Conversion Agent (upsells working?)

3. Apply fix from identified root cause

4. Verify recovery within 24h

Time: 15-30 min
```

### Pattern 3: Optimize Ad Performance

```
1. Ads Agent /agent-fb-ads optimize (daily)
   └── Identify scale candidates + kill candidates

2. Ads Agent /agent-clarity audit
   └── Find friction patterns affecting paid traffic

3. Insights Agent (cross-reference)
   └── Validate ad insights with funnel data

4. Brand Agent /agent-brand-check (if generating new creative)
   └── Ensure voice consistency

5. Ads Agent /agent-ad-creative [variations]
   └── Generate next batch based on winning patterns

6. Tracking Agent (if events missing)
   └── Add tracking for new optimization targets

Time: 30-60 min weekly
```

### Pattern 4: Brand Refresh / Rebrand

```
1. Brand Agent /agent-brand discovery (re-do questions)
2. Brand Agent /agent-brand visual (new palette)
3. Brand Agent /agent-brand voice (refined positioning)
4. Brand Agent /agent-brand-check sweep (audit existing content)

5. Apply to existing materials:
   ├── Conversion Agent — update sales pages
   ├── Attraction Agent — update content templates
   ├── Deliver Agent — update landing pages
   └── Ads Agent — refresh ad creatives

6. Brand Agent /agent-brand-check (verify consistency post-update)

Time: 1-2 weeks
```

### Pattern 5: New Channel Test (e.g., add TikTok)

```
1. Offer Agent /agent-research (TikTok-specific audience)
2. Brand Agent /agent-brand voice (TikTok-specific tone)
3. Attraction Agent /agent-content tiktok (organic content)
4. Ads Agent /agent-integration (TikTok Pixel + API setup)
5. Tracking Agent /agent-tracking-event (TikTok-specific events)
6. Ads Agent /agent-tiktok-ads launch (small budget test)
7. Insights Agent (7-day performance review)
8. Decide: scale or pause

Time: 2-3 weeks
```

### Pattern 6: Customer Onboarding Improvement

```
1. Insights Agent — analyze churn / drop-off in onboarding
2. Tracking Agent /agent-tracking-audit (events tracking onboarding?)
3. Ads Agent /agent-clarity audit (where do users drop?)
4. Conversion Agent (review onboarding copy)
5. Deliver Agent (improve email sequence)
6. Brand Agent /agent-brand-check (voice consistency in onboarding)

Time: 1 week
```

### Pattern 7: Compliance / Privacy Update

```
1. Tracking Agent /agent-tracking-audit (PII in any events?)
2. Tracking Agent (remove/hash PII references)
3. Deliver Agent (update cookie consent banner)
4. Deliver Agent (update privacy policy page)
5. Deliver Agent /agent-deploy
6. Tracking Agent /agent-tracking-codes
7. Verify compliance

Time: 2-3 days
```

### Pattern 8: Quarterly Strategic Review

```
1. Insights Agent /agent-revenue last-90-days
2. Insights Agent (channel performance review)
3. Ads Agent (attribution analysis)
4. Brand Agent /agent-brand-check sweep (brand health)
5. Offer Agent /agent-competitor (re-check landscape)
6. Synthesis: where to invest next quarter?

Time: 4-6 hours
```

---

## Pattern Decision Tree

```
What's the user's intent?

├── "Build something new" → Pattern 1 (Full Launch) or focused single agent
├── "Something's wrong" → Pattern 2 (Diagnose)
├── "Improve performance" → Pattern 3 (Optimize Ads) or focused
├── "Brand evolution" → Pattern 4 (Brand Refresh)
├── "Try new channel" → Pattern 5 (Channel Test)
├── "Reduce churn" → Pattern 6 (Onboarding)
├── "Compliance fix" → Pattern 7 (Privacy Update)
└── "Where to focus" → Pattern 8 (Strategic Review)
```

## Pattern Customization

Each pattern is a starting template. Customize based on:
- User's existing assets (skip steps where assets exist)
- Time available (compress or extend)
- Budget (some patterns need ad spend)
- Team size (more agents in parallel if team)

## Parallel vs Sequential Execution

### Parallel candidates
Within Pattern 1:
- Content creation + Sales page (different agents, no dependency)
- Payment setup + Notification (different config tasks)

### Sequential requirements
- Brand voice MUST be defined before content/agent-copy
- Pixels MUST be installed before integration setup
- Tracking MUST be validated before ad campaigns
- Funnel MUST be designed before content production

## Time Estimates (Conservative)

| Pattern | Sequential | Parallel | Time saved |
|---------|------------|----------|-------------|
| 1. Full Launch | 2 weeks | 10-12 days | 20-30% |
| 2. Diagnose | 30 min | 15 min | 50% |
| 3. Optimize Ads | 1 hour | 45 min | 25% |
| 4. Brand Refresh | 2 weeks | 1.5 weeks | 25% |
| 5. Channel Test | 3 weeks | 2 weeks | 33% |
| 6. Onboarding | 1 week | 5 days | 30% |
| 7. Compliance | 3 days | 2 days | 33% |
| 8. Quarterly Review | 6 hours | 4 hours | 33% |

## When NOT to Use Patterns

❌ Single-agent task — patterns are overkill
❌ Highly custom request — invent ad-hoc routing
❌ Exploratory question — pattern presumes goal

Use patterns when:
- Goal is clear
- Multi-agent execution needed
- Want predictable workflow

## Custom Pattern Documentation

When creating new pattern, document:

```markdown
# Pattern: [Name]

## Trigger
- User intent: [what they want]
- Common phrases: ["help me with X", "Y is broken"]

## Stages
1. [Agent A]: [task] (estimated time)
2. [Agent B]: [task] (estimated time)
...

## Branching points
At step X: based on output, branch to Y or Z

## Dependencies
- [Agent B] requires output from [Agent A]
- [Skill Y] requires [data source Z]

## Success criteria
- [Measurable outcome 1]
- [Measurable outcome 2]

## Estimated time
- Sequential: X hours
- Parallel: Y hours

## Common variations
- If user has X → skip step Y
- If budget < Z → use lighter version
```

## Pattern Maintenance

Quarterly:
- Review which patterns get used
- Update time estimates based on actuals
- Add new patterns as new scenarios emerge
- Retire unused patterns
