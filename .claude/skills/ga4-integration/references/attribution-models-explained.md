# Attribution Models Explained

When to use which model. Critical for understanding which ad channels actually drive growth vs which "steal credit".

## The 5 Attribution Models in GA4

### 1. Last Click (Last User-Initiated Touchpoint)
- **How it works**: 100% credit to the last channel user clicked before converting
- **Example**: User sees FB ad → searches Google → clicks Google ad → buys → Google gets 100% credit
- **Strengths**: Simple, clear, easy to optimize against
- **Weaknesses**: Ignores upper-funnel channels that introduced the user
- **Use when**: Simple business, short purchase cycles, single dominant channel

### 2. First Click (First User-Initiated Touchpoint)
- **How it works**: 100% credit to the first channel user clicked
- **Example**: Same as above → FB gets 100% credit
- **Strengths**: Identifies what introduces new customers
- **Weaknesses**: Ignores closing channels
- **Use when**: Brand awareness focus, identifying top-of-funnel performers

### 3. Linear
- **How it works**: Equal credit to ALL touchpoints
- **Example**: FB → Google → Email → Purchase → each gets 33%
- **Strengths**: Acknowledges full journey
- **Weaknesses**: Treats unequal touches as equal
- **Use when**: Long purchase cycles, multi-channel campaigns

### 4. Position-based (40/20/40)
- **How it works**: 40% first touch + 40% last touch + 20% split among middle
- **Example**: FB (40%) → Google (10%) → Email (10%) → Direct (40%)
- **Strengths**: Honors first AND last touch
- **Weaknesses**: Arbitrary split rules
- **Use when**: Want to credit both intro + close channels

