# Ads Optimization Workflow

Complete workflow for Ads Agent: from tracking installation through daily optimization. Reads GA4 + Clarity + FB Ads + TikTok Ads to optimize systematically.

## Overview
| Field | Value |
|-------|-------|
| Agent | Ads Agent |
| Skills Used | ads-integration, ga4-integration, clarity-heatmap, fb-ads-optimizer, tiktok-ads-optimizer, ads-creative-generator |
| Setup Duration | Phase 0-2: 2-5 days total |
| Ongoing Duration | 15 min/day + 60 min/week + 2h/month |
| Output | Continuous optimization recommendations with measurable ROI improvement |

## ⚠️ CRITICAL: Phase 0-2 Must Complete Before Daily Operations

**Many users skip setup and ask "why is Ads Agent giving generic advice?"**
Answer: Generic advice = no real data access. Generic advice = wasted ad budget.

This workflow has 6 phases. Phases 0-2 are SETUP (one-time, 2-5 days). Phases 3-5 are ONGOING OPERATIONS.

```
Phase 0: Tracking Pre-flight   (1-2 hours active)
   ↓
Phase 1: Integration Setup     (1-2 hours + 5-10 day wait for TikTok)
   ↓
Phase 2: Validation Gate       (30 min)
   ↓
Phase 3: Daily Cycle           (15 min/day, ongoing)
   ↓
Phase 4: Weekly Cycle          (60 min/week, ongoing)
   ↓
Phase 5: Monthly Cycle         (2 hours/month, ongoing)
```

---

## PHASE 0: TRACKING PRE-FLIGHT CHECK

**Skill**: `ads-integration`
**Reference**: `tracking-installation-guide.md`
**Time**: 1-2 hours
**Goal**: Install 4 tracking pixels on user's site

### What's installed

| Platform | Purpose | Cost |
|----------|---------|------|
| Google Analytics 4 (GA4) | Sessions, funnel, attribution | Free |
| Microsoft Clarity | Session recordings, heatmaps | Free |
| Facebook Pixel | FB ad attribution, audience building | Free |
| TikTok Pixel | TikTok ad attribution, retargeting | Free |

### Steps

#### 0.1 GA4 (15 min)
- Create GA4 property at analytics.google.com
- Time zone: Asia/Ho_Chi_Minh
- Currency: VND
- Install tracking code in `<head>` of all pages
- Enable Enhanced Measurement
- Add custom events: view_item, begin_checkout, purchase

#### 0.2 Microsoft Clarity (5 min)
- Create project at clarity.microsoft.com
- Install tracking script in `<head>`
- Configure privacy masking (passwords, payment forms)

#### 0.3 Facebook Pixel (15 min)
- Create Pixel via Business Manager → Events Manager
- Install base code in `<head>`
- Add event tracking: ViewContent, InitiateCheckout, Purchase
- Verify with Meta Pixel Helper extension

#### 0.4 TikTok Pixel (15 min)
- Create Pixel via TikTok Ads Manager → Events → Web Events
- Install base code in `<head>`
- Add event tracking: ViewContent, InitiateCheckout, CompletePayment
- Verify with TikTok Pixel Helper extension

#### 0.5 Cookie Consent (VN Compliance)
- Add cookie consent banner before non-essential trackers
- Required for Decree 13/2023 compliance

### Deliverable
- All 4 pixels installed
- Custom events configured
- Cookie consent in place

### Quality check
- [ ] View page source of homepage → search for each tracker
- [ ] All 4 found? → PASS
- [ ] Any missing? → Install before proceeding

---

## PHASE 1: INTEGRATION SETUP

**Skill**: `ads-integration`
**References**: `api-token-setup-guide.md` + `ga4-via-claude-chrome.md`
**Time**: 1-2 hours active + 5-10 day wait for TikTok approval
**Goal**: Configure tokens / extensions for Ads Agent to READ data

### Architecture

```
Tracking (Layer 1) → DATA flows INTO platforms
       ↓
Integration (Layer 2) → Claude can READ data
       ├── Clarity → API token
       ├── FB Ads → Marketing API token
       ├── TikTok Ads → Marketing API token
       └── GA4 → Claude Chrome extension OR manual CSV
```

### Steps

#### 1.1 Microsoft Clarity API Token (10 min)
- Clarity dashboard → Settings → Data Export
- Generate API key
- Store securely in Apps Script Properties as `CLARITY_API_TOKEN`
- Test: pull live insights via curl

#### 1.2 Facebook Marketing API Token (30 min)
- Create FB App at developers.facebook.com
- Add Marketing API product
- Generate System User token (permanent, recommended)
- Permissions: `ads_read` (minimum)
- Store as `FB_ACCESS_TOKEN` + `FB_AD_ACCOUNT_ID`
- Test: pull campaigns list

