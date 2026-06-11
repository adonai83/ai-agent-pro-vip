# Workflow Templates — Copy-Paste Workflow Blueprints

10 ready-to-execute multi-agent workflow templates.

## Template 1: First-Time Setup (New User)

```yaml
name: First Time Setup
trigger: User has nothing built yet
duration: 2-3 days active work
agents: All 9

steps:
  - phase: Foundation
    parallel: false
    actions:
      - agent: Brand Agent
        skill: brand-discovery
        command: /agent-brand discovery
        time: 30min

  - phase: Strategy
    parallel: false
    requires: [Brand Discovery output]
    actions:
      - agent: Offer Agent
        skill: market-research
        command: /agent-research [niche]
        time: 1 hour
      - agent: Offer Agent
        skill: offer-packaging
        command: /agent-offer [product]
        time: 30min

  - phase: Tracking Setup
    parallel: true
    actions:
      - agent: Ads Agent
        skill: ads-integration
        command: /agent-integration setup
        time: 1-2 hours active + 5-10 day wait for TikTok

  - phase: Marketing Assets
    parallel: true
    requires: [Brand, Offer]
    actions:
      - agent: Attraction Agent
        skill: funnel-architecture
        command: /agent-funnel
        time: 1 hour
      - agent: Conversion Agent
        skill: sales-page-blueprint
        command: /agent-sales-page full
        time: 1-2 hours
      - agent: Deliver Agent
        skill: payment-setup-guide
        command: /agent-payment-setup
        time: 1 hour
      - agent: Deliver Agent
        skill: notification-setup-guide
        command: /agent-notification
        time: 30min

  - phase: Deployment
    parallel: false
    requires: [Marketing Assets]
    actions:
      - agent: Deliver Agent
        skill: landing-page-builder
        command: /agent-landing-page
        time: 1 hour
      - agent: Tracking Agent
        skill: html-event-injection
        command: /agent-tracking-event add (all standard)
        time: 1 hour
      - agent: Deliver Agent
        skill: vercel-deployment
        command: /agent-deploy production
        time: 15min

  - phase: Launch
    parallel: false
    requires: [Deployment]
    actions:
      - agent: Ads Agent
        skill: ads-creative-generator
        command: /agent-ad-creative facebook 5
        time: 30min
      - agent: Ads Agent
        skill: ads-creative-generator
        command: /agent-ad-creative tiktok 5
        time: 30min
      - manual: Anh launch ads in respective platforms

success_criteria:
  - Brand guideline document
  - Sales page deployed + live
  - Payment + Telegram working
  - Tracking events validated
  - First ads running
```

## Template 2: Daily Optimization Cycle

```yaml
name: Daily Optimization
trigger: Scheduled 8:30 AM daily
duration: 15 min
agents: Orchestrator + Insights + Ads

steps:
  - phase: Data Pull (parallel)
    parallel: true
    actions:
      - agent: Ads Agent
        action: pull yesterday's FB Ads data
      - agent: Ads Agent
        action: pull yesterday's TikTok Ads data
      - agent: Ads Agent
        action: pull yesterday's GA4 data
      - agent: Ads Agent
        action: pull yesterday's Clarity insights
      - agent: Deliver Agent
        action: pull SePay yesterday revenue

  - phase: Analysis
    actions:
      - agent: Insights Agent
        action: reconcile across sources
      - agent: Insights Agent
        action: compare vs targets
      - agent: Insights Agent
        action: detect anomalies

  - phase: Report
    actions:
      - agent: Orchestrator
        action: generate Telegram message
      - agent: Orchestrator
        action: send to Telegram
      - agent: Orchestrator
        action: save report to file

success_criteria:
  - Report sent before 9 AM
  - Anomalies flagged if any
  - Action item clear
```

## Template 3: Weekly Optimization Cycle

