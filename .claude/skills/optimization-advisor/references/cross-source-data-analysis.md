# Cross-Source Data Analysis

How to combine GA4 + Clarity + FB Ads + TikTok + SePay data for unified business insights.

## Why Cross-Source

No single source tells full story:
- **GA4** = funnel + attribution
- **Clarity** = user behavior + friction
- **FB Ads** = paid traffic + ad performance
- **TikTok Ads** = TikTok-specific patterns
- **SePay** = actual revenue (truth)

Combine to get **complete picture**.

## Trust Hierarchy (Recap)

| Metric | Source of truth |
|--------|------------------|
| Revenue | SePay (actual money) |
| Sessions | GA4 |
| Spend | Ad platforms |
| User behavior | Clarity (best bot filtering) |
| Conversions | GA4 (verified against SePay) |

## Common Cross-Source Insights

### Insight 1: "Why is ROAS dropping despite same ad performance?"

**Single source view (FB)**:
- ROAS reported: 2.8x → 2.5x (10% drop)
- Spend stable
- CPM stable
- Conclusion: nothing wrong?

**Cross-source view**:
- FB ROAS: 2.5x
- BUT GA4 attributed revenue: dropped 25%
- Clarity: 35% session duration drop on sales page
- SePay revenue: aligned with GA4 (dropped 22%)

**True insight**: Landing page issue (not ad issue). Clarity reveals friction. Fix page, ROAS recovers.

### Insight 2: "FB says high ROAS but SePay revenue flat — why?"

**Single source (FB)**:
- ROAS: 3.5x
- Conversions: 18

**Cross-source**:
- FB conversions: 18
- GA4 purchases: 14
- SePay actual orders: 12

**Discrepancy investigation**:
- 18 - 14 = 4 FB-inflated (view-through attribution)
- 14 - 12 = 2 GA4-tracked but not real (test transactions, payment failed)

**True ROAS**: SePay rev / FB spend = 2.4x (not 3.5x)

### Insight 3: "Where are buyers ACTUALLY coming from?"

**FB last-touch attribution**:
- 65% credit to FB

**GA4 first-touch attribution**:
- 40% to FB
- 30% to organic
- 20% to TikTok
- 10% to email

**SePay UTM tracking + GA4 data-driven**:
- FB Ads: 40% (intro + close)
- TikTok: 25% (mostly intro, low close)
- Organic search: 20% (high close, branded search after seeing ads)
- Direct: 10% (brand awareness from all channels)
- Email: 5% (retargeting)

**True insight**: FB closes well, TikTok introduces. Both needed. Don't kill TikTok despite "lower" last-touch.

## Analysis Patterns

### Pattern A: Funnel Bottleneck Diagnosis

```
GA4 funnel data:
- Landing → Sales page: 50% (target 50%) ✅
- Sales page → Pricing view: 60% (target 40%) ✅
- Pricing → Begin checkout: 5% (target 15%) ❌ BOTTLENECK

Clarity investigation:
- 30 recordings of users at pricing
- Pattern: 70% scroll back up after seeing price
- Pattern: 40% hover over CTA but don't click
- Insight: Price sticker shock

Recommendation:
1. Add value justification ABOVE pricing
2. Show testimonials adjacent to price
3. Money-back guarantee badge near CTA
4. A/B test
```

### Pattern B: Channel Mix Analysis

```
Pull from all sources:

FB Ads:
- Spend: 15M
- FB-reported revenue: 50M
- FB-reported ROAS: 3.3x

TikTok Ads:
- Spend: 8M
- TikTok-reported revenue: 22M
- TikTok-reported ROAS: 2.75x

GA4 actual revenue by source:
- FB: 38M (76% of FB-reported)
- TikTok: 18M (82% of TT-reported)
- Organic: 22M (free)
- Email: 12M (free)

SePay total revenue: 90M (matches GA4 ±5%)

Real ROAS calculation:
- FB: 38M / 15M = 2.5x
- TikTok: 18M / 8M = 2.25x

Insight:
- Platform-reported ROAS inflates 20-30%
- TikTok lower paid ROAS but introduces 60% of customers (first-touch)
- Organic + Email = 38% of revenue at 0 spend (high LTV)

Strategic decision:
- Don't pause TikTok despite "lower" ROAS
- Invest in SEO (organic = 24% of revenue)
- Email automation = highest leverage (12M from email at low cost)
```

