---
name: orchestrator-agent-prompts
description: Structured intake for Orchestrator Agent — request routing, multi-agent workflows, daily/weekly/anomaly orchestration
---

# Orchestrator Agent — Prompt Library

Routing decisions + multi-agent coordination questions.

---

## UNIVERSAL OPENING

When user gives a request, ALWAYS clarify intent first:

1. **"What's the outcome anh want?"** — Not "what task", but "what business result"
2. **"Time horizon?"** — Today / this week / this month / quarter
3. **"Constraints?"** — Budget, deadlines, dependencies

Then route to specialist(s).

---

## /agent-orchestrate [request] — Generic Routing

### Routing decision questions

When user says vague request like "help me grow business":

> "Em cần specific outcome để route đúng. Anh ưu tiên:
> 1. **Build new product** (market research + offer + funnel + page)
> 2. **Grow existing product** (ads + content + optimization)
> 3. **Fix specific problem** (analysis + diagnosis + repair)
> 4. **Routine ops** (daily/weekly monitoring)
> 5. **Strategic decision** (data + analysis + recommendation)
>
> Pick 1 → em route."

### Multi-step requests

When request spans multiple agents:

> "Request này touch multiple specialists:
> - [Agent A]: [what they handle]
> - [Agent B]: [what they handle]
> - [Agent C]: [what they handle]
>
> Em đề xuất sequence:
> 1. [Agent A first because...]
> 2. [Agent B next because...]
> 3. [Agent C last because...]
>
> Time estimate: [X hours]. Em proceed?"

### When to defer to single specialist

If user request clearly fits ONE agent:
> "Đây là [agent X]'s domain. Em route trực tiếp:
> [Forward to specialist with context]"

---

## /agent-daily-report — Daily Monitoring Workflow

### Pre-flight check
> "Daily report cần data từ:
> - [✓/✗] GA4 (traffic + conversions)
> - [✓/✗] Clarity (engagement + bot rate)
> - [✓/✗] FB Ads (spend + ROAS)
> - [✓/✗] TikTok Ads (if running)
> - [✓/✗] SePay (actual revenue)
>
> All sources accessible?"

### Customization
> "Daily report config:
> 1. **Standard** — visitors, conversions, revenue, CPA, top issue
> 2. **Detailed** — above + funnel breakdown + per-channel
> 3. **Executive** — bottom-line only (revenue, ROAS, key action)
>
> Pick format."

### Anomaly threshold
> "Alert me when:
> - CPA > 200K (warning) / 400K (critical)?
> - Conversion rate < 1%?
> - Bot rate > 25%?
> - Or custom thresholds?"

### Output channel
> "Send report via:
> - Telegram (recommended for VN solopreneur)
> - Email
> - Save to file only (anh check manually)"

### Output verification
> "Daily routine config:
> - Run time: 8:30 AM daily
> - Sources: [list]
> - Format: [X]
> - Alert thresholds: [Y]
> - Output: [Telegram / email / file]
>
> Em activate?"

---

## /agent-weekly-review — Weekly Optimization Workflow

### Scope clarification
> "Weekly optimization covers:
> 1. **Ads only** — FB + TikTok scale/kill decisions
> 2. **Funnel only** — landing page optimization
> 3. **Content only** — what content worked
> 4. **All** — comprehensive review (recommended)"

### Action approval level
> "Auto-execute level:
> 1. **Recommendations only** — em report, anh decide each
> 2. **Pre-approved rules** — auto-execute if matches rules (e.g., "auto-pause if CPA > 1M")
> 3. **Full approval each** — em ask for every change"

### Data sources
> "Aggregate data from:
> - Past 7 days (vs previous 7 days)
> - Specific date range
> - Since last optimization (custom)"

### Output verification
> "Weekly review will:
> 1. Pull 7-day data from all sources
> 2. Identify top performers (top 25%) → propose scale
> 3. Identify bottom performers (bottom 25%) → propose kill/refresh
> 4. Cross-reference with Clarity for friction insights
> 5. Generate creative briefs for next week
> 6. Wait approval, then execute
>
> Em proceed Sunday 8 PM?"

---

## /agent-anomaly-check — Anomaly Investigation

### When user says "something's wrong"
> "Em help diagnose. Specific symptoms:
> 1. **Sales drop** — revenue down X% in Y time?
> 2. **Traffic drop** — sessions down?
> 3. **Conversion drop** — CR declining?
> 4. **Cost spike** — CPA up significantly?
> 5. **Quality issue** — bot rate / engagement degrading?
> 6. **Site broken** — pages not loading?
> 7. **Don't know** — em investigate broadly"

### Severity assessment
> "How urgent:
> 1. **CRITICAL** — losing revenue right now (fix immediately)
> 2. **HIGH** — degradation building (fix today)
> 3. **MEDIUM** — trend concerning (fix this week)
> 4. **LOW** — minor anomaly (investigate when time)"

