---
name: multi-agent-workflow
description: "Chain multiple specialist agents in sequential, parallel, or conditional patterns to complete complex requests"
version: 1.0.0
category: orchestration
tags: [workflow, multi-agent, chaining, coordination]
---

# Multi-Agent Workflow Skill

## When to Use

Activate when:
- Request spans 2+ specialist agents
- Output of one agent feeds into another
- Multiple agents needed in parallel
- Conditional branching based on agent output

## Workflow Patterns

### Pattern 1: Sequential Chain

```
Agent A → Output → Agent B (uses A's output) → Output → Agent C
```

**Use when**: Each step depends on previous output.

**Example: New product launch**
```
1. Offer Agent: /agent-research [niche]
   Output: market data + audience profile
   ↓
2. Offer Agent: /agent-offer [product]
   Input: market data
   Output: offer package
   ↓
3. Brand Agent: /agent-brand-check
   Input: offer + brand context
   Output: voice/agent-visual alignment notes
   ↓
4. Conversion Agent: /agent-sales-page
   Input: offer + brand voice
   Output: sales page draft
   ↓
5. Tracking Agent: /agent-tracking-event add standard events
   Input: sales page sections
   Output: tracking code
   ↓
6. Deliver Agent: /agent-landing-page + /agent-deploy
   Input: sales page HTML + tracking code
   Output: deployed URL
   ↓
7. Ads Agent: /agent-ad-creative
   Input: brand voice + sales page promise
   Output: ad creative briefs
```

### Pattern 2: Parallel Fan-Out

```
        ┌── Agent A ──┐
Input ──┼── Agent B ──┼── Synthesis
        └── Agent C ──┘
```

**Use when**: Tasks are independent, can run simultaneously.

**Example: Daily report**
```
Input: yesterday's date
   ↓
Parallel execute:
- Ads Agent /agent-fb-ads optimize → FB performance
- Ads Agent /agent-tiktok-ads optimize → TikTok performance
- Insights Agent /agent-revenue daily → SePay revenue
- Ads Agent /agent-clarity audit → UX insights
- Ads Agent /agent-ga4 daily → traffic data
   ↓
Synthesis: combine all outputs → unified report
   ↓
Output: Telegram message
```

### Pattern 3: Conditional Branching

```
                 ┌── If A → Agent B
Agent A diagnosis┤
                 └── If A' → Agent C
```

**Use when**: Next step depends on first agent's output.

**Example: Anomaly response**
```
Insights Agent → diagnose anomaly
   ↓
Branch on root cause:

  IF "site down" → Deliver Agent → check Vercel, rollback if needed
  IF "ads paused" → Ads Agent → review + resume
  IF "pixel broken" → Tracking Agent → verify + fix
  IF "payment issue" → Deliver Agent → test SePay
  IF "ambiguous" → Telegram user with diagnosis
```

### Pattern 4: Pre-flight + Execute

```
Pre-flight Agent → If pass → Execute Agent
                 → If fail → Stop + report
```

**Use when**: Need to verify state before main action.

**Example: Optimize FB Ads**
```
Step 1: Pre-flight = Ads Agent /agent-integration check
   - Tracking installed?
   - API tokens valid?
   - Data flowing?

Step 2:
  IF pass → Ads Agent /agent-fb-ads optimize
  IF fail → Block + route to setup
```

### Pattern 5: Synthesis Hub

```
Agent A ─┐
Agent B ─┼── Insights Agent (synthesize) → Recommendation
Agent C ─┘
```

**Use when**: Multiple data sources need combined analysis.

**Example: Weekly optimization review**
```
Parallel pull:
- Ads Agent: FB performance
- Ads Agent: TikTok performance
- Ads Agent: Clarity insights
- Insights Agent: revenue + funnel
   ↓
Insights Agent: synthesize all data
   ↓
Cross-reference issues (e.g., low CR = ad issue or page issue?)
   ↓
Final recommendation with reasoning
```

## Context Passing Between Agents

### Standard context object

When chaining agents, pass relevant context to avoid redundant work:

