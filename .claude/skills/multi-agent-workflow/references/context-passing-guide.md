# Context Passing Guide

How to pass state between agents in multi-step workflows.

## Why Context Passing Matters

Without it: Each agent asks user same questions repeatedly.
With it: Agent A's output becomes Agent B's input automatically.

User experience: smooth multi-agent flow vs interrogation.

## Standard Context Object

```yaml
context:
  # === USER REQUEST ===
  user_request:
    original: "User's original message"
    intent: "Help me launch new product"
    priority: "high"
    deadline: "2026-06-01"

  # === BRAND CONTEXT (from Brand Agent) ===
  brand:
    archetype:
      primary: "Sage"
      secondary: "Hero" (optional)
    essence: "AI Agent that thinks for itself"
    target_persona:
      description: "VN solopreneur, 25-40, marketing-stuck"
      pain_points: [...]
      dream_outcome: "..."
    voice_position:
      formal_casual: 7  # 1-10
      serious_playful: 6
      expert_friendly: 4
      reserved_bold: 7
    voice_summary: "Casual but expert"
    colors:
      primary: ["#2563EB", "#1E40AF", "#60A5FA"]
      secondary: [...]
    typography:
      heading: "Inter Bold"
      body: "Open Sans"
    vocabulary:
      do: [...]
      dont: [...]

  # === OFFER CONTEXT (from Offer Agent) ===
  offer:
    product_name: "AI Agent Kit Pro"
    price:
      launch: 699000
      regular: 1490000
      currency: "VND"
    target_persona: "[link to brand.target_persona]"
    value_stack:
      core: { name: "...", value: 11730000 }
      bonuses: [...]
      total_value: 17190000
    differentiators: [...]
    guarantee:
      duration_days: 14
      terms: "No questions asked"

  # === FUNNEL CONTEXT (from Attraction Agent) ===
  funnel:
    type: "Ad → Landing → Sales → Checkout"
    traffic_sources: ["FB Ads", "TikTok Ads"]
    stages:
      - landing: "/lp"
      - sales: "/sales"
      - checkout: "/checkout"
      - thank_you: "/thank-you"
    conversion_targets:
      lp_to_sales: 0.5
      sales_to_checkout: 0.05
      checkout_to_purchase: 0.7
      overall: 0.015

  # === TRACKING CONTEXT (from Tracking Agent) ===
  tracking:
    pixels_installed:
      ga4: { id: "G-XXX", installed: true, validated: true }
      clarity: { id: "abc", installed: true, validated: true }
      meta: { id: "12345", installed: true, validated: true }
      tiktok: { id: "CXX", installed: true, validated: true }
    events_tracked:
      - "page_view"
      - "view_item"
      - "begin_checkout"
      - "purchase"
      - "engaged_session"
    custom_conversions:
      - "CNT_EngagedSession"
      - "CNT_PricingViewer"

  # === KPI CONTEXT (from Insights Agent) ===
  current_kpis:
    daily_visitors: 47
    cvr: 0.008
    cpa: 240000
    roas_blended: 2.4
    last_updated: "2026-05-18 09:00"

  # === ADS CONTEXT (from Ads Agent) ===
  ads:
    fb:
      account_id: "act_1802531600707961"
      active_campaigns: 2
      daily_budget_total: 440000
      avg_roas_7d: 2.5
    tiktok:
      advertiser_id: "..."
      active_campaigns: 1
      daily_budget: 200000
      avg_roas_7d: 3.0
    integration_status: "ready"  # gate passed

  # === DELIVER CONTEXT ===
  deploy:
    domain: "aiagentkit.vn"
    vercel_project_id: "prj_XYZ"
    last_deploy: "2026-05-15 14:30"
    apps_script:
      script_id: "..."
      deployment_id: "..."

  # === CONSTRAINTS ===
  constraints:
    budget_cap_monthly: 50000000
    deadline: "2026-06-01"
    no_action_areas: ["paid social during Tet"]
    decisions_pending: ["new product launch"]

  # === EXECUTION STATE ===
  state:
    workflow_id: "launch-product-001"
    current_phase: 3
    completed_steps:
      - { step: 1, agent: "Brand", output_path: "plans/reports/agent-brand-260518.md" }
      - { step: 2, agent: "Offer", output_path: "plans/reports/agent-offer-260518.md" }
    pending_steps: [...]
    blockers: []
```

## Context Update Protocol

### When Agent A finishes

Agent A returns output AND updates context:

```javascript
// Pseudo-code
const agentAOutput = await runAgent('Brand Agent', task);

// Update context
context.brand = {
  archetype: agentAOutput.archetype,
  essence: agentAOutput.essence,
  voice_position: agentAOutput.voice_position,
  // ... etc
};

context.state.completed_steps.push({
  step: 1,
  agent: 'Brand',
  output_path: agentAOutput.file_path,
  timestamp: Date.now()
});
```

### Passing to Agent B

```javascript
const agentBInput = {
  task: 'Build sales page',
  context: context  // Now has brand info Agent B can use
};

const agentBOutput = await runAgent('Conversion Agent', agentBInput);
```

Agent B reads `context.brand.voice_position` and uses for sales copy.

## Context Schema by Agent

### Brand Agent
**Reads**: `offer.target_persona` (if exists), `user_request`
**Writes**: `brand.*`

### Offer Agent
**Reads**: `brand.target_persona` (if brand done first)
**Writes**: `offer.*`

### Attraction Agent
**Reads**: `brand.voice_position`, `offer.target_persona`, `offer.price`
**Writes**: `funnel.*`

