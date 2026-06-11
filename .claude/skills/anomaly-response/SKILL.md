---
name: anomaly-response
description: "Emergency anomaly investigation — diagnose root cause, propose/execute fix, notify stakeholders"
version: 1.0.0
category: orchestration
tags: [anomaly, emergency, troubleshooting, root-cause-analysis]
---

# Anomaly Response Skill

## When to Use

Activate when:
- KPI deviates > 50% from baseline (auto-trigger)
- User says "something's broken" / "sales drop" / "site down"
- Critical metric crosses threshold
- Multiple alarms simultaneously

## The Anomaly Response Workflow

```
TRIGGER: anomaly detected OR user emergency
   ↓
1. SCOPE — define exactly what's wrong (5 min)
   - Which metric?
   - When started?
   - How severe?
   - What's affected?
   ↓
2. HYPOTHESIZE — list likely causes (5 min)
   - Most likely first
   - Quick to verify first
   ↓
3. INVESTIGATE — verify each hypothesis (10-30 min)
   - Use specialist agents to check
   - Eliminate or confirm
   ↓
4. ROOT CAUSE — pinpoint specific issue (5 min)
   ↓
5. FIX — apply solution (5-30 min)
   - Auto-fix if obvious + pre-approved
   - Else: propose to user, await approval
   ↓
6. VERIFY — confirm fix worked (5 min)
   - Metric recovered?
   - No new issues created?
   ↓
7. POST-MORTEM — document for future prevention (10 min)
   - What happened
   - Why
   - How to prevent
   - Timeline
   ↓
8. NOTIFY — Telegram + email if needed
```

## Anomaly Categories

### Category A: Revenue Issues
**Symptoms**:
- Sales drop > 50% in 1 hour
- 0 conversions for 4+ hours
- Refund spike

**Likely causes**:
1. Site down (check Vercel uptime)
2. Payment gateway issue (SePay status)
3. Tracking event missing (Purchase event broken)
4. Ad campaigns paused
5. Cart abandonment (checkout broken)

**Investigation route**: Insights → Deliver → Tracking → Ads

### Category B: Traffic Issues
**Symptoms**:
- Sessions drop > 50%
- Sudden bot rate spike
- New traffic source mysterious

**Likely causes**:
1. Ad accounts paused/restricted
2. Domain DNS issue
3. CDN issue (Vercel)
4. Search ranking drop (SEO)
5. Competitor surge (auction competition)

**Investigation route**: Ads (status) → Deliver (uptime) → Insights (sources)

### Category C: Conversion Issues
**Symptoms**:
- CR dropped > 30%
- High traffic, no purchases
- Checkout abandonment up

**Likely causes**:
1. Site issue (broken form, slow page)
2. Pixel firing wrong (events on wrong page)
3. Pricing visible but expired (cart issue)
4. Mobile issue (recent layout change)
5. Audience quality shift (new ads, wrong people)

**Investigation route**: Tracking → Insights (Clarity) → Conversion (page review)

### Category D: Cost Issues
**Symptoms**:
- CPA spike > 100%
- CPM doubled overnight
- ROAS halved

**Likely causes**:
1. Creative fatigue (frequency > 4)
2. Audience saturation
3. Competitor activity (auction)
4. Quality ranking dropped (FB)
5. Seasonal effect (Tet, holidays)

**Investigation route**: Ads → cross-reference Clarity → Brand (creative quality)

### Category E: Tracking Issues
**Symptoms**:
- GA4 ≠ SePay > 30%
- Pixel Helper red
- Custom Conversions not counting

**Likely causes**:
1. Pixel removed by deploy
2. Token expired (API auth)
3. Cookie consent blocking
4. Ad blocker increase
5. Domain verification lapsed

**Investigation route**: Tracking → Deliver (recent deploys) → Ads (integration)

## Hypothesis Generation Pattern

For each anomaly, ask:

```
SYMPTOM: [what's observed]

Hypothesis 1: [most likely cause]
- Verify by: [specific check]
- If true, fix: [action]
- Time to verify: [X min]

Hypothesis 2: [second likely]
- Verify by: [check]
- If true, fix: [action]
- Time: [X min]

Hypothesis 3: [less likely]
- Verify by: [check]
- If true, fix: [action]
- Time: [X min]

Order by: most likely × easiest to verify
```

## Auto-Fix Authorization

Pre-approved "obvious" fixes (no user approval needed):