```yaml
context:
  user_request: "Original user message"

  # From Brand Agent
  brand:
    archetype: "Sage"
    voice_position: { formal: 5, serious: 6, expert: 4, bold: 7 }
    colors_primary: ["#2563EB", "#1E40AF", "#60A5FA"]
    typography_heading: "Inter"

  # From Offer Agent
  offer:
    product: "AI Agent Kit Pro"
    price: 699000
    target_persona: "VN solopreneur 25-40, marketing-stuck"
    value_stack: [...]

  # From Tracking Agent
  events_tracking: ["view_item", "begin_checkout", "purchase", ...]

  # From Insights Agent
  current_kpis:
    daily_visitors: 47
    cvr: 0.8%
    cpa: 240k
    roas: 2.4x

  # Constraints
  constraints:
    budget_cap: 10000000
    deadline: "2026-06-01"
    decisions_needed: ["pricing", "channels"]
```

Pass this object to each subsequent agent.

### Context update protocol

When Agent A finishes, update context:
```
context.brand_voice = output_from_brand_agent
context.offer_package = output_from_offer_agent
```

Then pass updated context to Agent B.

## Execution Modes

### Mode 1: Strict (each step requires approval)

```
Agent A → output → user approves → Agent B → output → user approves → ...
```

**Use when**: High-stakes actions (deploys, ad changes, money).

### Mode 2: Batch (run all, approve at end)

```
Agent A → Agent B → Agent C → final output → user reviews all
```

**Use when**: Read-only / report generation.

### Mode 3: Pre-approved (auto-execute defined rules)

```
Agent A → Agent B (if rule matches) → Agent C
```

**Use when**: Routine monitoring with explicit rules ("auto-pause if CPA > 1M").

## Time Estimates

For planning:

| Workflow | Estimated time |
|----------|----------------|
| Daily report | 5 min |
| Weekly optimization | 30-60 min |
| Anomaly investigation | 15-30 min |
| New product launch | 1-2 weeks |
| Single sales page | 30-60 min |
| Brand build | 60-90 min |
| Ad creative batch (5 variations) | 30 min |
| Full integration setup | 2-5 days |

## Error Handling

### When agent fails mid-workflow

1. **Stop subsequent agents** (don't cascade failure)
2. **Report failure clearly** to user
3. **Suggest alternative** (rerun, manual step, different agent)
4. **Preserve completed work** (don't lose Agent A's output)

### Example error handling
```
Workflow: Launch new product
   ↓
Agent A: ✅ Offer research complete
Agent B: ✅ Brand check complete
Agent C: ✅ Sales page draft complete
Agent D: ❌ Failed (Deliver Agent — Vercel error)
Agent E: ⏸️ Skipped (depends on D)

Report:
"Workflow paused at step 4 (Deliver).
Error: Vercel deploy failed (auth issue).
Completed work saved:
- Offer research → plans/reports/agent-offer-...
- Sales page draft → plans/reports/agent-sales-page-...

Resume options:
1. Fix Vercel auth, retry step 4
2. Deploy manually, skip Deliver Agent
3. Pause workflow, address later"
```

## Reference Files

- `references/workflow-templates.md` — Common workflow blueprints
- `references/context-passing-guide.md` — Detailed context schema
- `references/error-handling-patterns.md` — Failure recovery patterns

## Best Practices

1. **Show workflow plan first** — user approves sequence before execution
2. **Update context after each agent** — don't lose info
3. **Set checkpoints** — approval points for high-stakes actions
4. **Preserve outputs** — save intermediate results to plans/reports/
5. **Handle failures gracefully** — pause + resume, not crash
6. **Synthesize at end** — don't dump raw outputs, interpret

## Output Format

```markdown
## Workflow Execution: [Name]

### Plan
1. [Agent A]: [task] — [time]
2. [Agent B]: [task] — [time]
3. [Agent C]: [task] — [time]

### Execution
✅ Step 1: [Agent A] complete (output: [link])
✅ Step 2: [Agent B] complete (output: [link])
⏳ Step 3: [Agent C] in progress
⏸️ Step 4-5: Awaiting Step 3

### Approval Needed
At Step 3: [why approval needed]

### Synthesis (after all steps)
[Combined output, interpreted]

### Recommendation
[Single clear next action]
```