### Conversion Agent
**Reads**: `brand.voice_position`, `brand.vocabulary`, `offer.*`, `funnel.*`
**Writes**: Page output (file path), nothing to context directly

### Deliver Agent
**Reads**: `brand.colors`, `brand.typography`, page output paths
**Writes**: `deploy.*`, `tracking.pixels_installed`

### Tracking Agent
**Reads**: page output paths, `funnel.stages`
**Writes**: `tracking.events_tracked`, `tracking.custom_conversions`

### Insights Agent
**Reads**: `tracking.*`, `funnel.*`, `current_kpis`
**Writes**: `current_kpis`, analysis output paths

### Ads Agent
**Reads**: `brand.*`, `funnel.*`, `tracking.*`, `current_kpis`
**Writes**: `ads.*`, creative briefs

### Orchestrator
**Reads**: Everything
**Writes**: `state.*`, coordinates everything

## Persistence

### Within session (memory)
Pass context object between agent calls in same conversation.

### Across sessions (file)
Save to: `plans/context/current.yaml` (or `.json`)

```bash
# Save context
cat > ~/.cnt/data/current-context.yaml << EOF
${CONTEXT_YAML}
EOF

# Load context (next session)
context=$(cat ~/.cnt/data/current-context.yaml)
```

### In Apps Script
Use `PropertiesService` or Sheets to persist:

```javascript
function saveContext(context) {
  PropertiesService.getDocumentProperties()
    .setProperty('current_context', JSON.stringify(context));
}

function loadContext() {
  const saved = PropertiesService.getDocumentProperties()
    .getProperty('current_context');
  return saved ? JSON.parse(saved) : {};
}
```

## Avoiding Context Bloat

Context can grow large over time. Strategies:

### Strategy 1: Time-bound retention
- Keep last 30 days of `current_kpis`
- Archive older to history

### Strategy 2: Reference-only
Instead of inlining big content, link:
```yaml
brand:
  guideline_file: "plans/reports/agent-brand-260518.md"  # link
  # Not: full content inline (10KB)
```

### Strategy 3: Lazy loading
Pass minimum context to each agent. Agent loads more from files only if needed.

## Context Validation

Before passing to Agent B, validate Agent A's output is in context:

```python
def validate_context_for_agent(agent_name, context):
    required = AGENT_REQUIRED_CONTEXT[agent_name]
    missing = []

    for key in required:
        if not get_nested(context, key):
            missing.append(key)

    if missing:
        raise ContextMissingError(
            f"{agent_name} requires: {missing}"
        )
```

Example mapping:
```python
AGENT_REQUIRED_CONTEXT = {
    'Conversion Agent': [
        'brand.voice_position',
        'offer.product_name',
        'offer.price.launch'
    ],
    'Ads Agent': [
        'tracking.integration_status'  # Must be 'ready'
    ],
}
```

## Updating Context During Workflow

### Add new info
```yaml
# Agent A discovers new info
context.brand.competitor_analysis = [...]  # ADD
```

### Update existing
```yaml
# After daily monitoring
context.current_kpis.daily_visitors = 55  # UPDATE
context.current_kpis.last_updated = NOW
```

### Mark deprecated
```yaml
# After rebrand
context.brand.archetype.previous = "Sage"  # KEEP historical
context.brand.archetype.primary = "Magician"  # NEW
```

## Real Example: New Product Launch

```yaml
# Initial context
context:
  user_request:
    original: "Help me launch AI Agent Kit Pro"
    intent: "new_product_launch"

  # ↓ Step 1: Brand Agent
  brand:  # NEW
    archetype: { primary: "Sage" }
    voice_position: { formal_casual: 7, ... }
    colors: ["#2563EB", ...]

  # ↓ Step 2: Offer Agent
  offer:  # NEW
    product_name: "AI Agent Kit Pro"
    price: { launch: 699000, regular: 1490000 }
    value_stack: { total_value: 17190000 }

  # ↓ Step 3: Attraction Agent (uses brand.voice + offer.price)
  funnel:  # NEW
    type: "Ad → LP → Sales → Checkout"
    target_cvr: 0.015

  # ↓ Step 4: Conversion Agent (uses brand.voice + offer.* + funnel.*)
  # Updates context.state.completed_steps:
  state:
    completed_steps:
      - { step: 4, output: "sales-page-draft.md" }

  # ↓ Step 5: Tracking Agent (uses funnel.stages)
  tracking:  # NEW
    events_tracked: ["page_view", "view_item", "purchase", ...]

  # ↓ Step 6: Deliver Agent (uses everything)
  deploy:  # NEW
    domain: "aiagentkit.vn"
    last_deploy: NOW

  # ↓ Step 7: Ads Agent (uses brand + tracking + funnel)
  ads:  # NEW
    integration_status: "ready"
    initial_creatives_ready: 9
```

Final context = full product launch state.

## Context Best Practices

1. **Pass minimum required** — don't inflate
2. **Reference files for large content** — link, not inline
3. **Update timestamp on changes** — `last_updated: NOW`
4. **Preserve history when relevant** — archetype evolution
5. **Validate before passing** — catch missing context early
6. **Schema versioning** — if context structure changes, version it
7. **Save to disk frequently** — recovery if session ends

## Anti-Patterns

❌ Passing entire conversation history (too much context)
❌ Not updating context after agent finishes (loss of progress)
❌ Agent reading wrong context key (silent bugs)
❌ Inconsistent schema across agents
❌ Context with PII (compliance risk)
