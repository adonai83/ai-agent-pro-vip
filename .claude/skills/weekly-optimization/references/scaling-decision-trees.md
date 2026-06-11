# Scaling Decision Trees

Decision frameworks for when to scale, kill, or refresh ads based on weekly data.

## Master Decision Tree

```
Ad performance (7-day data)
   ↓
Has statistical significance? (>100 clicks OR >50K impressions)
   ├── NO → Wait more data, monitor
   └── YES ↓

ROAS vs target?
   ├── > target × 1.3 (40% above) → Strong winner — SCALE
   ├── target × 0.7 to 1.3 (within band) → Continue — MONITOR
   ├── target × 0.5 to 0.7 (underperforming) → Diagnose — REFRESH
   └── < target × 0.5 (failing) → Kill candidate — KILL after check
```

## Detailed Decision Logic

### SCALE Decision

**ALL conditions must be true**:
- ROAS > target × 1.3 for **3+ consecutive days**
- CPA < target × 0.8 (20% better)
- Frequency < 2.5 (not saturating)
- Quality ranking ≥ Average
- Audience size > 500k people
- Have backup creatives ready

**Action**:
- +30% budget per day (max)
- Or duplicate ad set, run parallel

**Why +30%**:
- FB algo can handle +20-30% without resetting
- Larger jumps trigger learning reset (performance drops 30-50%)

### SCALE AGGRESSIVELY Decision

If ROAS > target × 2 (e.g., 5x when target is 2.5x):
- +50% budget per day
- Add LAL audiences
- Increase by both budget AND audience expansion

### CONTINUE Decision (Default)

If ROAS within band:
- No action
- Monitor for trend (declining = refresh soon)
- Wait at least 7 days more before deciding

### REFRESH Decision

**Conditions** (any 2+):
- Frequency > 3
- CTR dropped 30%+ from peak
- Same audience seen ad 5+ times
- Day 14+ on FB or Day 7+ on TikTok
- "Below Average" on 1 quality ranking

**Action**:
1. Keep audience
2. Generate 5 new creative variations (Ads Agent /agent-ad-creative)
3. Launch new creatives in same ad set
4. Pause old creatives after 3 days

**Don't**:
- Change targeting AND creative simultaneously
- Make multiple changes at once

### KILL Decision

**Conditions** (any):
- 0 purchases after 1M+ spent
- ROAS < target × 0.5 for 3+ days
- CTR < 1% for 3+ days
- "Below Average" on 2+ quality rankings
- Account-level issue (policy warning)