### Site recovery
- Site returns 5xx after deploy → automatic rollback via Vercel
- Apps Script execution failing → retry

### Ad recovery
- Ads paused due to "Not delivering" status → resume after billing issue resolved
- Ads paused due to "Pending review" → wait (no action)

### Tracking recovery
- Pixel script missing after deploy → restore from Git
- API token expired → trigger refresh script

### Anti-patterns (NEVER auto-execute)
❌ Auto-spend more money (budget increases)
❌ Auto-change targeting
❌ Auto-pause active ads (could be user intentional)
❌ Auto-deploy code changes

## Investigation Toolkit

### Check Vercel uptime
```bash
curl -s -o /dev/null -w "%{http_code} %{time_total}s" "https://your-domain.com"
# Should be 200 and < 2s
```

### Check FB Ads status
```bash
curl -s "https://graph.facebook.com/v22.0/$CAMPAIGN_ID?fields=status,effective_status&access_token=$FB_TOKEN" | jq .
# Should show ACTIVE
```

### Check pixel firing
```bash
# View page source
curl -s https://your-domain.com | grep -E "fbq|gtag|clarity|ttq"
# All 4 should appear
```

### Check Apps Script (SePay webhook)
```bash
curl -s "https://script.google.com/macros/s/.../exec?action=health"
# Should respond
```

### Check SePay status
```bash
# Test small transaction
# Or check sepay.vn status page
```

## Post-Mortem Template

After anomaly resolved:

```markdown
# Post-Mortem: [Brief description]

**Date**: YYYY-MM-DD
**Severity**: Critical / High / Medium / Low
**Duration**: HH:MM (X minutes)
**Impact**: [revenue lost, customers affected, etc.]

## Timeline
- HH:MM — Anomaly detected
- HH:MM — Investigation started
- HH:MM — Root cause identified
- HH:MM — Fix applied
- HH:MM — Verified recovery

## Root Cause
[Specific technical cause]

## Why It Happened
[Underlying reason — process gap, missing monitoring, etc.]

## Fix Applied
[Specific actions taken]

## Verification
[How we confirmed fix worked]

## Prevention
[Changes to prevent recurrence]
- [ ] Add monitoring alert for X
- [ ] Update deployment checklist
- [ ] Add automated test for Y
- [ ] Document recovery procedure

## Lessons Learned
[Key insights for future]
```

## Reference Files

- `references/anomaly-detection-rules.md` — Triggers + thresholds
- `references/hypothesis-templates.md` — Common cause patterns
- `references/recovery-runbooks.md` — Step-by-step fix procedures
- `references/post-mortem-archive.md` — Historical record

## Best Practices

1. **Stay calm, work systematically** — panic = mistakes
2. **Verify before declaring "fixed"** — false recoveries common
3. **Document timeline** — for post-mortem accuracy
4. **Notify early** — let user know investigating, even if no root cause yet
5. **Preserve evidence** — don't delete logs / failed payloads
6. **Prevention > recovery** — every incident should update prevention

## Anti-patterns to AVOID

❌ Acting on first hypothesis without verification
❌ Multiple simultaneous changes (can't isolate what fixed it)
❌ Skipping verification step
❌ No post-mortem (same issue recurs)
❌ Auto-executing destructive actions (budget changes, deletes)
❌ Hiding incident from user

## Output Format

### Initial alert (early in incident)
```markdown
🚨 ANOMALY DETECTED

Time: YYYY-MM-DD HH:MM
Metric: [name]
Current: [value]
Expected: [baseline]
Deviation: [X%]

Severity: 🔴 Critical
Em đang investigate. Update trong 15 min.
```

### Investigation update
```markdown
🔍 Investigation Update

Hypotheses checked:
- ✅ Site uptime: 200 OK
- ✅ Pixel firing: All 4 green
- ❌ FB Ads status: 2 ads in "Limited delivery"
- ⏳ Audience saturation: investigating

Likely cause: ad fatigue + audience saturation
Confirming with 7-day frequency analysis...
```

### Resolution report
```markdown
✅ ANOMALY RESOLVED

Issue: FB Ads "Limited delivery" status (creative fatigue + frequency 4.2)
Impact: 18 hours, ~3M revenue impact (estimated)
Fix: Refreshed creative + expanded audience (LAL 1% → 2%)
Verified: Delivery resumed, frequency dropping

Post-mortem: plans/reports/incident-YYYY-MM-DD.md
Prevention: Added weekly frequency monitor (alert at 3.5)
```
