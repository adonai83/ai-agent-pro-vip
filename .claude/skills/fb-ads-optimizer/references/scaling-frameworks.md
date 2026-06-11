# FB Ads Scaling Frameworks

How to scale spend without breaking ROAS. From 1M/day → 10M/day → 100M/day.

## Scaling Stages

### Stage 1: Validation (Spend < 500k/day)
- Goal: Prove offer-audience-creative match
- Don't scale yet — gather data first
- Need: 30+ conversions before scaling

### Stage 2: Initial Scale (500k - 5M/day)
- Goal: Find scalable creative-audience combo
- Method: Vertical (budget) + Horizontal (audiences)

### Stage 3: Aggressive Scale (5M - 30M/day)
- Goal: Maximize profitable acquisition
- Method: Multiple winning audiences + creative pipeline

### Stage 4: Scale Plateau (30M+/day)
- Goal: Sustain efficiency at high spend
- Method: Diversify channels (not just FB)

---

## Vertical Scaling (Budget Increase)

### When to scale vertically
- Ad set has 3+ days at target ROAS
- Frequency healthy (< 2.5)
- Account-level ROAS healthy
- Have ad budget capacity

### How to scale safely

**Rule**: Don't increase >20% per day at first.

#### Day 1: 500k spend, ROAS 3.5x
- Increase 20% → Day 2: 600k

#### Day 2: 600k spend, ROAS 3.4x
- Still profitable, increase 20% → Day 3: 720k

#### Day 3: 720k spend, ROAS 3.3x
- Watch — ROAS dropping
- Hold or increase 10% → Day 4: 790k

#### Day 4: 790k spend, ROAS 3.0x
- At target threshold
- Hold spend, optimize creative

#### Day 5: If ROAS drops below 2.5x
- Reduce 30% → 550k
- Reset to find new baseline

### Why 20% limit?
- FB's algorithm needs time to re-optimize after spend change
- Larger jumps "reset" learning, performance drops
- Slow ramp = stable performance

### Faster ramp (advanced)
- Mature account, strong pixel data
- Can do 30-50% daily jumps
- More risk but faster scale

---

## Horizontal Scaling (Audience Expansion)

### When to scale horizontally
- Vertical scaling hits diminishing returns
- Want to acquire NEW customer types
- Audience saturating

### How

#### Expand lookalikes
- LAL 1% → LAL 2% → LAL 5%
- Each expansion = new audience pool
- Test simultaneously, scale winners

#### Add new interest stacks
- Layer different interests
- Geographic expansion (other VN cities)
- Demographic expansion (broader age)

#### Duplicate winning ad set, change one variable
- Same creative, new audience
- Same audience, different placement
- Same audience, different bid type

#### New campaign objectives
- Conversion campaign (current)
- + Video view campaign (top of funnel)
- + Engagement campaign (warming)

---

## The "$100/day Method" (Aggressive Scaling)

### Concept
Open new ad set every day with $100 budget, only let winners survive.

### Process

**Daily**:
1. Open 1 new ad set: $100/day, 1 audience, 1 creative
2. After 3 days, check performance
3. If ROAS > target, increase to $200
4. If ROAS doesn't recover by Day 5, kill

**Outcome**:
- After 30 days, you have many ad sets running
- Each tested with $300 total ($100 × 3 days)
- Winners survive and scale

### Math
- $30/month × 30 days = $900 testing budget
- Win rate: typically 20-30% (6-9 winning ad sets)
- Each winner scales to $500-1000/day
- Total scaled spend: $3000-9000/day

### Adapted for VN (smaller budget)
- 500k/day × 30 ad sets = 15M/month testing
- 8 winners × 1M/day each = 8M/day baseline scale

---

## Campaign Budget Optimization (CBO)

### What is CBO
- FB auto-distributes budget across ad sets within campaign
- You set campaign budget, FB picks winners

### When to use CBO
- 3+ ad sets in same campaign
- Want FB to optimize automatically
- Have enough conversions for algo to work

### When NOT to use CBO
- Single ad set (no benefit)
- Want manual control
- Testing isolated variables

### CBO + Scaling
- Scale at campaign level, not ad set
- FB redistributes to winning ad sets automatically
- Smoother scaling than ad-set-level

---

## Advantage+ Campaigns (Auto-Scaling)

### What is Advantage+
- FB's full-AI campaigns
- Minimal manual targeting
- FB chooses audience + creative variation

### When to use
- Mature account (300+ conversions/month)
- Want hands-off scaling
- Have multiple creative variations