**Action**:
- Pause ad
- Document learning (what didn't work)
- Don't relaunch same creative — try different angle

### KILL CAMPAIGN Decision

**Conditions** (any):
- Daily spend > 500K with 0 conversions for 5+ days
- All ads in campaign failing
- Account got policy warning
- Site / payment processor broken (check first!)

**Action**:
- Pause entire campaign
- Investigate root cause
- Only restart after fix verified

## Tier-Adjusted Decisions

### For Low-Ticket Products (200-500K)
- Decisions faster (data accumulates quickly)
- Scale threshold: ROAS > 1.2x × 3 days (lower margin)
- Kill threshold: 0 purchases after 200K spend

### For Mid-Ticket (500K-1M) ⭐
- Standard thresholds apply
- Most common case

### For High-Ticket (1M-3M)
- Decisions slower (longer consideration)
- Scale threshold: ROAS > 1.5x × 5 days
- Kill threshold: 0 purchases after 3M spend (higher patience)

### For Premium (3M+)
- Very slow decisions
- Scale threshold: ROAS > 1.2x × 14 days
- Kill threshold: 0 conversions after 10M spend

## Audience Saturation Detection

Before scaling, check if audience saturated:

```
Frequency analysis:
- < 1.5: Fresh, scale safely
- 1.5-2.5: Healthy, can scale
- 2.5-3.5: Watch, scale cautiously
- > 3.5: Saturated, DON'T scale (refresh or expand)
```

### Expansion paths when saturated

Instead of scaling budget:

1. **Expand lookalike**: 1% → 2% → 5%
2. **Add new audience**: New interest stack
3. **Open broader audience**: Remove some restrictions
4. **Add new geography**: Different cities/regions

## Creative Fatigue Detection

Even if audience fresh, creative may fatigue:

### Signs
- CTR declining 20%+ over 7 days
- VTR (TikTok) declining
- Engagement rate dropping
- Comments going off-topic / negative

### Refresh strategy
1. **Same angle, new visual** (test first)
2. **Same visual, new hook** (if visual still works)
3. **Both new** (full refresh)
4. **Pause, rest 30 days, re-launch** (audience "forgets")

## Multi-Variable Analysis

Scaling isn't just one metric. Combine:

```
Decision = f(ROAS, CPA, Frequency, CTR_trend, Quality_ranking, Audience_size)

If ROAS_high AND CPA_low AND Frequency_low AND CTR_stable:
    → STRONG SCALE
Elif ROAS_high BUT Frequency_high:
    → AUDIENCE EXPANSION (not budget scale)
Elif ROAS_high BUT CTR_declining:
    → REFRESH CREATIVE (saturation imminent)
Elif ROAS_low AND CPA_high:
    → KILL or REFRESH (depending on time)
```

## Decision Cadence

### Daily
- Quick scan: any URGENT issues?
- Don't make major decisions on 1-day data

### Weekly
- Main decision day
- 7-day aggregation reliable
- Time to scale / kill

### Bi-weekly
- Decisions on slow-trend signals
- Audience saturation review

### Monthly
- Strategic shifts
- Channel mix decisions
- Budget allocation

## Approval Workflow

Before executing scaling decisions:

```
Em proposed decisions:

🟢 SCALE +30%: Ad #1 (ROAS 4.2x, freq 1.6)
   Impact: +1.5M revenue/week, +700K profit
   Risk: Low (fresh audience)

🔴 KILL: Ad #5 (ROAS 0.6x, 4 days)
   Impact: Save 1.4M wasted spend
   Risk: None

🟡 REFRESH: Ad #7 (freq 4.2, fatigue)
   Impact: Restore performance
   Risk: New creative may underperform

🟢 TEST: New LAL 1% purchasers
   Impact: Potential 20% volume boost
   Budget: 200K/day × 7 days = 1.4M

Total impact estimate:
- Spend: -1.4M (kill) + 1.4M (test) + 700K (scale) = +700K net spend
- Revenue: +1.5M (scale) + 0 (test, unknown) + 0 (kill) = +1.5M
- Net: +800K profit/week

Anh approve all? Or pick individually:
1. Scale only
2. Kill only
3. Approve all
4. Custom selection
```

## Common Scaling Mistakes

❌ Scaling too fast (>30%/day causes learning reset)
❌ Scaling on 1-3 day data (volatile)
❌ Ignoring frequency (scaling saturated audience)
❌ Not having backup creatives (refresh blocked)
❌ Multiple changes simultaneously (can't isolate cause)
❌ Killing too fast (before learning phase completes)
❌ Reactive scaling on positive day (not sustained pattern)

## Tracking Scaling History

For each decision, log:

```markdown
# Scaling Log: 2026-05-18

## Decision: Scale Ad #1
- Reason: ROAS 4.2x × 3 days, freq 1.6
- Action: +30% budget (200K → 260K)
- Expected: +1.5M revenue, ROAS may dip to 3.5x
- Approved by: anh
- Executed: 2026-05-18 14:30

## Follow-up (3 days later)
- Actual ROAS: 3.9x (better than expected)
- Actual revenue increase: +1.7M
- Continue or scale more? Continue current level, no further scale this week.
```

Build pattern library: which scaling worked, which didn't.

## Quarterly Calibration

Every quarter, review:
- Are scaling thresholds correct for your business?
- Has tier shifted (price changes)?
- Are seasonal patterns shifting?
- New competitors changing auction dynamics?

Adjust thresholds based on actual performance data.
