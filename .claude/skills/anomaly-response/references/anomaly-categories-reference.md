# Anomaly Categories Reference

5 anomaly categories, common causes, triage time, severity.

## Category A: Revenue Issues

**Severity**: CRITICAL (revenue actively lost)
**Triage time target**: < 1 hour
**Auto-fix eligible**: Limited (only obvious cases)

### Common symptoms
- Sales drop > 50% in 1 hour
- 0 conversions for 4+ hours
- Refund spike
- AOV crash

### Likely causes (probability order)
1. **Site down** (most urgent)
   - Verify: `curl -I https://your-domain.com`
   - Fix: Vercel rollback / contact Vercel support

2. **Payment gateway issue**
   - Verify: SePay dashboard, test small transaction
   - Fix: Check SePay status, switch backup if available

3. **Tracking event missing**
   - Verify: View source, GA4 Realtime
   - Fix: Tracking Agent restore pixel

4. **Ad campaigns paused/restricted**
   - Verify: FB/TikTok Ads Manager status
   - Fix: Resume if false pause, investigate if policy

5. **Cart abandonment spike**
   - Verify: Clarity recordings of recent checkouts
   - Fix: UX issue → diagnose specific friction

### Investigation flow
```
1. Insights Agent → confirm revenue drop magnitude
2. Parallel checks:
   - Deliver Agent → site uptime
   - Tracking Agent → pixel firing
   - Ads Agent → campaign status
   - Deliver Agent → SePay status
3. Identify root cause
4. Apply fix (auto if obvious + safe)
5. Verify revenue recovery
6. Post-mortem
```

---

## Category B: Traffic Issues

**Severity**: HIGH (top of funnel broken)
**Triage time**: 2-4 hours
**Auto-fix eligible**: Medium

### Common symptoms
- Visitors drop > 50%
- Bot rate spike
- Geographic distribution shift
- Mobile/desktop ratio change

### Likely causes
1. **Ad accounts restricted**
   - Verify: FB Business Manager → Account status
   - Fix: Appeal restriction, switch ad accounts

2. **Domain DNS issue**
   - Verify: `dig your-domain.com`, online DNS checker
   - Fix: Registrar dashboard, restore DNS records

3. **CDN/Vercel outage**
   - Verify: Vercel status page, https://www.vercelstatus.com
   - Fix: Wait + escalate to Vercel support

4. **Search ranking drop (SEO)**
   - Verify: Google Search Console, rank tracking
   - Fix: Long-term SEO improvements (not quick fix)

5. **Competitor surge**
   - Verify: FB Ad Library, competitor activity
   - Fix: Increase bids, refresh creatives

6. **Seasonal effect**
   - Verify: Historical same-period data
   - Fix: Adjust expectations, marketing calendar

### Investigation flow
```
1. Insights Agent → confirm traffic drop
2. Identify dropped channels (FB? TikTok? SEO?)
3. Per channel investigation:
   - Channel paused/restricted? → resume/appeal
   - Tech issue (DNS/CDN)? → fix
   - Competitor pressure? → strategy adjust
4. Verify recovery
```

---

## Category C: Conversion Issues

**Severity**: HIGH (revenue per visitor falling)
**Triage time**: 4-24 hours
**Auto-fix eligible**: Low (mostly UX/agent-copy issues)

### Common symptoms
- CR drop > 30%
- High traffic, no purchases
- Checkout abandonment up
- Form abandonment up

### Likely causes
1. **Site change broke flow**
   - Verify: Recent deploys log, A/B compare with previous version
   - Fix: Rollback deploy, identify specific change

2. **Tracking broken (false low CR)**
   - Verify: Pixel Helper, GA4 events
   - Fix: Tracking Agent restore events

3. **Cart/Checkout UX issue**
   - Verify: Clarity recordings of cart abandoners
   - Fix: Conversion Agent + Deliver Agent

4. **Mobile-specific issue**
   - Verify: Compare mobile vs desktop CR
   - Fix: Mobile UX improvements

5. **New audience quality shift**
   - Verify: Look at new ads, audience source
   - Fix: Adjust audience targeting

6. **Price/agent-offer change reaction**
   - Verify: Recent pricing/agent-offer changes
   - Fix: Adjust based on data (rollback or test)

### Investigation flow
```
1. Insights Agent → identify funnel step affected
2. Tracking Agent → verify events firing correctly
3. Ads Agent → Clarity audit for friction
4. Conversion Agent → review recent page changes
5. Hypothesize root cause
6. Apply fix (A/B test or direct change)
7. Measure 7 days for confirmation
```

---

## Category D: Cost Issues

**Severity**: MEDIUM-HIGH (efficiency declining)
**Triage time**: 1-3 days
**Auto-fix eligible**: Pre-approved rules only

### Common symptoms
- CPA spike > 100%
- CPM doubled overnight
- ROAS halved
- Frequency > 4