#### 1.3 TikTok Marketing API Token (1 hour active + 5-10 day wait)
- Apply for Developer access at ads.tiktok.com/marketing_api
- **Wait 5-10 business days for approval**
- After approval: Create App, get App ID + Secret
- OAuth flow → exchange auth_code for access_token
- Store as `TIKTOK_ACCESS_TOKEN` + `TIKTOK_REFRESH_TOKEN` + `TIKTOK_ADVERTISER_ID`
- Set up auto-refresh script (tokens expire)

#### 1.4 GA4 via Claude Chrome Extension (15 min)
- Verify Claude subscription active (Pro+)
- Install Claude Chrome extension
- Authorize permissions
- Login to GA4 in Chrome (stay logged in)
- Test: ask Claude "What does GA4 Realtime show?"

**Alternative**: Manual CSV export if Chrome extension not available.

### Deliverable
- All tokens configured securely
- Chrome extension installed (or CSV process documented)
- Test pulls successful from each platform

### Configuration storage

Apps Script Properties (recommended):
```
CLARITY_PROJECT_ID = xxxxxxxxxx
CLARITY_API_TOKEN = [token]
FB_ACCESS_TOKEN = [token]
FB_AD_ACCOUNT_ID = act_xxxxxxx
TIKTOK_ACCESS_TOKEN = [token]
TIKTOK_REFRESH_TOKEN = [token]
TIKTOK_ADVERTISER_ID = xxxxxxx
TIKTOK_APP_ID = xxxxxx
TIKTOK_APP_SECRET = [secret]
```

### Quality check
- [ ] Each TEST function returns data (not error)
- [ ] Tokens stored securely (not in code)
- [ ] Token rotation calendar set
- [ ] Chrome extension working for GA4

---

## PHASE 2: VALIDATION GATE

**Skill**: `ads-integration`
**Reference**: `integration-readiness-gate.md`
**Time**: 30 minutes
**Goal**: Verify entire stack works end-to-end BEFORE running real analysis

### The Gate Protocol

```
4-Stage Gate (ALL must pass):

┌──────────────────────────────────────────────┐
│ STAGE 1: TRACKING INSTALLED?                  │
│  ✓ All 4 pixels in <head>?                    │
│  ✓ Events firing on key pages?                │
└──────────────────────────────────────────────┘
┌──────────────────────────────────────────────┐
│ STAGE 2: TRACKING VALIDATED?                  │
│  ✓ E2E test purchase tracked in all 4?       │
│  ✓ Numbers reconcile within tolerance?       │
└──────────────────────────────────────────────┘
┌──────────────────────────────────────────────┐
│ STAGE 3: INTEGRATION CONFIGURED?              │
│  ✓ Tokens in Apps Script Properties?         │
│  ✓ Chrome extension installed for GA4?       │
└──────────────────────────────────────────────┘
┌──────────────────────────────────────────────┐
│ STAGE 4: DATA ACCESS VERIFIED?                │
│  ✓ Can pull data from each platform?         │
│  ✓ Sample data returned successfully?        │
└──────────────────────────────────────────────┘
            ↓
    READY FOR DAILY OPERATIONS ✅
```

### How to run the gate

User runs: `/agent-integration check`

Agent walks through each stage:
1. Asks current status
2. Verifies via tests
3. Identifies gaps
4. Directs to specific guide if any stage fails

### E2E Validation Test

Most critical test — DO NOT SKIP:

1. Open all 4 dashboards in tabs:
   - GA4 Realtime
   - Clarity Live
   - FB Events Manager Test Events
   - TikTok Events Manager Test Events

2. Open your site in incognito

3. Walk through full purchase flow with 10k VND test transaction

4. Verify within 5 minutes all 4 platforms captured the event

5. Check values reconcile (all show 10,000 VND in same currency)

### Conditional pass scenarios

| Scenario | Status | Action |
|----------|--------|--------|
| All 4 pass | ✅ Full ready | Proceed to Phase 3 |
| TikTok pending approval | 🟡 Conditional | Proceed with FB+GA4+Clarity only |
| GA4 via manual CSV | 🟡 Conditional | Proceed, daily cycle takes longer |
| 2+ stages fail | ❌ Blocked | Fix before any analysis |

### Deliverable

Sign-off document:
```markdown
# Integration Readiness — [Date]
Status: ✅ READY

Stage 1: Tracking installed ✅
Stage 2: Tracking validated ✅ (E2E tested with 10k transaction)
Stage 3: Integration configured ✅
Stage 4: Data access verified ✅

Cleared for daily operations.
```

---

## PHASE 3: DAILY CYCLE (Ongoing)

**Time**: 15 minutes per morning
**Frequency**: Every business day
**Prerequisite**: Phases 0-2 complete

### Daily Routine

