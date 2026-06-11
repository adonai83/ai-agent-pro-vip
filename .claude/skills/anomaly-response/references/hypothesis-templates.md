# Hypothesis Templates — Common Cause Patterns

Pre-built hypothesis lists for common anomalies. Speeds up investigation.

## Hypothesis Format

For each anomaly, list:
1. Most likely cause (start here)
2. Verify via specific check (cheap)
3. Fix if confirmed
4. Move to next if disconfirmed

## Anomaly: "Sales Dropped 50% in 1 Hour"

### Hypothesis 1 (Most likely): Site Down
- **Verify**: `curl -I https://your-domain.com` → if not 200, site down
- **Time**: 30 seconds
- **Fix**: Vercel rollback or status investigation

### Hypothesis 2: Payment Gateway
- **Verify**: SePay dashboard → recent transactions
- **Time**: 1 minute
- **Fix**: Check SePay status, contact support if issue

### Hypothesis 3: Tracking Broken
- **Verify**: GA4 Realtime → Purchase events firing?
- **Time**: 30 seconds
- **Fix**: Restore tracking event

### Hypothesis 4: Ads Paused
- **Verify**: FB/TikTok Ads Manager → campaign status
- **Time**: 1 minute
- **Fix**: Resume if false pause

### Hypothesis 5: Email Service Down
- **Verify**: Test order confirmation send
- **Time**: 2 minutes
- **Fix**: Check Apps Script / email service

---

## Anomaly: "Traffic Dropped 50%"

### Hypothesis 1: Ad Account Restricted
- **Verify**: FB Business Manager → Account status
- **Time**: 1 minute
- **Fix**: Appeal restriction, use backup account

### Hypothesis 2: Site Performance Issue
- **Verify**: PageSpeed test, Lighthouse
- **Time**: 5 minutes
- **Fix**: Address performance bottleneck

### Hypothesis 3: DNS Issue
- **Verify**: `dig your-domain.com`, https://dnschecker.org
- **Time**: 2 minutes
- **Fix**: Registrar dashboard, restore records

### Hypothesis 4: Search Algorithm Update
- **Verify**: Google Search Console, rank tracking
- **Time**: 5 minutes
- **Fix**: Long-term SEO work (not quick)

### Hypothesis 5: Competitor Activity Spike
- **Verify**: FB Ad Library, SimilarWeb
- **Time**: 10 minutes
- **Fix**: Bid adjustment, creative refresh

---

## Anomaly: "Conversion Rate Dropped 30%"

### Hypothesis 1: Recent Site Change Broke Flow
- **Verify**: Compare git log to performance trend
- **Time**: 5 minutes
- **Fix**: Identify breaking commit, rollback

### Hypothesis 2: Tracking Events Broken
- **Verify**: Pixel Helper on each funnel page
- **Time**: 5 minutes
- **Fix**: Tracking Agent restore events

### Hypothesis 3: Cart/Checkout UX Issue
- **Verify**: Clarity recordings of cart abandoners
- **Time**: 30 minutes (watch 10 sessions)
- **Fix**: Identify friction, fix UX

### Hypothesis 4: Mobile-Specific Break
- **Verify**: GA4 mobile vs desktop CR
- **Time**: 5 minutes
- **Fix**: Mobile UX improvement

### Hypothesis 5: Audience Quality Shifted
- **Verify**: Check recent ad changes, audience
- **Time**: 10 minutes
- **Fix**: Adjust targeting

### Hypothesis 6: New Offer/Price Backfiring
- **Verify**: Compare before/after offer change
- **Time**: 10 minutes
- **Fix**: Rollback to previous offer, test slower

---

## Anomaly: "CPA Spiked 100%"

### Hypothesis 1: Creative Fatigue
- **Verify**: 7-day CTR trend declining?
- **Time**: 5 minutes
- **Fix**: Refresh creative (Ads Agent /agent-ad-creative)

### Hypothesis 2: Audience Saturation
- **Verify**: Frequency metric > 3.5?
- **Time**: 2 minutes
- **Fix**: Expand audience (LAL 1% → 2%, new interests)

### Hypothesis 3: Auction Competition
- **Verify**: FB Ad Library → competitor activity?
- **Time**: 10 minutes
- **Fix**: Adjust bid strategy, find differentiation

### Hypothesis 4: Seasonal Effect
- **Verify**: Same period last year, calendar (Tet, BF)?
- **Time**: 2 minutes
- **Fix**: Adjust expectations, marketing calendar

