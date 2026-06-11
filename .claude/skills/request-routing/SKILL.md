---
name: request-routing
description: "Decide which specialist agent handles each user request based on domain match, complexity, and dependencies"
version: 1.0.0
category: orchestration
tags: [routing, decision-tree, agent-selection]
---

# Request Routing Skill

## When to Use

Activate when:
- New user request comes in (any agent doesn't matter)
- Multi-step request needs decomposition
- Ambiguous request needs clarification
- Conflicting agent boundaries

## Core Principle

**Every request belongs to ONE agent's PRIMARY domain.** Even if multiple agents touch it, ONE owns it.

## Domain Matrix

| Request Type | Primary Agent | Secondary (if needed) |
|--------------|----------------|------------------------|
| Market research | Offer | - |
| Competitor analysis | Offer | - |
| Offer packaging | Offer | Brand (alignment check) |
| Funnel design | Attraction | Insights (data baseline) |
| Content creation | Attraction | Brand (voice), Insights (winning patterns) |
| Lead magnet | Attraction | Conversion (bridge to offer) |
| Sales page | Conversion | Brand (voice), Offer (value stack) |
| Copy variations | Conversion | Brand (tone) |
| Objection handling | Conversion | Insights (real objections from reviews) |
| Payment setup | Deliver | - |
| Telegram bot | Deliver | - |
| Delivery automation | Deliver | - |
| Landing page build | Deliver | Conversion (copy) |
| Vercel deploy | Deliver | Tracking (pixel verify) |
| Payment embed | Deliver | - |
| Social analytics | Insights | - |
| Revenue report | Insights | - |
| Optimization advice | Insights | Multi-agent depending on area |
| Brand discovery | Brand | Offer (audience definition) |
| Visual identity | Brand | - |
| Brand voice | Brand | - |
| Brand check | Brand | - |
| Pixel installation | Ads or Tracking | Both work |
| API integration | Ads (ads-integration skill) | - |
| FB Ads optimize | Ads | Insights (cross-check data) |
| TikTok Ads | Ads | - |
| Ad creative | Ads | Brand (voice), Attraction (winning patterns) |
| GA4 query | Ads (or Insights) | - |
| Clarity audit | Ads | - |
| Pixel event add | **Tracking** | Deliver (deploy) |
| Pixel event audit | **Tracking** | - |
| Event taxonomy | **Tracking** | - |
| Daily report | **Orchestrator** | Insights + Ads |
| Weekly review | **Orchestrator** | Insights + Ads |
| Anomaly investigation | **Orchestrator** | Insights + Tracking + Ads + Deliver |
| New product launch | **Orchestrator** | All agents in sequence |

## Routing Decision Tree

### Step 1: Identify primary domain

Look at request, ask:

```
"Is this primarily about ___?"

- Money/agent-revenue/pricing → Offer (research) or Insights (reporting)
- Customers/audience → Offer (research) or Attraction (acquisition)
- Content/agent-copy → Attraction or Conversion
- Site/page/agent-deploy → Deliver
- Brand/agent-voice/agent-visual → Brand
- Ads/agent-optimize/data → Ads
- Tracking/pixel/events → Tracking
- Complex/multiple/strategic → Orchestrator
```

### Step 2: Check for dependencies

Before routing to chosen agent, check prerequisites:

| Agent | Required Prerequisites |
|-------|--------------------------|
| Conversion | Offer must be defined |
| Attraction | Brand voice should exist (warn if not) |
| Ads | Integration must be set up |
| Tracking | Site files must exist |
| Insights | Data sources must be tracking |
| Deliver | Brand visual must exist for landing pages |

If prerequisite missing → route there FIRST.

### Step 3: Estimate complexity

```
SIMPLE (1 agent, < 30 min)
  → Direct route, no orchestrator needed

MEDIUM (2-3 agents, 30 min - 2 hours)
  → Orchestrator manages sequence

COMPLEX (4+ agents, 2+ hours OR cross-domain)
  → Orchestrator full workflow execution
```

### Step 4: Confirm with user

For COMPLEX routing, show plan before executing:
```
Em đề xuất route:
1. Agent A: [task] — [time]
2. Agent B: [task] — [time]
3. Agent C: [task] — [time]

Total: [X hours]. Em proceed?
```

## Routing Patterns

### Pattern A: Single Agent (most common)

```
User: "Build sales page for AI Kit"
↓
Decision: Conversion Agent (primary)
↓
Route: Conversion Agent /agent-sales-page
↓
Output: Sales page draft
```

### Pattern B: Sequential Multi-Agent

```
User: "Launch new product"
↓
Decision: Orchestrator (complex)
↓
Sequence:
  1. Offer Agent /agent-research + /agent-offer
  2. Brand Agent /agent-brand-check
  3. Attraction Agent /agent-funnel
  4. Conversion Agent /agent-sales-page
  5. Deliver Agent /agent-landing-page + /agent-deploy
  6. Tracking Agent /agent-tracking-event add
  7. Ads Agent /agent-integration + /agent-ad-creative
↓
Output: Full launch package
```

### Pattern C: Parallel Multi-Agent

```
User: "Daily report"
↓
Decision: Orchestrator (daily workflow)
↓
Parallel:
  - Insights Agent /agent-revenue daily
  - Ads Agent /agent-fb-ads optimize
  - Ads Agent /agent-tiktok-ads optimize
  - Ads Agent /agent-clarity audit
↓
Synthesize → Telegram message
```

### Pattern D: Conditional Multi-Agent

```
User: "Why is ROAS dropping?"
↓
Decision: Orchestrator (diagnosis)
↓
Step 1: Insights Agent → confirm + identify scope
  ↓ If due to creative fatigue → Ads Agent /agent-ad-creative refresh
  ↓ If due to audience saturation → Ads Agent /agent-fb-ads audit audience
  ↓ If due to landing page issue → Tracking Agent verify events, Deliver Agent check site
  ↓ If due to competitor pressure → Offer Agent /agent-competitor analysis
```

### Pattern E: Prerequisite Routing

```
User: "Optimize FB Ads"
↓
Check: Is integration set up?
  → No → Route to Ads Agent /agent-integration setup FIRST
  → Yes → Proceed
↓
Route: Ads Agent /agent-fb-ads optimize
```

## Reference Files

- `references/domain-boundaries.md` — Detailed domain map with edge cases
- `references/workflow-patterns.md` — Common multi-agent sequences
- `references/conflict-resolution.md` — When agents disagree

## Best Practices

1. **Default to single agent** — only orchestrate if truly multi-domain
2. **Check prerequisites** — don't route to dependent agent if blocked
3. **Confirm complex routes** — get user approval before long workflows
4. **Pass context between agents** — avoid redundant intake
5. **Synthesize outputs** — combine specialist outputs into unified response
6. **Be explicit about scope** — tell user what's in/out of scope

## Anti-patterns to AVOID

❌ Routing to multiple agents when one would suffice
❌ Skipping prerequisite checks (causes blockers downstream)
❌ Hidden routing (user doesn't know which agent did what)
❌ Mixing concerns (giving Conversion Agent analytics task)
❌ Over-orchestrating simple requests
❌ Asking user to choose agent (user shouldn't need to know architecture)

## Output Format

For routing decision:

```markdown
## Routing Decision

**Request**: [user's request]

**Primary domain**: [Agent X]

**Reasoning**: [why this agent owns this]

**Dependencies**:
- [Prerequisite 1: status]
- [Prerequisite 2: status]

**Route**:
1. [Agent A]: [task]
2. [Agent B]: [task]
3. [Agent C]: [task]

**Estimated time**: [X hours]

**Approval points**:
- Before [step]: [why]
- After [step]: [why]

Em proceed?
```