```yaml
name: Weekly Optimization
trigger: Scheduled Sunday 8 PM
duration: 60-90 min
agents: Orchestrator + Insights + Ads + Tracking

steps:
  - phase: 7-Day Aggregation
    actions:
      - agent: Ads Agent (FB + TikTok)
        action: pull 7-day data
      - agent: Insights Agent
        action: aggregate funnel metrics
      - agent: Ads Agent
        action: clarity friction patterns

  - phase: Analysis
    actions:
      - agent: Ads Agent
        action: identify top 25% / bottom 25%
      - agent: Ads Agent
        action: creative fatigue check
      - agent: Ads Agent
        action: audience saturation check
      - agent: Insights Agent
        action: cross-source reconciliation

  - phase: Recommendations
    actions:
      - agent: Ads Agent
        action: propose scale candidates (+30% budget)
      - agent: Ads Agent
        action: propose kill candidates
      - agent: Ads Agent
        action: generate next-week creative briefs

  - phase: Approval + Execute
    actions:
      - agent: Orchestrator
        action: present recommendations to user
      - user: approve/reject each
      - agent: Ads Agent
        action: execute approved actions

  - phase: Documentation
    actions:
      - agent: Orchestrator
        action: weekly report → Telegram
      - agent: Orchestrator
        action: save report to file

success_criteria:
  - All top/bottom performers identified
  - Decisions approved + executed
  - Creative pipeline ready for next week
  - Weekly forecast generated
```

## Template 4: Anomaly Response

```yaml
name: Anomaly Response
trigger: KPI deviation > 50% OR user emergency
duration: 15-30 min
agents: Orchestrator + multiple

steps:
  - phase: Scope
    actions:
      - agent: Insights Agent
        action: confirm anomaly + magnitude
      - agent: Insights Agent
        action: identify scope (channel/time/page)

  - phase: Hypothesize
    actions:
      - agent: Orchestrator
        action: list likely causes by probability

  - phase: Investigate (parallel)
    parallel: true
    actions:
      - agent: Ads Agent
        action: check ad campaign status
      - agent: Deliver Agent
        action: check site uptime + Vercel
      - agent: Tracking Agent
        action: verify events firing
      - agent: Deliver Agent
        action: check SePay webhook

  - phase: Identify Root Cause
    actions:
      - agent: Orchestrator
        action: synthesize findings
      - agent: Orchestrator
        action: confirm specific cause

  - phase: Fix
    conditional: true
    actions:
      - if: cause is obvious + pre-approved
        action: auto-execute fix
      - else: propose fix to user, await approval

  - phase: Verify
    actions:
      - agent: Insights Agent
        action: confirm metric recovering
      - delay: 30 min
      - agent: Insights Agent
        action: re-check post-fix

  - phase: Post-Mortem
    actions:
      - agent: Orchestrator
        action: document timeline
      - agent: Orchestrator
        action: generate prevention plan
      - agent: Orchestrator
        action: notify user via Telegram

success_criteria:
  - Metric recovered to baseline
  - Root cause documented
  - Prevention added to runbook
  - User informed throughout
```

## Template 5: Brand Refresh / Rebrand

```yaml
name: Brand Refresh
trigger: User wants to refine brand
duration: 1-2 weeks
agents: Brand + content-touching agents

steps:
  - phase: Discovery
    actions:
      - agent: Brand Agent
        skill: brand-discovery
        command: /agent-brand discovery (re-do)

  - phase: Visual
    requires: [Discovery]
    actions:
      - agent: Brand Agent
        skill: visual-identity
        command: /agent-brand visual

  - phase: Voice
    requires: [Discovery]
    actions:
      - agent: Brand Agent
        skill: brand-voice
        command: /agent-brand voice

  - phase: Audit Existing
    requires: [Visual, Voice]
    actions:
      - agent: Brand Agent
        skill: content-brand-sync
        command: /agent-brand-check sweep (existing content)

  - phase: Apply Updates
    parallel: true
    actions:
      - agent: Conversion Agent
        action: update sales pages with new tone
      - agent: Attraction Agent
        action: update content templates
      - agent: Deliver Agent
        action: update landing page colors
      - agent: Ads Agent
        action: refresh ad creatives

success_criteria:
  - New brand guideline document
  - All existing materials updated
  - Brand-check passes 9+/10 on samples
```

## Template 6: Conversion Rate Optimization Sprint

```yaml
name: CRO Sprint
trigger: User wants to improve conversion
duration: 2-4 weeks
agents: Multiple

steps:
  - phase: Baseline
    actions:
      - agent: Insights Agent
        action: current funnel metrics
      - agent: Ads Agent
        action: clarity audit (friction)

  - phase: Identify Top Issue
    actions:
      - agent: Orchestrator
        action: rank issues by impact

  - phase: Hypothesis Generation
    actions:
      - agent: Conversion Agent
        action: copy hypotheses
      - agent: Deliver Agent
        action: UX hypotheses
      - agent: Brand Agent
        action: positioning hypotheses

  - phase: A/B Test Setup
    actions:
      - agent: Tracking Agent
        action: add variant tracking
      - agent: Conversion Agent
        action: create variant
      - agent: Deliver Agent
        action: deploy variant

  - phase: Measure (2 weeks)
    actions:
      - agent: Insights Agent
        action: daily monitoring
      - agent: Insights Agent
        action: statistical significance check

  - phase: Decide + Iterate
    actions:
      - if: significant winner
        action: ship winner
      - elif: no significance
        action: extend test or pivot
      - else: archive learning, try next hypothesis

success_criteria:
  - Conversion rate improved measurably
  - Learning documented
  - Pattern repeatable
```