### 5. Data-Driven (GA4's ML model — RECOMMENDED for mature accounts)
- **How it works**: Machine learning analyzes patterns, assigns credit based on actual impact
- **Strengths**: Most accurate, evidence-based
- **Weaknesses**: Black box (can't explain why), requires 300+ conversions/30 days
- **Use when**: Mature account with sufficient conversion volume

---

## Decision Framework

### Use Last Click when:
- Just starting out (<50 conversions/month)
- Single dominant channel (e.g., 80% from FB)
- Quick decision cycles (impulse buys)
- Simple ad mix

### Use First Click when:
- Building brand awareness
- Want to identify intro channels
- Have content marketing + paid mix

### Use Linear when:
- Multi-channel campaigns
- Long consideration cycles
- Don't want to favor any stage

### Use Position-based when:
- Want balance between intro + close
- Mid-complexity multi-channel
- Stuck between First and Last

### Use Data-Driven when:
- 300+ conversions per 30 days
- Mature multi-channel mix
- Want accurate measurement
- Have GA4 Advertising consent enabled

---

## Common Attribution Mistakes

### Mistake 1: Pausing channels based on Last Click only
**Symptom**: TikTok shows ROAS 1.5x on Last Click → you pause it.
**Reality**: TikTok introduces 60% of customers (high first-touch share). Pausing kills funnel.
**Fix**: Always check both First-touch AND Last-touch before pausing.

### Mistake 2: Over-crediting closing channels
**Symptom**: Direct traffic = 40% of conversions → you ignore other channels.
**Reality**: Direct = users who already know you. They came FROM somewhere first.
**Fix**: Check data-driven attribution to see real impact.

### Mistake 3: Not having enough data for data-driven
**Symptom**: Using data-driven with 50 conversions/month → unreliable model.
**Fix**: Stick with Last Click until you have 300+/month, then switch.

### Mistake 4: Ignoring view-through conversions
**Symptom**: FB shows low click-based conversions → undervalued.
**Reality**: Many FB users see ad, search you later (view-through path).
**Fix**: Enable view-through conversions in FB Ads + cross-reference with GA4.

### Mistake 5: Single-model decisions
**Symptom**: Optimizing only against one model → blind to other perspectives.
**Fix**: Quarterly review across multiple models. Use Last Click for daily, Data-driven for strategy.

---

## Practical Workflow

### Daily (use Last Click)
- Look at last-touch ROAS
- Make tactical decisions: scale winners, kill losers
- Default GA4 view for daily ops

### Weekly (compare First + Last)
- Identify "intro vs close" mismatches
- Channel that's high first but low last = top-of-funnel — keep but redirect to retargeting
- Channel that's low first but high last = closer — needs intro support from other channels

### Monthly (use Data-Driven)
- Strategic review
- Budget reallocation decisions
- Channel mix optimization

### Quarterly (model comparison)
- Compare all 5 models side-by-side
- Identify channels under/over-credited in default model
- Update attribution preference if patterns shift

---

## Example: AI Agent Kit Pro Multi-Channel

### Scenario data (30 days)
- FB Ads: 18tr spend
- TikTok Ads: 12tr spend
- Google organic: 0 spend
- Email: 0 spend (after lead capture)
- Direct: 0 spend

### Attribution comparison

| Channel | Last Click | First Click | Data-Driven |
|---------|------------|-------------|--------------|
| FB Ads | 95M (38%) | 65M (26%) | 80M (32%) |
| TikTok Ads | 65M (26%) | 85M (34%) | 75M (30%) |
| Google organic | 45M (18%) | 30M (12%) | 35M (14%) |
| Email | 25M (10%) | 20M (8%) | 22M (9%) |
| Direct | 20M (8%) | 50M (20%) | 38M (15%) |

### Interpretation

- **FB Ads**: Closes well (38% last) but introduces less (26% first). Strong closer.
- **TikTok Ads**: Introduces more (34% first) but closes less. Top-of-funnel champion.
- **Google organic**: Closes more than introduces. Indicates branded search (people Google your brand after seeing ads).
- **Email**: Both intro + close low — likely just retargets existing customers.
- **Direct**: High first-touch (20%) = brand awareness working. Users come to you directly.

### Action implications
- ❌ Don't pause TikTok despite lower Last Click ROAS — it's introducing customers
- ✅ Increase FB retargeting budget — they close well
- ✅ Continue both FB + TikTok (complementary funnel stages)
- ✅ Invest in SEO to grow Google organic (high conversion, low cost)
- 🔍 Investigate Direct traffic — likely from brand awareness (TikTok + FB efforts paying off)

---

## How to Pull Attribution Data in GA4

### Path 1: Built-in report
- Reports → Advertising → Attribution → Model comparison
- Compare 2 models side-by-side
- Export CSV

### Path 2: Exploration
- Reports → Explorations → New
- Technique: Free-form
- Add dimension: Session source / medium
- Add metric: Conversions (with attribution model setting)
- Adjust model in metric settings

### Path 3: Conversion paths
- Reports → Advertising → Attribution → Conversion paths
- Shows actual user paths (e.g., "FB → Google → Email → Purchase")
- Most insightful for complex funnels

---

## Setting Default Attribution in GA4

### Step 1
Admin → Property settings → Attribution settings

### Step 2
Choose default model:
- **Beginner**: Last click
- **Intermediate**: Data-driven (if 300+ conv/month)
- **Advanced**: Custom

### Step 3
Set lookback windows:
- Acquisition: 7 days (default) or 30 days
- Other events: 90 days (default)

### Note: Changing default affects historical data
- GA4 recalculates past data with new model
- Future reports use new default
- Document changes for team awareness

---

## Quick Reference Card

```
QUESTION                       → USE THIS MODEL

"Where should I cut budget?"   → Data-Driven (or Last Click if <300 conv)
"What introduces customers?"   → First Click
"Which channel closes deals?"  → Last Click
"Full journey credit"          → Linear or Position-based
"Strategic monthly review"     → Compare all 5
"Daily tactical decisions"     → Last Click
"Long sales cycles (B2B)"      → Linear or Position-based
```