#### Step 3.1: Confirm gate still passing (1 min)

Quick check: any token expired? Any tracking broken?

```
User: /agent-integration status

Agent: ✅ All systems green
       - Clarity API: working
       - FB API: working
       - TikTok API: working (expires in 60 days)
       - GA4 via Chrome: connected
```

#### Step 3.2: Pull data (5 min)

**Method A (with Chrome ext + API tokens)**:
```
User: /agent-fb-ads optimize
Agent: (auto-pulls yesterday's data from all platforms)
```

**Method B (manual CSV fallback)**:
```
User: /agent-fb-ads optimize
[paste FB CSV]
[paste TikTok CSV]
[paste GA4 CSV]
```

#### Step 3.3: Receive optimization report (3 min reading)

Agent returns:
- Winners (continue/scale)
- Losers (kill/refresh)
- Specific action list with expected impact

#### Step 3.4: Execute actions (5 min)

In respective Ads Manager:
- 🔴 Pause losing ads
- 🟢 Scale winners (+20-30% budget)
- 🟢 Duplicate winners with variations
- 🟡 Refresh fatigued creatives

#### Step 3.5: Document (1 min)

Save daily report to `plans/reports/ads-agent-{YYMMDD}-daily.md`

### Daily Deliverable
- 1 daily optimization report
- Actions executed
- KPIs tracked

---

## PHASE 4: WEEKLY CYCLE (Ongoing)

**Time**: 60 minutes per week (Mondays recommended)
**Goal**: Strategic review + creative pipeline

### Weekly Routine

#### Step 4.1: Aggregate 7-day data (10 min)
Pull weekly data from all 4 platforms.

#### Step 4.2: Strategy review (20 min)
```
User: /agent-fb-ads weekly
User: /agent-tiktok-ads weekly
```

Agent produces:
- WoW performance comparison
- Audience saturation check (frequency > 3 = warning)
- Creative fatigue detection
- Budget reallocation recommendations
- Funnel analysis (GA4 + Clarity insights combined)

#### Step 4.3: Clarity deep-dive (15 min)
```
User: /agent-clarity audit /agent-sales-page
```

Watch 10 session recordings (5 converters + 5 bouncers). Identify friction patterns.

#### Step 4.4: Creative pipeline (15 min)
```
User: /agent-ad-creative facebook 3
User: /agent-ad-creative tiktok 5
```

Generate 8 new ad variations based on this week's winners.

### Weekly Deliverable
- 1 weekly strategy report
- 8 new creative briefs
- 10 session recordings analyzed
- UX improvement list

---

## PHASE 5: MONTHLY CYCLE (Ongoing)

**Time**: 2 hours per month (first Monday recommended)
**Goal**: Attribution analysis + strategic pivots

### Monthly Routine

#### Step 5.1: Full attribution analysis (45 min)
```
User: /agent-ga4 attribution last-30-days
```

Compare attribution models (last-touch vs first-touch vs data-driven). Identify channel value at each funnel stage.

#### Step 5.2: LTV vs CAC analysis (30 min)
```
User: /agent-ga4 cohort
User: /agent-revenue last-30-days
```

- LTV by acquisition channel
- CAC blended + per channel
- LTV:CAC ratio (target 3:1+)
- Payback period analysis

#### Step 5.3: Budget reallocation (30 min)

Shift budget toward highest LTV:CAC channels. Cut spend on saturating audiences. Allocate 10-20% to TEST budget.

#### Step 5.4: Token rotation check (15 min)

Every 90 days:
- Rotate Clarity API token
- Refresh TikTok token (auto-script handles)
- Verify FB System User token still valid
- Update memory file with new rotation dates

### Monthly Deliverable
- 1 monthly attribution report
- Updated budget allocation
- Token rotation completed if due
- Next month forecast

---

## SUCCESS CRITERIA

### After Phase 0-2 (Setup)
- ✅ All 4 tracking pixels installed and validated
- ✅ All API tokens / Chrome extension working
- ✅ E2E test transaction tracked in all platforms
- ✅ Gate protocol passed

### After 30 days running Phases 3-5
- ✅ Blended ROAS improved 30-50% from baseline
- ✅ CPA reduced 20-30%
- ✅ Daily 15-min routine consistent
- ✅ Creative pipeline running (5-10 new variations/week)
- ✅ Landing page friction continuously reduced

## KPI Targets

| Metric | Week 1 | Week 4 | Week 12 |
|--------|--------|--------|---------|
| Blended ROAS | 2.0x | 2.8x | 3.5x |
| FB CPA | 350k | 280k | 230k |
| TikTok CPA | 280k | 220k | 180k |
| Funnel conversion (LP → purchase) | 1.5% | 2.8% | 4.0% |
| Daily routine consistency | 70% | 90% | 95% |