### Pattern C: Audience Saturation Detection

```
FB Ads data:
- Lookalike 1% engagers: frequency 3.8 (saturated!)
- Interest "Marketing": frequency 2.4 (healthy)
- LAL 3% purchasers: frequency 1.5 (fresh)

Clarity data:
- Sessions from "Lookalike 1% engagers": engagement dropping 30% week-over-week
- Sessions from "LAL 3% purchasers": engagement steady

GA4 data:
- LAL 1% engagers: CR dropping (3% → 2% → 1.5%)
- LAL 3% purchasers: CR rising (1.8% → 2.4% → 2.8%)

Insight:
- LAL 1% engagers EXHAUSTED — kill or rest
- LAL 3% purchasers FRESH — scale aggressively

Action:
1. Pause LAL 1% engagers for 30 days (audience rest)
2. Scale LAL 3% purchasers +50% budget
3. Test new lookalike sources (e.g., LAL 1% of paid customers vs engagers)
```

### Pattern D: Mobile vs Desktop Discrepancy

```
GA4:
- Mobile sessions: 850 (70%)
- Mobile conversions: 8 (CR 0.94%)
- Desktop sessions: 365 (30%)
- Desktop conversions: 12 (CR 3.3%)

Clarity:
- Mobile rage clicks: 15% (warning)
- Mobile abandoned checkout: 65%
- Desktop abandoned checkout: 35%

Insight: Mobile UX broken. Form fields too small? Buttons not tappable?

Recommendation:
1. Watch 10 mobile session recordings of cart abandoners
2. Identify specific friction point
3. Fix mobile UX
4. Expected: mobile CR rises to ~2% = 17 more conversions/month
```

## Data Pull Strategy

### Daily (5 min, parallel)
```bash
# Parallel pulls
curl FB_API > fb-yesterday.json &
curl TIKTOK_API > tiktok-yesterday.json &
curl GA4_API > ga4-yesterday.json &
curl CLARITY_API > clarity-yesterday.json &
curl SEPAY_API > sepay-yesterday.json &
wait

# Reconcile
jq ... compare metrics, generate report
```

### Weekly (30 min)
```bash
# 7-day aggregations
# Per-channel performance
# Audience saturation check
# Creative fatigue analysis
# Funnel trend
```

### Monthly (2 hours)
```bash
# Attribution comparison
# LTV by channel
# Cohort retention
# Strategic recommendations
```

## Visualization Recommendations

### For daily reports
- Telegram message (text-only)
- Concise: top 5 metrics + 1 insight

### For weekly reports
- Markdown table
- WoW comparison
- Top/bottom performers

### For monthly reports
- Looker Studio dashboard (free)
- Multi-source combined
- Trend charts

### For ad-hoc analysis
- Notion table
- Google Sheets
- Quick markdown reports

## Anti-patterns to AVOID

❌ Trusting single source as truth (always cross-reference)
❌ Confusing FB-reported ROAS with real ROAS
❌ Ignoring discrepancies (they signal data quality issues)
❌ Last-touch only (loses upper-funnel insight)
❌ Reporting without interpretation (raw numbers = noise)
❌ Acting on 1-day spikes (use 7-day baseline)

## Output Format

```markdown
## Cross-Source Analysis: [Topic]

### Data sources pulled
- ✅ GA4
- ✅ Clarity
- ✅ FB Ads
- ✅ TikTok Ads
- ✅ SePay

### Key findings (cross-validated)
1. [Finding] — confirmed by [sources]
2. [Finding] — confirmed by [sources]
3. [Finding] — confirmed by [sources]

### Reconciliation notes
- Discrepancy X% between A and B (acceptable / investigate)

### Strategic insight
[1-line interpretation]

### Recommended actions
1. [Action] — expected impact: [Y]
2. [Action] — expected impact: [Y]
```
