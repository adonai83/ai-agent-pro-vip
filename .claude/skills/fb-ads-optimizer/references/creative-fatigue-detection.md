# Creative Fatigue Detection — FB Ads

How to spot dying creatives in 24-48 hours (before they bleed budget).

## What is Creative Fatigue?

When the same audience sees your ad too many times, they:
- Stop engaging (CTR drops)
- Get annoyed (negative feedback)
- Cost more to reach (CPM rises)
- Convert less (CPA rises)

Result: Same creative + same audience = diminishing returns.

## Fatigue Indicators (In Order of Onset)

### Indicator 1: Frequency Rising (Day 3-7)
- **Healthy**: Frequency 1.5-2.5
- **Warning**: Frequency 3.0+
- **Dying**: Frequency 4.0+

**Why**: Same people seeing ad multiple times = saturation in audience.

### Indicator 2: CTR Declining (Day 5-10)
- Compare to first 3 days of ad
- 20%+ decline → fatigue starting
- 40%+ decline → confirmed fatigue
- 60%+ decline → kill

**Example**:
- Day 1: CTR 2.5%
- Day 5: CTR 2.0% (20% decline — warning)
- Day 10: CTR 1.5% (40% decline — refresh)
- Day 14: CTR 1.0% (60% decline — kill)

### Indicator 3: CPM Rising (Day 7-14)
- FB auction cost rises when engagement drops
- 30%+ CPM increase → fatigue confirmed

### Indicator 4: CPA Rising (Day 7-14)
- ROAS drops as CPA rises
- Often last indicator to flip (lag)

### Indicator 5: Quality Ranking Drop (Day 10+)
- FB algorithm starts to throttle delivery
- "Below average" appearing = fatigue real

### Indicator 6: Negative Feedback Rising
- Hide ad, "I don't want to see this" clicks
- Look in Ads Manager → Negative feedback column
- Above 1% = serious fatigue

---

## Detection Workflow

### Daily check (1 min per ad)
For ads running 3+ days:

```
Today's CTR vs 3-day-ago CTR:
- Stable (within 10%) → continue
- Down 10-20% → watch
- Down 20-40% → refresh in 3 days
- Down 40%+ → kill or refresh now
```

### Weekly trend check (5 min)
Pull 14-day trend chart per ad:

```
Pattern A: CTR stable → No fatigue
Pattern B: CTR slowly declining → Refresh next week
Pattern C: CTR cliff drop → Fatigue confirmed, action now
Pattern D: CTR rising → Creative gaining traction (continue)
```

---

## Fatigue Refresh Strategies

### Strategy 1: Same audience, new creative
- Keep ad set + audience
- Create new ads with different angles
- Pause old, launch new
- **Use when**: audience is gold (low CPM, high LTV)

### Strategy 2: Same creative, new audience
- Keep top creatives
- Expand to new lookalike (e.g., 1% → 2%)
- **Use when**: creative is converting but audience saturating

### Strategy 3: Refresh BOTH
- New creative + new audience
- Treat as new campaign
- **Use when**: account-wide refresh, seasonal change

### Strategy 4: Restful pause
- Pause ad for 7-14 days
- Launch again with same creative
- Audience "forgets"
- **Use when**: limited creative budget, brand has long memory

---

## Refresh Cadence by Spend Level

### Low spend (<5M VND/month)
- Refresh every 14-21 days
- Audiences saturate slower

### Mid spend (5-30M VND/month)
- Refresh every 7-14 days
- Audiences saturate faster

### High spend (30M+ VND/month)
- Refresh every 3-7 days
- Constant rotation needed

### Very high spend (100M+ VND/month)
- Daily new creatives needed
- Build creative pipeline (5-10 new ads/week)

---

## Creative Refresh Brief (when fatigue detected)

### Step 1: Diagnose what's working in current creative
Even fatigued creatives have lessons:
- Which hook variation got most clicks?
- Which audience converted best?
- Which CTA performed?

### Step 2: Variation matrix
Build 5 variations changing ONE thing:

| Variation | Hook | Visual | Body | CTA |
|-----------|------|--------|------|-----|
| V1 (control) | Original | Original | Original | Original |
| V2 (new hook) | Different angle | Same | Same | Same |
| V3 (new visual) | Same | Different | Same | Same |
| V4 (new body) | Same | Same | Different | Same |
| V5 (new CTA) | Same | Same | Same | Different |