---

## TROUBLESHOOTING — GATE FAILURES

### "Ads Agent gives generic advice"
**Cause**: Gate not passed. Data access not configured.
**Fix**: Run `/agent-integration check` → identify failed stage → fix.

### "ROAS keeps declining despite optimization"
**Cause**: Audience saturation OR creative fatigue.
**Fix**:
- Check audience frequency (>3 = saturating)
- Refresh creatives weekly (TikTok especially)
- Expand to new lookalike

### "CPA suddenly spiked 50%"
**Cause**: Creative fatigue OR auction competition.
**Fix**:
- Check competitor activity (Ad Library)
- Pause losing creatives
- Launch new variations

### "Landing page conversion dropped"
**Cause**: Friction increased OR ad-page mismatch.
**Fix**:
- Run `/agent-clarity audit` to find new friction
- A/B test landing page hero
- Check if landing page recently changed

### "Tokens stopped working"
**Cause**: Expired or revoked.
**Fix**:
- TikTok: run refresh function
- FB: System User token shouldn't expire — check permissions
- Clarity: regenerate token in dashboard
- Re-validate via `/agent-integration test`

---

## TOOLS STACK SUMMARY

| Tool | Cost | Purpose |
|------|------|---------|
| GA4 | Free | Funnel + attribution |
| Microsoft Clarity | Free | Heatmap + sessions |
| FB Ads Manager | Free | Campaign management |
| TikTok Ads Manager | Free | TikTok campaigns |
| Claude subscription | $20/mo | Agent analysis + Chrome ext |
| Apps Script | Free | Token storage + automation |
| Google Sheets | Free | Data consolidation |
| **TOTAL** | **~$20/mo** | Full ads optimization stack |

---

## VIETNAMESE MARKET BENCHMARKS

### CPA Benchmarks for VN Digital Products

| Price tier | FB CPA target | TikTok CPA target |
|------------|---------------|--------------------|
| 200-500k | 100-200k | 70-150k |
| 500k-1M | 200-350k | 150-250k |
| 1M-3M | 350-700k | 250-500k |
| 3M+ | 700k-1.5M | 500k-1M |

### Seasonal Calendar

| Month | Notes |
|-------|-------|
| Jan | Pre-Tet — sales push period |
| Feb | Tet — pause non-essential ads |
| Mar | Post-Tet recovery |
| Apr-May | Strong sales period |
| Jun-Aug | Mid-year, steady |
| Sep | Back-to-school + Mid-Autumn |
| Oct-Nov | 11.11, Black Friday — ad costs spike |
| Dec | Year-end push + 12.12 |

---

## INTEGRATION WITH OTHER WORKFLOWS

- **Run AFTER**: Brand Build Workflow (creatives must be on-brand)
- **Run BEFORE/PARALLEL**: Attraction & Content Workflow (organic content = Spark Ad candidates)
- **Coordinate WITH**: Conversion & Sales Workflow (landing page friction → sales page updates)
- **Feed INTO**: Insights & Reporting Workflow (ads data → revenue reports)

---

## FILES GENERATED

```
plans/reports/
├── ads-agent-{date}-integration-status.md   (after Phase 2)
├── ads-agent-{date}-daily.md                 (every day, Phase 3)
├── ads-agent-{date}-weekly.md                (every Monday, Phase 4)
├── ads-agent-{YYMM}-monthly.md               (first of month, Phase 5)
└── creative-briefs/
    ├── ads-agent-{date}-fb-briefs.md
    └── ads-agent-{date}-tiktok-briefs.md

data/ads/{date}/
├── ga4-export.csv (if using manual)
├── clarity-screenshot.png
├── fb-ads-export.csv (if using manual)
└── tiktok-ads-export.csv (if using manual)
```

---

## QUICK REFERENCE COMMAND CHEAT SHEET

```
SETUP (one-time, run Phases 0-2):
  /agent-integration setup       — full setup walkthrough
  /agent-integration check       — verify all stages pass
  /agent-integration test        — test data pulls

DAILY OPS (Phase 3):
  /agent-fb-ads optimize         — daily FB Ads review
  /agent-tiktok-ads optimize     — daily TikTok review
  /agent-ga4 daily               — yesterday's funnel data

WEEKLY (Phase 4):
  /agent-fb-ads weekly           — weekly FB strategy
  /agent-tiktok-ads weekly       — weekly TikTok strategy
  /agent-clarity audit /page     — UX deep-dive
  /agent-ad-creative facebook 5  — generate FB creatives
  /agent-ad-creative tiktok 5    — generate TikTok creatives

MONTHLY (Phase 5):
  /agent-ga4 attribution last-30-days  — attribution analysis
  /agent-ga4 cohort                     — LTV analysis
  /agent-integration rotate             — token rotation reminder
```
