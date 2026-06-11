---
name: fb-ads-optimizer
description: "Analyze Facebook Ads performance, recommend kill/scale/test actions, generate creative briefs based on data"
version: 1.0.0
category: ads
tags: [facebook-ads, optimization, roas, creative, scaling]
---

# Facebook Ads Optimizer Skill

## When to Use This Skill

Activate when:
- Reviewing daily/weekly FB Ads performance
- Deciding which ads to kill/scale
- Diagnosing ROAS decline
- Generating new creative ideas based on winners
- Audience saturation analysis
- Budget reallocation

## Input Format (v1.0 Manual CSV)

User exports from FB Ads Manager → Reports → Customize columns → Export CSV.

```
[FB ADS DATA]
Campaign,Ad Set,Ad Name,Status,Spend,Impressions,Clicks,CTR,CPC,Conversions,CPA,ROAS,Frequency
Campaign 1,Lookalike 1%,Ad #1 "Pain Hook",Active,500000,18000,504,2.8%,992,15,33333,4.2,1.8
Campaign 1,Lookalike 1%,Ad #2 "Founder Story",Active,380000,16000,336,2.1%,1131,12,31667,3.5,2.1
Campaign 1,Interest Marketing,Ad #5 "Comparison",Active,290000,42000,294,0.7%,986,2,145000,0.8,1.4
...
[/FB ADS DATA]
```

## Key Metrics + Thresholds

### Performance Metrics
- **ROAS** (Return on Ad Spend): Revenue / Spend
  - Target: 3.0x+
  - Acceptable: 2.0-3.0x (depends on AOV + LTV)
  - Kill threshold: < 1.5x after 3 days

- **CTR** (Click-Through Rate): Clicks / Impressions
  - Target: 2%+
  - Acceptable: 1-2%
  - Kill: < 0.8%

- **CPA** (Cost Per Acquisition): Spend / Conversions
  - Target: < 30% of AOV
  - Kill: > 50% of AOV

- **Frequency**: Impressions / Reach
  - Healthy: 1.5-2.5
  - Saturation: 3.0+ → refresh audience or creative

### Quality Signals
- Quality ranking (FB metric): Above average
- Engagement ranking: Above average
- Conversion ranking: Above average

## Optimization Decision Framework

```
For each ad:

If ROAS > target × 1.3 (e.g., 3.9x+ when target is 3x):
    → SCALE: increase budget +20-30%/day
    → DUPLICATE: clone with variation

If ROAS = target × 0.7 to 1.3 (e.g., 2.1-3.9x):
    → MAINTAIN: keep running
    → TEST: minor variation

If ROAS < target × 0.7 but > kill threshold:
    → DIAGNOSE: is it audience or creative?
    → REFRESH if frequency > 3 OR creative tired
    → AUDIENCE TEST if frequency low but performance bad

If ROAS < kill threshold for 3+ days with significant spend:
    → KILL: pause ad
    → ANALYZE: what did it teach us?
```

## Reference Files

- `references/fb-ads-metrics-deep-dive.md` — All metrics explained with action thresholds
- `references/creative-fatigue-detection.md` — How to spot dying creatives early
- `references/audience-strategy-playbook.md` — Lookalike, interest, custom audience tactics
- `references/scaling-frameworks.md` — Horizontal vs vertical scaling, $100/day method

## Best Practices

1. **Wait for statistical significance**: Don't judge ads on < 100 clicks or < 50k impressions.

2. **3-day rule**: Give new ads 3 days before judgment. CTR and CPA fluctuate first 24-48h.

3. **Single variable testing**: Change ONE thing per test (headline OR image OR audience, not all).

4. **Watch frequency**: Frequency > 3 = audience saturation. Refresh creative or expand audience.

5. **Quality ranking matters**: If all 3 rankings "below average", FB throttles delivery. Fix creative or kill.

6. **Don't kill on Day 1**: 60% of ads improve after FB optimization phase (Day 3-5).

7. **Account for delayed attribution**: Some buyers research 7-14 days. Use 7-day click attribution window.

## Output Format

### Daily Optimization Report