### Performance
- Often outperforms manual campaigns at scale
- Best for established brands
- Not ideal for fresh accounts

---

## Scaling Pitfalls

### Pitfall 1: Scaling too fast
- Symptom: Increased budget 100%, ROAS dropped 50%
- Why: Learning phase reset, audience saturation
- Fix: Slower ramp (20% max/day)

### Pitfall 2: Scaling before validation
- Symptom: Spent 10M before confirming offer works
- Why: Eager, didn't wait for data
- Fix: 30+ conversions threshold before scale

### Pitfall 3: Not refreshing creative when scaling
- Symptom: Same creative across all audiences
- Why: Lazy
- Fix: Build creative pipeline for each audience type

### Pitfall 4: Ignoring frequency
- Symptom: ROAS dropping mysteriously at scale
- Why: Audience saturating
- Fix: Watch frequency, expand audience proactively

### Pitfall 5: Not tracking LTV
- Symptom: Day 1 ROAS dropping but actual long-term ROAS fine
- Why: Only looking at front-end
- Fix: Calculate true LTV ROAS, scale on that

### Pitfall 6: Same creative type for all audiences
- Symptom: Works for 1 audience, fails for others
- Why: Different audiences need different angles
- Fix: Tailor creatives to audience psychology

---

## Profit-Aware Scaling

### Calculate true profit per sale

```
Revenue per sale: 699k (AOV)
- Cost of goods: 50k (delivery, fees)
- Refund rate (7%): -49k
= Gross margin: 600k

ROAS target depends on this:
- ROAS 1.5x: Spend 466k, profit 134k (22%)
- ROAS 2.0x: Spend 350k, profit 250k (42%)
- ROAS 3.0x: Spend 233k, profit 367k (61%)
```

### Scale to maximum profit (not ROAS)

**Wrong**: Set ROAS target 3.0x, never scale beyond
**Right**: Calculate where profit-per-day maxes out

#### Example
| Daily Spend | ROAS | Conversions | Profit/day |
|-------------|------|-------------|------------|
| 1M | 4.0x | 14 | 5.6M |
| 2M | 3.5x | 25 | 8.5M |
| 5M | 3.0x | 50 | 15M |
| 10M | 2.5x | 100 | 25M ⭐ |
| 20M | 2.0x | 200 | 40M ⭐ |
| 50M | 1.5x | 250 | 25M (drop!) |

**Optimal scale point**: 20M/day (40M profit/day)
- Beyond that, ROAS drops faster than spend increases
- ROAS 1.5x looks scary but absolute profit highest at 20M

---

## Scaling Calendar (Recommended)

### Week 1: Foundation
- 500k-1M/day total spend
- 2-3 ad sets
- 5-10 creatives testing
- Goal: 50 conversions, find best combo

### Week 2: Validate
- 1-2M/day
- Lock 1-2 winning ad sets
- Scale vertically +20%/day
- Goal: 100 conversions, ROAS stable

### Week 3-4: Initial Scale
- 2-5M/day
- Add LAL audiences
- Refresh creatives weekly
- Goal: 300+ conversions, ROAS holds

### Week 5-8: Aggressive Scale
- 5-15M/day
- Multiple winning audiences
- Daily new creatives
- Goal: 1000+ conversions, ROAS sustains

### Week 9+: Mature Scale
- 15-30M+/day
- Full creative pipeline
- Multi-channel (add TikTok, etc.)
- Goal: Sustained profit at high spend

---

## Cross-Channel Scaling

When FB scaling plateaus:

### Add TikTok Ads
- Often lower CPA in VN
- Younger audience
- Complementary to FB

### Add Google Ads (Search)
- Catches branded search (warm intent)
- Higher LTV typically
- Slower scale but stable

### Add YouTube Ads
- Long-form video ads
- Lower competition than FB/TikTok
- Best for considered purchases

### Add Email + SMS
- Owned audience, no platform tax
- Highest ROAS typically (10-30x)
- Compounds with paid acquisition

---

## Reality Check: VN Market Limits

### Audience size matters
- VN total internet users: ~78M
- VN small business owners: ~5M
- Solopreneurs / freelancers: ~1M
- TAM for AI agent kit: ~200-500k people

### Math at scale
- Reach 50% of TAM: 100-250k people
- At 0.5% conversion: 500-1250 customers max
- Beyond this: diminishing returns

### Implication
- VN niche products cap around 100-500M VND/month FB ads
- Past that, need: expanded TAM (broader product), international, or new channels
- Plan accordingly — don't aim for $1M/day FB spend in pure VN niche