### Hypothesis 5: Account Quality Drop
- **Verify**: FB Quality Ranking
- **Time**: 1 minute
- **Fix**: Improve creative, fix policy issues

### Hypothesis 6: Landing Page Performance
- **Verify**: Clarity rage clicks recent
- **Time**: 5 minutes
- **Fix**: Conversion / Deliver Agent

---

## Anomaly: "Bot Rate Spiked 25%+"

### Hypothesis 1: Ad Targeting Too Broad
- **Verify**: Audience size, targeting settings
- **Time**: 2 minutes
- **Fix**: Tighten targeting

### Hypothesis 2: Specific Source Sending Bots
- **Verify**: Clarity → filter by source
- **Time**: 5 minutes
- **Fix**: Exclude bad source

### Hypothesis 3: Lookalike Source Quality
- **Verify**: Recent LAL audience source quality
- **Time**: 5 minutes
- **Fix**: Better seed audience (purchasers > engagers)

### Hypothesis 4: Time-of-Day Pattern
- **Verify**: Bot rate by hour
- **Time**: 5 minutes
- **Fix**: Adjust delivery schedule

### Hypothesis 5: Ad Placement Issue
- **Verify**: Performance by placement
- **Time**: 5 minutes
- **Fix**: Exclude bad placements (Audience Network often)

---

## Anomaly: "Tracking Discrepancy > 30%"

### Hypothesis 1: Pixel Removed by Deploy
- **Verify**: View page source → pixel script present?
- **Time**: 1 minute
- **Fix**: Restore pixel from Git

### Hypothesis 2: JS Error Blocking Tracking
- **Verify**: Browser console errors
- **Time**: 2 minutes
- **Fix**: Fix script error

### Hypothesis 3: Ad Blocker Increase
- **Verify**: Test in incognito vs normal browser
- **Time**: 2 minutes
- **Fix**: Server-side tracking (Conversions API)

### Hypothesis 4: Cookie Consent Issue
- **Verify**: Default consent state
- **Time**: 5 minutes
- **Fix**: Adjust consent flow

### Hypothesis 5: SPA Route Tracking
- **Verify**: Page views fire on route change?
- **Time**: 5 minutes
- **Fix**: Hook into router events

### Hypothesis 6: Cross-Domain Issue
- **Verify**: Domain mismatch in pixel?
- **Time**: 2 minutes
- **Fix**: Domain verification

---

## Anomaly Investigation Workflow

```
1. CONFIRM the anomaly (real or false positive?)
   - Cross-check sources
   - Verify time period
   - Compare to baseline (not absolute)

2. LIST hypotheses (ordered by probability)
   - Use template above
   - Note quick-check method

3. VERIFY top 2-3 hypotheses
   - Quickest checks first
   - Eliminate or confirm

4. APPLY fix when root cause found
   - Auto-fix if obvious
   - Propose if uncertain

5. VERIFY recovery
   - Metric returns to baseline?
   - No new issues created?

6. POST-MORTEM
   - Document
   - Update runbook
   - Add prevention
```

## Custom Hypothesis Template

For new types of anomalies:

```markdown
## Anomaly: [Description]

### Symptoms
- [What's observable]

### Hypothesis 1 (Probability X%): [Cause]
- **Verify**: [How to check]
- **Time**: [Minutes]
- **Fix**: [If confirmed]

### Hypothesis 2: [Cause]
...

### Hypothesis 3: [Cause]
...

### Investigation order
1. Check Hypothesis 1 (quickest + most likely)
2. If disconfirmed → Hypothesis 2
3. If disconfirmed → Hypothesis 3
4. If all disconfirmed → broader investigation
```

Save in `plans/runbooks/`.

## When None of the Hypotheses Match

Sometimes the cause is novel:

1. **Document all symptoms thoroughly**
2. **Check correlations**: What changed at same time? Deploy? New campaign? External event?
3. **Pause + observe**: Sometimes anomaly self-resolves (FB algo glitch, etc.)
4. **Escalate to user**: Need human intuition
5. **Add to hypothesis library**: Once solved, add for future

## Hypothesis Library Growth

Over time, build comprehensive library:

- Year 1: ~20 anomaly types documented
- Year 2: ~40 anomaly types
- Year 3+: Comprehensive coverage

Most future incidents match existing hypotheses → faster resolution.

## Common Mistakes

❌ Acting on first hypothesis without verification
❌ Running multiple investigations in parallel (can't isolate cause)
❌ Skipping verification step (false recovery)
❌ Not documenting (same mistake recurs)
❌ Auto-fixing destructive actions (budget, ad changes) without approval