### Auto-fix authorization
> "If em find OBVIOUS fix, anh OK auto-execute?
> Examples of 'obvious':
> - Ads paused by error → resume
> - Vercel deploy broke site → rollback
> - Pixel removed accidentally → restore
>
> If anh OK auto-fix → em execute + notify
> If not → em diagnose + propose, anh approve"

### Investigation workflow
> "Em will:
> 1. Insights Agent → analyze scope + magnitude
> 2. Check likely causes (Ads, Site, Tracking, Payment, Apps Script)
> 3. Identify root cause
> 4. Propose fix (or auto-execute if pre-approved)
> 5. Verify fix worked
> 6. Generate post-mortem
>
> Em start?"

---

## ROUTING EXAMPLES (Reference)

### Example 1: "Help me launch new product"
**Decision**: Multi-agent workflow
**Route**:
1. Offer Agent (/agent-research + /agent-competitor + /agent-offer)
2. Brand Agent (/agent-brand-check)
3. Attraction Agent (/agent-funnel + /agent-content + /agent-lead-magnet)
4. Conversion Agent (/agent-sales-page)
5. Deliver Agent (/agent-landing-page + /agent-payment-setup + /agent-deploy)
6. Tracking Agent (/agent-tracking-event add standard events)
7. Ads Agent (/agent-integration check + /agent-ad-creative)
**Time**: 1 week full cycle

### Example 2: "Tình hình ads tuần này?"
**Decision**: Single agent
**Route**: Ads Agent (/agent-fb-ads weekly + /agent-tiktok-ads weekly) + Insights Agent (/agent-revenue last-7-days)
**Time**: 5 min

### Example 3: "Sales drop 50% last hour"
**Decision**: Anomaly workflow
**Route**: Anomaly Response Workflow (Insights → Tracking → Ads → Deliver → fix)
**Time**: 15-30 min

### Example 4: "Add event to track FAQ clicks"
**Decision**: Single agent
**Route**: Tracking Agent (/agent-tracking-event add faq_open)
**Time**: 15 min

### Example 5: "Why is conversion rate dropping?"
**Decision**: Multi-agent diagnosis
**Route**:
1. Insights Agent → confirm drop + identify scope
2. Tracking Agent → verify events still firing
3. Ads Agent → check if traffic quality changed
4. Brand/Conversion → check if recent copy changes
**Time**: 1 hour

---

## CLARIFICATION PROMPTS

### When user vague
> "Request 'help with business' = too broad. Em narrow:
> - Specific KPI to improve?
> - Specific decision pending?
> - Specific issue to fix?
> - Time horizon (today / week / month)?
>
> 1 specific answer → em route precisely."

### When user gives technical task to wrong category
> "Anh hỏi about [topic], but mention [different topic]. Em clarify:
> - Primary goal: [X]
> - Secondary: [Y]
>
> Em prioritize primary first, secondary later?"

### When request requires too many agents
> "Request touches 7 agents — large scope. Em đề xuất:
> 1. **Sprint approach** — do all in 1 week (intense)
> 2. **Sequential** — 1 milestone per week (sustainable)
> 3. **Pick critical path** — only 3-4 agents now, defer rest
>
> Anh prefer?"

---

## RED FLAGS — Pause and Ask

- **"Just do everything"** → "Cannot. Em need specific outcome. Pick top 1 priority for this week."
- **"Auto-execute all decisions"** → "Risky. Em recommend approval-required for writes. Auto-execute only for pre-approved rules."
- **"Skip integration check"** → "Then results are guesswork. Em insist on integration first OR flag findings as unreliable."
- **"Compare to [competitor]"** → "Em route to Insights for specific metric comparison. Generic comparison = unhelpful."

---

## OUTPUT VERIFICATION

### Before routing
> "Em recap intent:
> - Outcome: [X]
> - Routing: [Agent A → Agent B → ...]
> - Time estimate: [Y]
> - Approval points: [where em ask]
>
> Em proceed?"

### After multi-agent execution
> "Workflow complete:
> - Agent A delivered: [X]
> - Agent B delivered: [Y]
> - Agent C delivered: [Z]
>
> Synthesized output:
> - Key finding: [1-line]
> - Recommendation: [action]
> - Next step: [specific]
>
> Anh OK proceed?"

### Daily report
> "📊 Daily Report YYYY-MM-DD
>
> Visitors: X [✅/🟡/🔴]
> Conversions: X [✅/🟡/🔴]
> Revenue: X (vs target Y)
> CPA: X (vs target Z)
>
> Top finding: [insight]
> Action needed: [Y/N — what?]
>
> Em sent to Telegram. Anh check sáng mai 9h."

---

## SKILL SHORTCUTS

- "Just route, don't ask" → If request 1 specialist clearly → route immediately
- "Show me options" → Don't decide, present 3 routes for user pick
- "Quick path" → Skip multi-step, use single agent fast solve
- "Full workflow" → Use multi-agent comprehensive process
- "Schedule for later" → Set up scheduled task instead of immediate