```markdown
# FB Ads Daily Optimization — [Date]

## Account Summary (Yesterday)
- Total spend: 3,200,000đ
- Total revenue: 8,640,000đ (FB-attributed)
- Blended ROAS: 2.7x (target 3.0x — slightly below)
- Total conversions: 18

## By Campaign

### Campaign 1: Cold Acquisition (Spend 2.1tr, ROAS 2.4x)

#### Winners 🟢
| Ad | Spend | ROAS | CTR | Action |
|----|-------|------|-----|--------|
| Ad #1 "Pain Hook" | 500k | 4.2x | 2.8% | **Scale +30%** → 650k/day |
| Ad #2 "Founder Story" | 380k | 3.5x | 2.1% | **Continue + duplicate** |

#### Losers 🔴
| Ad | Spend | ROAS | Issue | Action |
|----|-------|------|-------|--------|
| Ad #5 "Comparison" | 290k | 0.8x | Low CTR 0.7% | **Kill today** |
| Ad #7 "Generic Promise" | 410k | 1.4x | Frequency 4.2 | **Refresh creative** |

### Campaign 2: Retargeting (Spend 1.1tr, ROAS 3.8x)
[similar breakdown]

## Audience Performance

| Audience | Spend | ROAS | Frequency | Notes |
|----------|-------|------|-----------|-------|
| Lookalike 1% (engagers) | 1,200k | 4.1x | 2.3 | **Healthy** |
| Lookalike 3% | 800k | 2.6x | 3.4 | **Saturating** — expand |
| Interest: Marketing | 600k | 1.8x | 1.8 | **Underperforming** — try new angle |

## Creative Patterns That Won This Week
1. **Founder face-to-camera**: 35% higher CTR than faceless
2. **Specific numbers in hook**: "8 tiếng/ngày" beats "rất nhiều thời gian"
3. **Comparison hook** ("vs NCT/Maya"): Strong in retargeting, weak in cold

## Creative Patterns That Lost
1. Generic stock photos
2. Long English copy in caption
3. Aggressive countdown timers
4. Hashtag spam in caption

## Tomorrow's Action List
1. 🔴 PAUSE Ad #5 (kill confirmed — 3 days ROAS 0.8x)
2. 🟢 SCALE Ad #1 budget +30%
3. 🟢 DUPLICATE Ad #1 with 3 hook variations (see creative brief)
4. 🟡 REFRESH Ad #7 — new image, same copy
5. 🟡 EXPAND Lookalike 1% → 1-2% to fight saturation

## Creative Brief for 3 New Ads (Duplicate of Ad #1)

### Variation 1: Different hook
- **Hook**: "Anh đang stuck ở doanh thu 50tr/tháng?"
- **Body**: [winning Ad #1 body, unchanged]
- **CTA**: "Xem cách 7 AI agent thay đổi situation"

### Variation 2: Different pain frame
- **Hook**: "Burn out vì làm việc của 5 người mà không đủ tiền thuê?"
- **Body**: [adapted]
- **CTA**: [same]

### Variation 3: Founder cred angle
- **Hook**: "12 tháng trước em cũng stuck. Đây là cách em scale 7x"
- **Body**: [story-driven adaptation]
- **CTA**: [same]

## Forecast (Next 7 Days)

If actions implemented:
- Spend: ~25-28tr (current pace)
- Expected revenue: ~80-95tr (ROAS 3.2-3.4x)
- Net profit (after ad spend + 12% overhead): ~50-65tr
```

### Weekly Strategy Review

```markdown
# FB Ads Weekly Strategy — Week of [Date]

## WoW Performance
[Comparison table]

## Audience Strategy Review

### Performing audiences
1. Lookalike 1% engagers — keep + expand to 2%
2. Custom audience: email list — high ROAS, low volume

### Tired audiences
1. Lookalike 3% — saturated, retire for 30 days
2. Interest: "marketing" — fatigue showing

### Audiences to test next week
1. Lookalike 1% of purchasers (when we have 100+ purchases)
2. Custom audience: video viewers 75% of Founder Video
3. Interest stack: "small business" AND "online course"

## Creative Strategy

### Winning patterns (continue)
1. Founder face-to-camera
2. Specific numbers
3. Vietnamese voice-over

### Losing patterns (stop)
1. Stock photos
2. Generic promises
3. Translated English ads

### New creative angles to test
1. Customer transformation story (UGC if possible)
2. "Day in the life" vlog-style
3. Before/after split-screen

## Budget Recommendation Next Week
- Total: 30tr (up from 25tr)
- Allocation:
  - Cold acquisition: 20tr (67%)
  - Retargeting: 7tr (23%)
  - Engagement (warming up): 3tr (10%)
```

## Vietnamese Market Considerations

### FB Ads benchmarks for VN digital product 500k-1M

| Metric | Good | Average | Poor |
|--------|------|---------|------|
| CPM | <100k | 100-180k | >200k |
| CTR | 2%+ | 1-2% | <1% |
| CPC | <8k | 8-15k | >15k |
| CPA | <300k | 300-450k | >500k |
| ROAS | 3.5x+ | 2.5-3.5x | <2x |

### VN-specific tactics that work
- Vietnamese voice-over (vs translated EN)
- Founder face in first 3 seconds
- Specific tax-relevant numbers (in tr/triệu not $)
- Family/community framing
- Specific VN city/region targeting

### VN-specific tactics that fail
- Western direct-response hard sell
- English-only copy
- Countdown timers (feel scammy in VN)
- Multiple emoji headers
- Stock photos of Western people

## Integration Notes

Inputs from:
- FB Ads Manager export (manual CSV)
- `ga4-integration` — true conversion data
- `clarity-heatmap` — landing page friction context
- `brand-voice` — creative voice rules

Outputs to:
- `ads-creative-generator` — winning patterns inform new creative
- Marketing budget recommendations
- Cross-platform comparison with `tiktok-ads-optimizer`