This isolates which variable matters.

### Step 3: Launch + budget
- $20-30/day per variation for 3-5 days
- Total: 5 variations × 25 × 5 days = $625
- Adjust based on budget

### Step 4: After 5 days
- Kill bottom 2 (always)
- Scale top 1-2 with +50% budget
- Or feed top 1 into existing successful ad set

---

## Specific Fatigue Patterns

### Pattern 1: "Slow burn" fatigue
- CTR declines 5-10% per week
- Frequency rises slowly
- **Action**: Refresh every 14 days proactively

### Pattern 2: "Cliff drop" fatigue
- CTR healthy Day 1-10, sudden drop Day 11
- Often after FB optimization phase ends
- **Action**: Watch Day 10-15 closely, ready to refresh

### Pattern 3: "Weekend fatigue"
- Friday-Sunday performance drops
- VN-specific: Tet, holidays
- **Action**: Lower budget weekends, ramp up Monday

### Pattern 4: "Competitor entry fatigue"
- Sudden CPM rise + CTR drop
- Check Ad Library — competitor launched similar ads
- **Action**: Differentiate creative angle quickly

### Pattern 5: "Audience exhaustion"
- All ads in same ad set fatiguing simultaneously
- Audience saturated, not creative-specific
- **Action**: Expand audience (broader lookalike, new interests)

---

## Tracking Fatigue Over Time

### Per-creative dashboard

```markdown
## Creative: "Pain Hook v1"

### Performance over time
| Day | CTR | CPC | CPA | ROAS | Frequency |
|-----|-----|-----|-----|------|-----------|
| 1 | 2.8% | 8k | 250k | 3.5x | 1.2 |
| 3 | 2.5% | 9k | 240k | 3.6x | 1.6 |
| 7 | 2.2% | 10k | 260k | 3.4x | 2.4 |
| 10 | 1.8% | 13k | 290k | 3.0x | 2.9 |
| 14 | 1.4% | 17k | 340k | 2.5x | 3.5 |

### Fatigue verdict: CONFIRMED (Day 10)
### Action: Refresh by Day 14 (next planned creative drop)
### Lesson: Pain hook angle resonates — keep for new variations
```

---

## Predictive Fatigue (Advanced)

### Use FB's Audience Saturation insights
- Ads Manager → Insights → Audience saturation
- Shows % of audience reached by ad
- Above 60% = saturation warning
- Above 80% = critical

### Use frequency cap (when scaling)
- Ad Set level → Optimization → Frequency cap
- Set: max 3-4 impressions per person per 7 days
- Prevents over-exposure

### Use exclusion audiences
- Exclude existing customers from acquisition campaigns
- Exclude recent visitors (if running prospecting)
- Reduces wasteful impressions

---

## Action Decision Tree

```
Is CTR down 20%+ from peak?
├── NO → Continue, monitor
└── YES
    ├── Is ROAS still healthy?
    │   ├── YES → Watch closely, prepare refresh
    │   └── NO → Refresh in 3 days
    │
    ├── Has it been < 7 days?
    │   ├── YES → Wait, FB optimization phase
    │   └── NO → Confirmed fatigue
    │
    ├── Is this the only ad in ad set?
    │   ├── YES → Don't kill, refresh creative
    │   └── NO → Can pause this one, others continue
    │
    └── Is creative tied to launch promo?
        ├── YES → Maybe keep + add new creatives
        └── NO → Refresh freely
```

---

## Building a Creative Pipeline

To avoid fatigue panic, maintain a pipeline:

### Active layer (running now)
- 5-10 ads currently running
- Mix of: 3 top performers + 5 variations testing

### Test layer (ready to launch)
- 5-10 new creatives ready
- Briefed last week, produced this week

### Idea layer (in development)
- 10-20 creative briefs in progress
- Based on insights from active layer

### Archive
- All past creatives
- Reference for what worked/didn't

### Cadence
- Weekly: brief 5 new creatives
- Weekly: produce 5 new creatives
- Weekly: kill 2-3 fatigued, launch 2-3 new
- Result: never running out of fresh content