## Template 7: Launch New Channel

(See `request-routing/references/workflow-patterns.md` Pattern 5)

## Template 8: Customer Re-engagement

```yaml
name: Re-engage Churned Customers
trigger: User wants to win back inactive customers
duration: 1 week
agents: Multiple

steps:
  - phase: Segment
    actions:
      - agent: Insights Agent
        action: identify churned (no purchase in 60 days)

  - phase: Diagnose
    actions:
      - agent: Insights Agent
        action: why did they churn (data + qualitative)

  - phase: Strategy
    actions:
      - agent: Offer Agent
        action: re-engagement offer
      - agent: Conversion Agent
        action: win-back email sequence

  - phase: Execute
    actions:
      - agent: Deliver Agent
        action: send sequence
      - agent: Tracking Agent
        action: track engagement

  - phase: Measure
    actions:
      - agent: Insights Agent
        action: re-engagement rate

success_criteria:
  - 5-15% re-engage typically
```

## Template 9: Quarterly Strategic Review

```yaml
name: Quarterly Review
trigger: First Monday of quarter
duration: Full day (4-6 hours)
agents: All

steps:
  - phase: Data Aggregation (60 min)
    parallel: true
    actions:
      - agent: Insights Agent
        action: 90-day revenue report
      - agent: Ads Agent
        action: 90-day channel attribution
      - agent: Insights Agent
        action: 90-day funnel trends
      - agent: Brand Agent
        action: brand consistency audit

  - phase: Strategic Synthesis (60 min)
    actions:
      - agent: Orchestrator
        action: which channels working
      - agent: Orchestrator
        action: which products winning
      - agent: Orchestrator
        action: where to double down

  - phase: Next Quarter Plan (90 min)
    actions:
      - agent: Offer Agent
        action: new offers to test
      - agent: Attraction Agent
        action: content strategy adjustments
      - agent: Ads Agent
        action: budget reallocation
      - agent: Brand Agent
        action: brand evolution if needed

  - phase: Action Plan (30 min)
    actions:
      - agent: Orchestrator
        action: prioritize Q+1 initiatives
      - agent: Orchestrator
        action: assign workflows to weeks

success_criteria:
  - Q+1 roadmap defined
  - Top 3 initiatives identified
  - Budget allocated
```

## Template 10: Crisis Recovery

```yaml
name: Crisis Recovery
trigger: Major issue (site down, account banned, viral negative attention)
duration: Hours to days
agents: All

steps:
  - phase: Immediate Stabilization
    parallel: true
    actions:
      - agent: Deliver Agent
        action: restore site if down
      - agent: Ads Agent
        action: pause all ads if attribution broken
      - agent: Tracking Agent
        action: preserve data integrity

  - phase: Communication
    actions:
      - agent: Conversion Agent
        action: customer communication
      - agent: Attraction Agent
        action: social media response

  - phase: Root Cause
    actions:
      - agent: Orchestrator
        action: full anomaly response

  - phase: Recovery
    actions:
      - Domain-specific recovery actions

  - phase: Lessons Learned
    actions:
      - agent: Orchestrator
        action: post-mortem
      - agent: Orchestrator
        action: prevention plan

success_criteria:
  - Crisis contained
  - Customers communicated to
  - Operations restored
  - Prevention plan in place
```

---

## Using Templates

### Loading template
```
User: /agent-orchestrate using template "First Time Setup"
   ↓
Orchestrator loads template
   ↓
Walks through phases sequentially
   ↓
Adapts based on user's existing assets
```

### Customizing template
- Skip phases where assets exist
- Compress time if expert user
- Extend time if learning

### Creating new templates
When workflow happens 3+ times → save as template.

Add to this file with same structure.

## Template Maintenance

- Update time estimates with actuals
- Add new templates as scenarios emerge
- Retire unused templates
- Version control changes
