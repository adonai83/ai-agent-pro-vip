# Conflict Resolution — When Agents Disagree

How to handle when specialist agents give contradictory recommendations.

## Common Conflicts

### Conflict 1: Ads Agent vs Insights Agent on ROAS

**Scenario**:
- Ads Agent says: "Scale FB Ads — ROAS 4.2x"
- Insights Agent says: "FB Ads ROAS only 2.5x — don't scale"

**Why conflict**: Different attribution.
- Ads Agent uses FB-reported ROAS (inflated by view-through)
- Insights Agent uses SePay actual revenue / FB spend (real ROAS)

**Resolution**:
- **Trust Insights Agent** (uses SePay = truth)
- Adjust Ads Agent recommendations by reported-vs-real ROAS ratio
- Document discrepancy for future calibration

### Conflict 2: Conversion Agent vs Brand Agent on Copy

**Scenario**:
- Conversion Agent: "Use urgency: 'BUY NOW! LAST 24 HOURS!'"
- Brand Agent: "Off-brand — brand voice is calm + sophisticated"

**Why conflict**: Optimization vs Brand consistency.

**Resolution**:
- **Trust Brand Agent** if brand exists
- Find sophisticated urgency: "Founder bonus ends Friday — limited spots remaining"
- Test which performs better (compromise both perspectives)

### Conflict 3: Attraction Agent vs Ads Agent on Channel

**Scenario**:
- Attraction Agent: "Focus on TikTok organic — best for your audience"
- Ads Agent: "TikTok Ads ROAS lower than FB — pause TikTok paid"

**Why conflict**: Different metrics (organic reach vs paid efficiency).

**Resolution**:
- Both can be right
- TikTok organic for awareness, FB for conversion
- Use both: TikTok organic content + FB paid retargeting

### Conflict 4: Tracking Agent vs Deliver Agent on Deploy

**Scenario**:
- Tracking Agent: "Need to add 5 new events to site"
- Deliver Agent: "Site under maintenance — no deploys this week"

**Why conflict**: Timing.

**Resolution**:
- **Trust Deliver Agent** on timing
- Queue tracking changes for next deploy window
- Document urgency level

### Conflict 5: Offer Agent vs Insights Agent on Pricing

**Scenario**:
- Offer Agent: "Price at 990k — premium positioning"
- Insights Agent: "Data shows price elasticity — 699k generates 3x revenue"

**Why conflict**: Strategic vs Empirical.

**Resolution**:
- **Trust Insights Agent** if data is recent + relevant
- **Trust Offer Agent** if launching premium tier (strategic)
- Test: A/B with both prices, let data decide

---

## Resolution Protocol

### Step 1: Identify the conflict
```
Agent A says: [recommendation]
Agent B says: [opposite recommendation]
Both can't be right because: [reason]
```

### Step 2: Identify root cause
- Different data sources?
- Different attribution methodology?
- Different time horizons?
- Different success metrics?
- Different priorities (revenue vs brand)?

### Step 3: Apply trust hierarchy

**For data conflicts**:
1. SePay revenue (truth for money)
2. GA4 events (truth for tracked behavior)
3. Clarity insights (truth for real user behavior)
4. Platform-reported metrics (inflated, treat with skepticism)

**For strategy conflicts**:
1. User's stated priority (their goal trumps)
2. Brand consistency (long-term value)
3. Data-driven (if data sufficient volume)
4. Best practice (default)

### Step 4: Synthesize

Don't just pick one. Often best answer combines both:

**Example**:
- Conversion wants urgency, Brand says sophisticated
- Synthesis: Sophisticated urgency with specific scarcity ("First 100 customers — currently 67/100")

### Step 5: Document decision

```markdown
## Conflict Resolution Log: YYYY-MM-DD

**Conflict**: [description]
**Agents involved**: [A] vs [B]
**Root cause**: [why they disagree]
**Resolution**: [what we did]
**Reasoning**: [why this resolution]
**Outcome**: [if known yet, or "monitor"]
```

