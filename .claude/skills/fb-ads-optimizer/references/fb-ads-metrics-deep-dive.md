# Facebook Ads Metrics — Deep Dive

Every metric explained with action thresholds for VN digital product market.

## Core Performance Metrics

### ROAS (Return on Ad Spend)
- **Definition**: Revenue attributed / Ad spend
- **Formula**: Revenue / Spend
- **VN digital product targets**:
  - Good: 3.0x+
  - Acceptable: 2.0-3.0x (if LTV high)
  - Watch: 1.5-2.0x (action needed)
  - Kill: < 1.5x for 3+ days
- **Caveats**:
  - Use 7-day click attribution window minimum
  - Reconcile with SePay actual (FB inflates 10-20%)
  - Look at COHORT ROAS not just day-of-spend

### CPA (Cost Per Acquisition)
- **Definition**: Spend / Conversions
- **VN benchmarks for digital products**:
  - 200-500k product: CPA <200k good, >300k watch
  - 500k-1M product: CPA <350k good, >500k watch
  - 1M-3M product: CPA <700k good, >1.2M watch
- **Action thresholds**:
  - If CPA > 50% of AOV → unprofitable
  - If CPA > 100% of AOV → kill immediately

### CTR (Click-Through Rate)
- **Definition**: Clicks / Impressions
- **VN benchmarks**:
  - Good: 2%+
  - Average: 1-2%
  - Poor: 0.5-1%
  - Kill: < 0.5%
- **Note**: CTR is LEADING indicator. Low CTR → low conversions → high CPA → ROAS drop.

### CPM (Cost Per Mille)
- **Definition**: Cost per 1000 impressions
- **VN benchmarks**:
  - Cheap audience: 50-100k
  - Average: 100-180k
  - Expensive: 180-300k
  - Watch: > 300k (audience saturating or competitive)
- **Strategy**: High CPM ≠ bad if conversion follows. Watch CPA, not CPM in isolation.

### CPC (Cost Per Click)
- **Definition**: Spend / Clicks
- **VN benchmarks**:
  - Good: < 8k
  - Average: 8-15k
  - Poor: 15-25k
  - Kill: > 25k (creative not engaging)

### Frequency
- **Definition**: Impressions / Reach
- **Healthy**: 1.5-2.5
- **Warning**: 3.0+
- **Saturation**: 4.0+
- **Action**: At 3+, either refresh creative OR expand audience

### Engagement Rate
- **Definition**: (Likes + Comments + Shares) / Impressions
- **Good**: 5%+
- **Average**: 2-5%
- **Poor**: < 1%

---

## Quality Signals

### Quality Ranking
FB rates your ad's quality vs others in the auction.
- **Above average**: Top 35%
- **Average**: 35-65%
- **Below average**: Bottom 35%

If "Below average", FB throttles your delivery and increases CPM.

### Engagement Ranking
Same scale, measures engagement vs competitors.

### Conversion Rate Ranking
Same scale, measures conversion vs competitors.

**Action if 1+ rankings "Below average"**:
1. Refresh creative
2. Test new audience
3. If all 3 below → kill ad entirely

---

## Attribution Settings

### Click attribution window
- 1-day click: most strict
- 7-day click: standard (recommended for most)
- 28-day click: long consideration

### View-through attribution
- 1-day view: standard option
- Counts viewers who saw ad but didn't click, then converted later

**Setting recommendation for VN digital products**:
- 7-day click + 1-day view
- This captures most accurate attribution without over-counting

---

## Funnel Metrics (TOFU → BOFU)

### Top-of-funnel
- **Impressions**: How many saw ad
- **Reach**: How many unique people
- **CTR**: How compelling is creative

### Middle-of-funnel
- **Link clicks**: Real interest
- **Landing page views**: They actually arrived
- **Cost per LP view**: Quality of click

### Bottom-of-funnel
- **Add to cart**: Real intent
- **Initiate checkout**: Started buying
- **Purchase**: Converted

### Drop-off ratios (healthy)
- Impressions → Clicks: 2%+
- Clicks → LP views: 80%+ (else technical issue)
- LP views → ATC/IC: 5-15%
- ATC → Purchase: 30%+

---

## Day-Parting Metrics

