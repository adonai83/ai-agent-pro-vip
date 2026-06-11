---
name: ga4-integration
description: "Read GA4 data (v1: manual CSV, v2: Data API) to analyze sessions, conversions, funnel drop-off, attribution"
version: 1.0.0
category: analytics
tags: [ga4, analytics, conversions, funnel, attribution]
---

# GA4 Integration Skill

## When to Use This Skill

Activate when:
- Need to understand traffic source performance
- Diagnosing funnel drop-off
- Calculating true conversion rates
- Comparing channels (FB vs TikTok vs organic vs email)
- Building attribution models
- Monthly/weekly performance reports

## Implementation: v1 (Manual CSV) vs v2 (API)

### v1.0 — Manual CSV Import (Current, Ship-Ready)

User exports CSV from GA4 dashboard, pastes into agent:

```
[GA4 ACQUISITION DATA]
Date,Source,Medium,Sessions,New Users,Engagement Rate,Conversions,Revenue
2026-05-15,facebook,paid,1230,890,42%,18,12582000
2026-05-15,tiktok,paid,890,712,38%,9,6291000
2026-05-15,google,organic,450,320,55%,12,8392000
...
[/GA4 ACQUISITION DATA]
```

Agent parses, analyzes, recommends.

### v2.0 — Direct API (Roadmap, ~3 months)

- OAuth flow with Google Cloud Console
- GA4 Data API queries
- Scheduled daily pulls
- Cached in Google Sheet for historical analysis

For v2, requires:
- GCP project + GA4 Data API enabled
- Service account or OAuth credentials
- Apps Script or Vercel function for scheduling

## GA4 Reports That Matter

### 1. Acquisition Report (Daily)
- Sessions by source/medium
- New users vs returning
- Engagement rate (% sessions > 10 sec or 2+ pageviews)
- Conversions by source

### 2. Funnel Exploration
Default e-commerce funnel:
```
Landing page view (100%)
    ↓
Product/Sales page view
    ↓
Add to cart / Begin checkout
    ↓
Payment info entered
    ↓
Purchase complete
```

For digital product launches:
```
Ad click → Landing
    ↓
Scroll past hero (50%+ of page)
    ↓
View pricing section
    ↓
Click "Buy" button
    ↓
Checkout page
    ↓
Payment success
```

### 3. Conversion Paths Report
- First-touch attribution: which channel introduced user
- Last-touch: which closed the sale
- Data-driven: GA4's ML model

For VN solopreneur, recommend **last-touch** for simplicity. Switch to data-driven when 30+ conversions/month.

### 4. Cohort Analysis
- Day 0 cohort retention (% who return)
- Day 7, 30 retention
- LTV by acquisition channel

## Reference Files

- `references/ga4-export-instructions.md` — Step-by-step CSV export from GA4 UI
- `references/funnel-events-setup.md` — Required GA4 events for proper funnel tracking
- `references/attribution-models-explained.md` — When to use which model

## Best Practices

1. **Set up conversion events FIRST**: Without proper events, GA4 data is useless. Required events:
   - `page_view` (auto)
   - `scroll` (auto with enhanced measurement)
   - `view_item` (sales page view)
   - `begin_checkout` (clicks checkout button)
   - `purchase` (payment success page)

2. **Use UTM tags religiously**: Every ad must have UTM source/medium/campaign. Without UTMs, GA4 can't attribute.

3. **Define 1 primary conversion**: Don't dilute with 5 conversions of different importance. Pick 1 (usually `purchase`) and optimize for it.

4. **Compare weekly, not daily**: Daily data is noisy. Weekly trends are signal.

5. **Account for VN time zone**: Set GA4 property timezone to "Asia/Ho_Chi_Minh" or reports will be off by 12 hours.

6. **GA4 vs SePay reconciliation**: GA4 may show fewer purchases than SePay (due to ad blockers, GA4 sampling). Always reconcile with SePay revenue as source of truth.

## Output Format

### Daily Acquisition Snapshot

```markdown
# GA4 Daily Snapshot — [Date]

## Top-Line Metrics
- Total sessions: [X]
- New users: [X]
- Conversions: [X]
- Revenue (GA4-attributed): [X VND]
- Discrepancy with SePay: [%]

## By Source

| Source | Sessions | Conv | CR | Revenue | RPV |
|--------|----------|------|-----|---------|-----|
| facebook/paid | 1230 | 18 | 1.46% | 12.5tr | 10,150đ |
| tiktok/paid | 890 | 9 | 1.01% | 6.2tr | 7,070đ |
| google/organic | 450 | 12 | 2.67% | 8.3tr | 18,650đ |

**Insight**: Google organic has highest conversion rate + RPV. Investigate SEO opportunity.

## Funnel Drop-Off

```
Landing page: 2,570 (100%)
    ↓ -52% drop
Sales page view: 1,234 (48%)
    ↓ -36% drop
Pricing section view: 790 (31%)
    ↓ -29% drop
Begin checkout: 561 (22%)
    ↓ -19% drop
Purchase: 454 (18%)
```

**Bottleneck**: Landing → Sales page (-52%). Hypothesis: CTA above fold not compelling enough.

## Recommended Actions
1. Test new CTA on landing page (current bottleneck)
2. Investigate why Google organic converts 2.6x better — replicate landing experience
3. Reconcile with SePay: GA4 shows 39 purchases, SePay shows 42 — 7% loss (acceptable)
```

### Weekly Performance Report

```markdown
# GA4 Weekly Report — Week of [Date]

## Week-over-Week
| Metric | Last week | This week | Change |
|--------|-----------|-----------|--------|
| Sessions | 17,234 | 19,872 | +15% |
| Conversions | 245 | 312 | +27% |
| CVR | 1.42% | 1.57% | +0.15pp |
| Revenue | 152tr | 195tr | +28% |

## Channel Performance Trend
[chart placeholder or table]

## Funnel Trend
[show drop-off rate change WoW for each step]

## Key Insights
1. [insight with supporting data]
2. [insight]
3. [insight]

## Next Week Focus
- [action 1]
- [action 2]
```

### Monthly Attribution Report

```markdown
# Monthly Attribution Analysis — [Month]

## Attribution Models Comparison

| Channel | Last-touch revenue | First-touch revenue | Data-driven |
|---------|---------------------|----------------------|--------------|
| FB Ads | 450tr | 280tr | 360tr |
| TikTok Ads | 320tr | 410tr | 365tr |
| Google organic | 180tr | 120tr | 145tr |
| Email | 95tr | 35tr | 65tr |

## Insight
- TikTok actually introduces customers (first-touch high)
- FB closes them (last-touch high)
- Don't pause TikTok just because last-touch ROAS lower

## LTV by Channel
[Table: customer lifetime value by first-touch channel]
```

## Vietnamese Market Considerations

### GA4 setup for VN
- Property timezone: "Asia/Ho_Chi_Minh"
- Currency: VND (set in property settings)
- Country: Vietnam
- Language: Vietnamese in GA4 UI optional (em can read English)

### Common VN tracking pitfalls
- Multiple Vietnamese banks redirect on checkout — GA4 may lose session
- Zalo browser strips UTM params sometimes
- Mobile ad blockers more common than Western (verify with raw SePay vs GA4)

## Integration Notes

Outputs feed to:
- `fb-ads-optimizer` — true ROAS calculation
- `tiktok-ads-optimizer` — same
- `clarity-heatmap` — funnel section drop-off (GA4 says where, Clarity says why)
- `revenue-report` — attribution model for reports
- `optimization-advisor` — funnel weak points