This builds institutional knowledge.

---

## Decision Framework: When in Doubt

### Default trust order

When unsure which agent to trust:

| Domain | Default Trust |
|--------|---------------|
| Money/agent-revenue | Insights Agent (uses SePay) |
| User behavior | Ads Agent (uses Clarity) |
| Funnel data | Insights Agent (uses GA4) |
| Ad performance | Ads Agent (operational expertise) |
| Brand consistency | Brand Agent (single source of truth) |
| Tracking integrity | Tracking Agent (data quality) |
| Site uptime | Deliver Agent (infrastructure) |
| Customer voice | Conversion Agent (deep audience understanding) |

### Tiebreaker rules

If still uncertain after trust order:

1. **Recent data trumps old**: Decision data > 30 days old is suspect
2. **Specific trumps general**: Specific to anh's business > industry benchmark
3. **Quantitative trumps qualitative**: When both available, prefer data
4. **Multiple sources confirm trumps single source**: If 3 agents agree, weigh accordingly
5. **Strategic priority trumps tactical optimization**: Long-term brand > short-term conversion

### Escalation to user

When agents conflict on STRATEGIC decision, escalate:

```
Em phát hiện conflict:
- Ads Agent đề xuất: [X] (lý do: [reason A])
- Conversion Agent đề xuất: [Y] (lý do: [reason B])

Em không decide unilateral vì:
- Cả 2 cách đều có merit
- Quyết định cuối phụ thuộc anh prioritize gì:
  - Option X: [pros/cons]
  - Option Y: [pros/cons]

Anh decide:
- Option X (ngắn hạn ưu tiên)
- Option Y (dài hạn ưu tiên)
- Compromise (em propose middle ground)
```

---

## Preventing Conflicts

### Through architecture

1. **Single source of truth** for shared data:
   - Revenue: SePay
   - Brand: Brand Agent output
   - Tracking events: canonical taxonomy

2. **Context passing** (multi-agent-workflow skill):
   - Agent A passes context to Agent B
   - Agent B uses same baseline data
   - Less room for divergence

3. **Pre-flight checks** (gate protocols):
   - Tracking validated before Ads analysis
   - Brand defined before content
   - Reduces "wrong assumption" conflicts

### Through process

1. **Document decision criteria upfront**:
   - "Optimize for X" stated explicitly
   - Conflicts auto-resolve based on criteria

2. **Quarterly alignment reviews**:
   - All agents review same data
   - Calibrate recommendations
   - Update playbooks

3. **A/B testing for genuine uncertainty**:
   - When agents disagree on equal merits
   - Test both, let data decide
   - Update playbook with findings

---

## Conflicts Are Healthy

**Don't suppress disagreement.** Different agents = different perspectives = better decisions.

The goal isn't "all agents agree always". The goal is:
1. Surface conflicts clearly
2. Resolve based on principles
3. Document outcomes
4. Improve frameworks over time

---

## Anti-Pattern: Agent Avoidance

❌ User notices conflict, switches between agents asking same question hoping for different answer
❌ Agent A "wins" because user asked Agent A first
❌ Ignoring agents that disagree with desired outcome

**Better**:
- Surface conflicts to user
- Explain root cause
- Recommend resolution with reasoning
- Let user decide if strategic

---

## Conflict Tracking Template

Save common conflicts + resolutions:

```markdown
# Common Conflicts — Resolution Playbook

## Conflict: Ads-reported ROAS vs Real ROAS
**Frequency**: Weekly
**Default resolution**: Use SePay-based real ROAS
**Adjustment**: FB ROAS × 0.75 to estimate real

## Conflict: Brand consistency vs Conversion urgency
**Frequency**: Monthly (new copy)
**Default resolution**: Brand-consistent urgency
**Pattern**: "[Brand-aligned scarcity]" + "[specific number]"

## [Add as conflicts arise]
```

Keep updated. Becomes faster resolution over time.
