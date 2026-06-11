# KPI Thresholds by Product Tier

Different product price tiers need different KPI benchmarks. Use these.

## Tier 1: Low-Ticket (200K-500K VND)

### Traffic targets (daily)
- Visitors: 50-200 (lower volume OK)
- Mobile %: 70-85%
- Vietnam %: > 95%

### Conversion targets
- Overall CR (LP → Purchase): 2-5%
- Cart conversion (Begin Checkout → Purchase): 50-70%
- Engagement: > 45s

### Ad targets
- CPM (FB): < 80K
- CTR: > 2%
- CPA: < 100K
- ROAS: > 2.5x

### Margin
- Aim 60%+ gross margin (after ad spend + fees)
- Refund rate < 8%

## Tier 2: Mid-Ticket (500K-1M VND) ⭐ Most Common

### Traffic targets
- Visitors: 100-500/day
- Mobile %: 60-80%
- Engagement: > 60s

### Conversion targets
- Overall CR: 1.5-3%
- Cart conversion: 40-60%
- Sales page → Pricing view: > 50%

### Ad targets
- CPM: < 120K
- CTR: > 1.5%
- CPA: < 250K
- ROAS: > 2.5x

### Margin
- Aim 55%+ gross margin
- Refund rate < 7%

### AOV stacking
- Order bumps (199K each): target 25-35% take rate
- Upsell OTO: target 10-15% take rate
- AOV target: ~900K (vs 699K base)

## Tier 3: High-Ticket (1M-3M VND)

### Traffic targets
- Visitors: 50-200/day (quality > quantity)
- Engagement: > 90s
- Multi-page sessions: > 40%

### Conversion targets
- Overall CR: 1-2%
- Cart conversion: 30-50%
- Webinar attend rate (if applicable): > 30%

### Ad targets
- CPM: < 150K
- CTR: > 1.2%
- CPA: < 600K
- ROAS: > 2x (longer consideration)

### Margin
- Aim 50%+ gross margin
- Refund rate < 5%
- LTV stronger (higher repeat / referral)

## Tier 4: Premium (3M-10M VND)

### Traffic targets
- Visitors: 20-100/day (high-intent only)
- Engagement: > 2 min
- Returning visitors > 50%

### Conversion targets
- Overall CR: 0.5-1.5%
- Application/call CR: 5-15%
- Application → Close: 30-50%

### Ad targets
- CPM: < 200K
- CTR: > 1%
- CPA: < 1.5M
- ROAS: 1.5x+ (longer cycle, higher LTV recovery)

### Sales cycle
- Touch points before purchase: 5-15
- Time from first touch: 14-60 days
- Email nurture critical

## Tier 5: Enterprise (10M+ VND)

### Traffic targets
- Visitors: 10-50/day
- Time on site: 5+ min
- Sales-led, not ads-led

### Conversion
- Lead → Demo: > 30%
- Demo → Close: > 40%
- Sales cycle: 30-90+ days

### Ad targets
- Brand awareness focus
- Lower direct ROAS expected (12-18 month recovery)

## Threshold by Stage (Daily)

For day-of-week monitoring:

### Weekdays (Mon-Fri)
- Higher engagement
- More conversions
- Better baseline

### Weekends (Sat-Sun)
- Higher traffic
- Lower CR typically (browsing mode)
- Lower CPA may signal weaker users

### VN seasonal
- Tet: pause non-essential ads
- Mid-Autumn: family-focused content
- Black Friday/11.11/12.12: CPM doubles
- Pre-Tet rush: high conversion

## Anomaly Detection Rules

### Tier-Adjusted Anomaly Thresholds

Use percentage of tier baseline, not absolute numbers:

| Anomaly | All tiers |
|---------|-----------|
| Visitors drop > 50% | URGENT |
| CR drop > 30% | High priority |
| CPA spike > 100% | High priority |
| Bot rate > 25% | Investigate |
| Refund spike (vs baseline) | High priority |

## Cross-Tier Comparison

For multi-product businesses:

| Metric | Track per tier |
|--------|----------------|
| CR | Yes |
| CPA | Yes |
| AOV | Per tier |
| LTV | Per tier (longer track) |
| Refund rate | Per tier |
| Customer service tickets | Per tier |

Don't mix tiers in single benchmark — gives false signals.

## Setup in Monitoring

When configuring `/agent-daily-report`:

```yaml
report_config:
  product_tier: "mid"  # low/mid/high/premium/enterprise

  thresholds:
    visitors_min: 50  # tier-specific
    cr_min: 0.015     # tier-specific
    cpa_max: 250000   # tier-specific
    bot_rate_max: 0.10
    engagement_min_sec: 60
```

Use these benchmarks to color-code report (green/yellow/red).
