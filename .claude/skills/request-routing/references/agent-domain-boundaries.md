# Agent Domain Boundaries — Detailed Map

Detailed mapping of which agent owns what, including edge cases.

## Primary Domain Ownership (Clear)

### Offer Agent
**Owns**: Market research, competitor analysis, offer packaging, pricing strategy
**Triggers**: "research [niche]", "analyze [competitor]", "package my offer", "what should I price at"

### Attraction Agent
**Owns**: Funnel architecture, content creation, lead magnets, organic growth
**Triggers**: "build funnel", "create content for FB/IG/TikTok", "make lead magnet", "content calendar"

### Conversion Agent
**Owns**: Sales pages, copywriting, objection handling, conversion optimization
**Triggers**: "build sales page", "write copy for [framework]", "handle [objection]", "improve conversion"

### Deliver Agent
**Owns**: Payment setup, notifications, delivery automation, landing pages, deployment
**Triggers**: "setup payment", "deploy site", "build landing page", "configure SePay/Telegram"

### Insights Agent
**Owns**: Analytics interpretation, revenue reports, optimization advice
**Triggers**: "show me data", "revenue report", "what to optimize", "performance analysis"

### Brand Agent
**Owns**: Brand discovery, visual identity, brand voice, consistency QA
**Triggers**: "build brand", "define voice", "design colors", "check brand consistency"

### Ads Agent
**Owns**: FB Ads, TikTok Ads, GA4, Clarity, ad creative briefs, integration setup
**Triggers**: "optimize ads", "FB/TikTok performance", "ad creative", "integration setup"

### Tracking Agent
**Owns**: HTML event injection, pixel events, Clarity tags, event taxonomy
**Triggers**: "add tracking event", "audit tracking", "pixel issues", "Custom Conversions"

### Orchestrator Agent
**Owns**: Multi-agent routing, complex workflows, daily/weekly/anomaly automation
**Triggers**: "help me launch X", "daily report", "weekly review", "something broken"

---

## Edge Cases (Multiple Agents Could Claim)

### "Add tracking pixel"
- **Could be**: Ads Agent (ads-integration skill) OR Tracking Agent
- **Decision**: 
  - First-time install → **Ads Agent** (`/agent-integration setup`)
  - Add new event to existing setup → **Tracking Agent** (`/agent-tracking-event add`)
  - Audit current tracking → **Tracking Agent** (`/agent-tracking-audit`)

### "Build landing page with tracking"
- **Could be**: Deliver Agent OR Tracking Agent
- **Decision**:
  - **Deliver Agent** builds page (HTML/CSS)
  - **Tracking Agent** adds events to that page
  - Use **Orchestrator** to chain both

### "Why is conversion low?"
- **Could be**: Insights Agent (analyze) OR Conversion Agent (page issue) OR Ads Agent (traffic quality)
- **Decision**:
  - **Insights Agent** first — diagnose what's wrong
  - Based on diagnosis, route to appropriate agent

### "Generate ad creative"
- **Could be**: Ads Agent OR Attraction Agent OR Conversion Agent
- **Decision**:
  - **Ads Agent** owns `ad-creative` skill specifically
  - Pulls brand voice (Brand Agent), proven hooks (Insights Agent), and uses for creative
  - When unsure → **Ads Agent**

### "Analyze customer behavior"
- **Could be**: Insights Agent OR Ads Agent (Clarity skill)
- **Decision**:
  - **Ads Agent** if specifically about ad/agent-funnel behavior
  - **Insights Agent** for broader analysis
  - Often overlaps — use Orchestrator for cross-source

### "Improve sales page"
- **Could be**: Conversion Agent OR Insights Agent OR Tracking Agent
- **Decision**:
  - **Insights Agent** diagnose (what's broken from data)
  - **Conversion Agent** rewrite (copy/structure)
  - **Tracking Agent** if missing event tracking on page

### "Setup tracking for new product"
- **Could be**: Tracking Agent OR Ads Agent
- **Decision**:
  - **Ads Agent** if it's installing platforms first time (gate setup)
  - **Tracking Agent** if adding events to existing setup

### "Build email sequence"
- **Could be**: Conversion Agent (copy) OR Deliver Agent (automation)
- **Decision**:
  - **Conversion Agent** writes the copy
  - **Deliver Agent** configures Apps Script / Mailchimp automation

### "Optimize for mobile"
- **Could be**: Many agents
- **Decision**:
  - **Insights Agent** to identify the issue
  - **Conversion Agent** if copy issue
  - **Deliver Agent** if layout issue
  - **Tracking Agent** if mobile tracking issue

---

## Decision Heuristics

### Heuristic 1: "What's the OUTPUT?"

| Output | Agent |
|--------|-------|
| Market data | Offer |
| Funnel diagram | Attraction |
| Content piece | Attraction |
| Sales page | Conversion |
| Email/agent-copy | Conversion |
| Landing page (HTML) | Deliver |
| Deploy URL | Deliver |
| Performance report | Insights |
| Brand guideline | Brand |
| Ad campaign action | Ads |
| Tracking code | Tracking |
| Multi-agent plan | Orchestrator |

### Heuristic 2: "What's the SOURCE OF EXPERTISE?"

- Strategic (what to do): Offer / Insights
- Creative (how to communicate): Attraction / Conversion / Brand
- Technical (how to build): Deliver / Tracking
- Operational (run + optimize): Ads / Insights
- Coordination (across all): Orchestrator

### Heuristic 3: "Is it CONTENT or CONFIGURATION?"

- Content (words, design, value props) → Brand / Attraction / Conversion / Ads creative
- Configuration (tokens, deploys, events) → Tracking / Deliver / Ads integration

---

## Multi-Agent Sequences (Common)

### "Launch new product"
1. Offer Agent — research + offer
2. Brand Agent — voice check
3. Attraction Agent — funnel + content
4. Conversion Agent — sales page
5. Deliver Agent — landing page + deploy
6. Tracking Agent — events
7. Ads Agent — campaigns

→ Use **Orchestrator** to chain these.

### "Diagnose conversion drop"
1. Insights Agent — confirm + identify scope
2. Tracking Agent — verify events firing
3. Conversion Agent — review page
4. Ads Agent — check traffic quality

→ Use **Orchestrator** Anomaly Response workflow.

### "Improve ad performance"
1. Ads Agent — analyze current state
2. Brand Agent — voice for new creative
3. Conversion Agent — landing page if friction
4. Tracking Agent — verify tracking complete

→ Single agent for simple, **Orchestrator** for complex.

---

## When to Skip Orchestrator

Orchestrator overhead not needed if:
- Single specialist clearly owns it
- Simple, well-defined task
- No cross-domain dependencies
- User explicitly invokes specialist command

Examples:
- `/agent-sales-page` → direct to Conversion Agent
- `/agent-fb-ads optimize` → direct to Ads Agent
- `/agent-brand-check [content]` → direct to Brand Agent

Use Orchestrator when:
- User intent unclear
- Multi-domain task
- Need coordination
- Routine workflows (daily/weekly)