### Likely causes
1. **Creative fatigue**
   - Verify: CTR trend over 7 days
   - Fix: Refresh creative (Ads Agent /agent-ad-creative)

2. **Audience saturation**
   - Verify: Frequency metric, audience reach
   - Fix: Expand audience (LAL 1% → 2%, new interests)

3. **Auction competition**
   - Verify: FB Ad Library, competitor spend
   - Fix: Adjust bid strategy, find white space

4. **Quality ranking drop**
   - Verify: FB Ads Manager → Quality Ranking
   - Fix: Improve ad relevance, creative quality

5. **Seasonal effect (Tet, BF, etc.)**
   - Verify: Historical seasonal data
   - Fix: Plan budget around seasons, adjust expectations

### Investigation flow
```
1. Ads Agent → analyze cost trend (7-30 days)
2. Identify primary cause (fatigue vs saturation vs competition)
3. Apply specific fix:
   - Fatigue → refresh creative
   - Saturation → expand audience
   - Competition → adjust bid/creative
4. Monitor 7 days for recovery
```

---

## Category E: Tracking Issues

**Severity**: MEDIUM (data integrity compromised)
**Triage time**: < 4 hours
**Auto-fix eligible**: Yes (often obvious)

### Common symptoms
- GA4 vs SePay > 30% discrepancy
- Pixel Helper red
- Custom Conversion 0 count
- Events firing wrong page

### Likely causes
1. **Pixel removed by deploy**
   - Verify: View source, search for pixel
   - Fix: Tracking Agent restore from Git

2. **Token expired**
   - Verify: API call fails with 401
   - Fix: Token refresh script

3. **Cookie consent blocking events**
   - Verify: Test in incognito vs normal
   - Fix: Adjust consent default state

4. **Script syntax error**
   - Verify: Browser console errors
   - Fix: Tracking Agent code fix

5. **Wrong pixel ID** (after rename)
   - Verify: Pixel ID matches FB Events Manager
   - Fix: Update code with correct ID

### Investigation flow
```
1. Tracking Agent → audit all tracking
2. Identify specific platform/event broken
3. Apply fix:
   - Restore code if removed
   - Refresh token if expired
   - Fix consent if blocking
4. Verify firing with helpers
5. Reconcile data 24h post-fix
```

---

## Severity Matrix

| Category | Time to detect | Time to fix | Auto-fix? |
|----------|-----------------|--------------|-----------|
| A (Revenue) | Real-time | < 1 hour | Limited |
| B (Traffic) | Within day | 2-4 hours | Medium |
| C (Conversion) | Daily | 4-24 hours | Low |
| D (Cost) | Weekly | 1-3 days | Pre-approved |
| E (Tracking) | Hourly | < 4 hours | Yes |

## Cross-Category Patterns

Some anomalies span multiple categories:

### "Revenue dropped + traffic same"
- Category A + C
- Likely: Conversion broken (tracking or UX)
- Investigate: Conversion + Tracking

### "Traffic up + revenue same"
- Category B (good) + C (bad)
- Likely: Poor traffic quality (bot? wrong audience?)
- Investigate: Traffic source quality

### "Costs up + revenue stable"
- Category D + A
- Likely: Ad fatigue + organic compensating
- Investigate: Ads only, organic insulating you

### "Sudden everything red"
- Categories A + B + C
- Likely: Site outage or major tech issue
- Investigate: Deliver Agent (infrastructure) FIRST

## Quick Diagnosis Decision Tree

```
What's wrong?

├── Money not coming in
│   ├── 0 sales for hours → Category A (urgent)
│   ├── Refunds spike → Category A (customer issue)
│   └── AOV dropped → Category A (offer/upsell issue)

├── People not arriving
│   ├── Visitors dropped → Category B
│   ├── Bot traffic up → Category B (audience)
│   └── Wrong country → Category B (targeting)

├── People arriving but not buying
│   ├── CR dropped → Category C
│   ├── Cart abandonment → Category C
│   └── Form errors → Category C (UX)

├── Spending more for same/less
│   ├── CPA spike → Category D
│   ├── ROAS crash → Category D
│   └── Frequency high → Category D (saturation)

└── Numbers don't match
    ├── GA4 ≠ SePay → Category E
    ├── Pixel not firing → Category E
    └── Custom Conversion 0 → Category E
```

## Documentation per Anomaly

For each anomaly handled, save:

```markdown
# Anomaly Log: YYYY-MM-DD HH:MM

**Category**: [A/B/C/D/E]
**Severity**: [CRITICAL/HIGH/MEDIUM/LOW]
**Duration**: HH:MM total
**Revenue impact**: [VND lost/saved]

## Detection
- How identified
- When detected

## Root cause
- Specific cause

## Fix applied
- What we did
- Time taken

## Prevention
- Process change to prevent
- Monitor to add

## Lessons learned
- Insight gained
```

Save to `plans/incidents/`.

After 10+ incidents, patterns emerge → better prevention.
