# FB Ads Audience Strategy Playbook

How to build, test, and scale audiences for VN digital products.

## Audience Types Available

### 1. Custom Audiences (Owned)
Built from YOUR data:
- Customer list (email upload)
- Website visitors (Pixel)
- App users
- Engagement (page, IG)
- Video viewers
- Form submissions

### 2. Lookalike Audiences (LAL)
FB finds people similar to your custom audience:
- LAL 1% (closest match, smallest pool)
- LAL 2% (more reach, less precise)
- LAL 5% (broader, even less precise)
- LAL 10% (very broad)

### 3. Interest Audiences (Cold)
People who liked/followed pages, expressed interest:
- e.g., "Marketing", "Small business", "Shopify"
- Best for: Cold prospecting when no data yet

### 4. Detailed Targeting Expansion
FB expands beyond your interests if conversions look right
- Set: ON (lets FB optimize)
- Use when: have conversion data flowing

### 5. Advantage+ Audience (Auto)
FB's AI builds audience automatically
- Use when: small budget, mature pixel
- Recommended for accounts with 50+ conversions/month

---

## Audience Strategy by Stage

### Stage 1: Brand New Account (0-50 conversions)

**Use**:
- Interest audiences (educated guesses)
- Broad demographic targeting (age/gender/location)
- 1-2 audiences max (don't fragment budget)

**Don't yet**:
- Lookalike audiences (no seed data)
- Retargeting (no website traffic yet)

**Budget**:
- 100% acquisition / prospecting

**Goal**: Get 50+ conversions to feed pixel

---

### Stage 2: Building Data (50-300 conversions)

**Use**:
- Custom audience from website visitors (last 30 days)
- LAL 1% from customer list (if 100+ customers)
- 2-3 interest audiences
- Add basic retargeting (website visitors)

**Budget split**:
- 70% acquisition
- 30% retargeting

**Goal**: Find winning audience-creative combos

---

### Stage 3: Optimization Phase (300+ conversions)

**Use**:
- LAL 1% of purchasers (gold seed)
- LAL 1% of high-value customers
- Custom audience: 75% video viewers
- Custom audience: cart abandoners (last 14 days)
- 3-5 interest audiences
- Retargeting layers

**Budget split**:
- 60% acquisition
- 30% retargeting
- 10% testing new audiences

**Goal**: Scale winners, prepare for big spend

---

### Stage 4: Scaling (1000+ conversions)

**Use**:
- LAL 1% of high-LTV customers (best seed)
- LAL 2-5% (broader reach)
- Multiple custom audiences (segments)
- Advantage+ campaigns
- Retargeting funnels

**Budget split**:
- 50% acquisition (broad)
- 30% retargeting
- 15% LAL expansion
- 5% test new ideas

**Goal**: Maintain ROAS while scaling spend

---

## Specific VN Audiences (Examples)

### For AI Agent Kit Pro audience targeting

**Interest stacks** (combine):
- Marketing AND (Small business OR Entrepreneur)
- Shopify AND Vietnam
- Online course creator + Marketing tools
- Facebook for business + Vietnamese

**Custom audiences**:
- Website visitors last 30 days
- Engaged with FB page last 90 days
- Video viewers 50%+ of founder video
- Lead magnet downloaders

**Lookalikes** (after 100+ purchases):
- LAL 1% purchasers
- LAL 1% lead magnet downloaders
- LAL 2% website visitors (broader)

**Excludes**:
- Existing customers (don't re-target purchase)
- Visitors who unsubscribed
- People who clicked "hide ad"

---

## Audience Testing Framework

### Test 5 audiences simultaneously

**Goal**: Find winning audience for product

#### Setup
- 1 winning creative across all 5 audiences
- Same budget: 200-500k/day per audience
- Run for 5-7 days
- Compare CPA, ROAS, CTR

#### Sample test
| Audience | Spend | Conversions | CPA | ROAS |
|----------|-------|-------------|-----|------|
| Interest: Marketing | 2.5M | 8 | 312k | 2.2x |
| Interest: Small biz | 2.5M | 10 | 250k | 2.8x |
| LAL 1% purchasers | 2.5M | 14 | 178k | 3.9x ⭐ |
| LAL 2% visitors | 2.5M | 9 | 277k | 2.5x |
| Cold lookalike 3% | 2.5M | 5 | 500k | 1.4x |

**Decision**:
- Scale LAL 1% purchasers (+50% budget)
- Continue LAL 2% visitors (medium)
- Continue Small biz interest (medium)
- Pause Marketing interest (low ROAS)
- Pause Cold LAL 3% (very low ROAS)

---

## Lookalike Audience Building

### Seed selection (most important)

**Best seeds** (in order):
1. **High-LTV customers** (top 10% spenders)
2. **Repeat purchasers**
3. **All purchasers**
4. **Add-to-cart users**
5. **Video viewers 75%+**
6. **Page engagers**
7. **Generic site visitors**

**Rule**: Better seed quality → better LAL quality

### Seed size minimums
- LAL needs 100+ people in seed
- 1000+ recommended for stable LAL
- 5000+ for premium LAL

### LAL expansion path
1. Start with LAL 1%
2. If working, add LAL 2% (don't overlap)
3. If 2% working, try LAL 5%
4. LAL 10% rarely useful (too broad)

---

## Custom Audience Recipes

### Recipe 1: Hot retargeting
- Website visitors last 7 days
- Cart abandoners last 14 days
- Most relevant audience for retargeting

### Recipe 2: Warm retargeting
- Page engagers last 30 days
- Video viewers 50%+ last 60 days
- Less hot but bigger pool

### Recipe 3: Cold retargeting
- Website visitors last 90 days (excluding 30-day list)
- Page engagers last 90 days
- Less likely to convert but cheap to re-engage

### Recipe 4: Excluder
- Existing customers (don't waste on them)
- Recent unsubscribers
- Recent refund requests

### Recipe 5: Best buyer profile
- Top 10% LTV customers (upload list)
- High-frequency repeat customers
- Most positive review writers
- Use as LAL seed

---

## Interest Audience Strategy

### Layering interests

**Don't**: Pick 1 interest, target all
- Marketing → 5M people in VN, too broad

**Do**: Layer 2-3 interests with AND logic
- Marketing AND Small business AND Vietnam
- = ~500k people, more qualified

### Interest research

#### FB Audience Insights (deprecated, use alternatives)
- Audience Insights closed 2021
- Use Meta Ads Manager Detailed Targeting Suggestions instead

#### How to find good interests
- Start with obvious: "Marketing", "Facebook for business"
- Use FB's "Suggestions" panel for related interests
- Check competitor pages → "Pages liked by [page]" intelligence

### Interest interest density
- Aim for audience size: 100k-1M (sweet spot)
- < 100k: too narrow, will run out
- > 5M: too broad, less qualified

---

## Audience Saturation Management

### When audience saturates
**Symptoms**:
- Frequency > 3
- CPM rising
- CTR declining
- Reach plateauing

**Actions**:
1. Expand audience size (LAL 1% → 2%)
2. Add new interest stacks
3. Layer in new lookalikes
4. Reduce frequency cap

### When to retire audience
- Frequency > 5
- ROAS dropped 40%+ for 14 days
- Can't refresh creative enough
→ Pause for 30 days, audience "forgets", re-launch

---

## Account-Level Audience Architecture

### Recommended structure (mid-spend)

```
Account
├── Campaign: Cold Acquisition
│   ├── Ad Set: LAL 1% purchasers
│   ├── Ad Set: LAL 1% engagers
│   ├── Ad Set: Interest stack #1
│   └── Ad Set: Interest stack #2
│
├── Campaign: Warm Retargeting
│   ├── Ad Set: Website visitors 7d
│   └── Ad Set: Cart abandoners 14d
│
└── Campaign: Cold Retargeting (engagers)
    ├── Ad Set: Page engagers 30d
    └── Ad Set: Video viewers 75% 60d
```

### Audience exclusions (universal)
Always exclude across all campaigns:
- Existing customers (no upsell campaign? Don't show ads)
- Recent purchasers (last 30 days)
- People who clicked "hide ad"
- Job titles irrelevant (don't waste impressions on students if B2B)

---

## Common Audience Mistakes

### Mistake 1: Too many audiences per ad set
- Better: 1 ad set = 1 audience
- Easier to attribute performance
- Easier to scale winners, kill losers

### Mistake 2: Overlapping audiences
- Same person in multiple ad sets → competing with self
- FB Audience Overlap tool can detect

### Mistake 3: No exclusion of existing customers
- Wasting impressions on people who already bought
- Always exclude existing customer list

### Mistake 4: Building LAL too early
- LAL needs 1000+ seed for stability
- LAL from 100 people = unstable, bad performance

### Mistake 5: Not refreshing custom audiences
- Custom audiences expire (visitors, etc. roll off)
- Refresh: upload new customer list quarterly

### Mistake 6: Targeting Vietnam from US/global account
- Different ad costs, attribution, optimization
- Always use Vietnam ad account for VN audience targeting