Look at performance by hour:

### VN ad performance peaks
- **Morning**: 7-9 AM (commute, breakfast)
- **Lunch**: 12-1 PM (break browsing)
- **Evening**: 7-10 PM (after work)
- **Late night**: 10 PM-12 AM (impulse buying time)

### Days of week
- **Weekdays vs Weekend**: VN E-commerce tends to peak weekends
- **Mondays**: lowest engagement
- **Thursdays-Sundays**: highest

Use FB Ads Manager → Breakdown by Time of Day / Day of Week.

---

## Cohort Metrics

### LTV (Lifetime Value)
- For one-time products: LTV = order value
- For subscriptions/repeat: LTV = average orders × frequency × time

### CAC (Customer Acquisition Cost)
- = CPA effectively
- Includes ad cost + overhead allocated

### LTV:CAC Ratio
- **Target**: 3:1 or higher
- **Acceptable**: 2:1-3:1
- **Unprofitable**: < 1.5:1

### Payback period
- Time to recover CAC from customer revenue
- Target: < 90 days for digital products

---

## Diagnostic Combinations

### Pattern: High CTR + Low Conversion
- Ad attracts clicks but landing page fails
- **Action**: Improve landing page (matches ad promise?)

### Pattern: Low CTR + High Conversion
- Ad doesn't get clicks but those who click convert well
- **Action**: Test new creatives to maintain conversion rate

### Pattern: High CTR + High Conversion = SCALE
- Magic combination, scale aggressively (+30-50% budget/day)

### Pattern: Low CTR + Low Conversion = KILL
- Audience-message mismatch
- **Action**: Pause, test new angle entirely

### Pattern: Spend up, ROAS stable
- Healthy scaling
- **Action**: Continue +20% budget per day

### Pattern: Spend up, ROAS down
- Scaling too fast OR audience saturating
- **Action**: Slow scale (+10%/day) OR expand audience

### Pattern: Spend stable, ROAS rising
- Creative still strong, audience finding more buyers
- **Action**: Try +30% scale, watch for breaking

### Pattern: Spend stable, ROAS dropping
- Creative fatigue
- **Action**: Refresh creative within 7 days

---

## Reading FB Ads Manager Reports

### Recommended view setup

**Daily review columns**:
- Campaign / Ad Set / Ad name
- Status
- Spend (today, last 3 days)
- Impressions
- CTR
- CPC
- Conversions (purchase event)
- CPA
- ROAS
- Frequency
- Quality ranking
- Engagement ranking

**Weekly review columns**:
- All daily + 
- Conversion rate (per ad set)
- Cost per landing page view
- Add to cart count
- LTV (if integrated with CRM)

---

## Action Thresholds Cheat Sheet

```
MODEL: 699K Digital Product, target ROAS 3.0x

ROAS:
  > 3.9x → SCALE +30%
  3.0-3.9x → CONTINUE
  2.0-3.0x → WATCH (refresh creative soon)
  1.5-2.0x → ACTION NEEDED (test, refresh, audience)
  < 1.5x for 3 days → KILL

CTR:
  > 2.5% → strong, keep
  1.5-2.5% → average, watch
  0.8-1.5% → refresh creative
  < 0.8% → kill (after 100k impressions minimum)

CPA:
  < 250k → great
  250-350k → acceptable
  350-500k → watch
  > 500k → action needed

FREQUENCY:
  < 2 → fresh
  2-3 → healthy
  3-4 → fatigue warning
  > 4 → kill or refresh

QUALITY RANKINGS:
  All Above Average → great
  Mixed → fine
  Below Average × 2+ → refresh or kill
```

---

## Common Misinterpretations

### "FB ROAS = actual ROAS"
- FB attributes generously
- Real ROAS often 60-80% of FB-reported
- Always cross-reference with SePay/actual revenue

### "Low CPC = good"
- Cheap clicks ≠ qualified clicks
- Watch CPA and ROAS, not CPC

### "High impressions = working"
- Impressions are cheap to get
- Without conversions, impressions = waste

### "Quality ranking trumps everything"
- Important but not absolute
- Some "below average" ads still convert (just expensive)
- Use quality as TIE-BREAKER, not primary metric
