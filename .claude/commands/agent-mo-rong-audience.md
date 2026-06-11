---
description: 🎯 Audience expansion — LAL 1/3/5% builder từ buyer list + interest stack
argument-hint: "[base-list]"
---

# /auto-audience-expand [base-list]

> **Premium command** — Build Lookalike audiences từ buyer list hiện tại + recommend interest stacks mới.

## Khi nào trigger

- LAL hiện tại ROAS drop >30% (audience saturation)
- Buyer list >100 (đủ seed cho quality LAL)
- Monthly review: refresh audiences
- Launching new channel (TikTok) cần audience build

## Workflow

1. **Pull buyer list**: phone + email từ Redis archive last 90 days
2. **Validate seed quality** (Analyst's check):
   - Minimum 100 buyers (statistical viable)
   - Geo distribution check (VN coverage)
   - Time distribution (avoid old data >12 months)
3. **Build LAL ladder**:
   - LAL 1% (most similar, smallest reach)
   - LAL 3% (broader, more reach)
   - LAL 5% (broadest, scale potential)
4. **Interest stack recommendations** (Ads Lead):
   - Layer 1: Direct interest (e.g., "Marketing automation")
   - Layer 2: Adjacent interest (e.g., "Solopreneurship")
   - Layer 3: Lifestyle interest (e.g., "Remote work")
   - Stack 2-3 interests overlap để narrow + qualify

## Output

```
🎯 AUDIENCE EXPANSION — [Brand]

══════════════════════════
📊 Seed Quality Check
══════════════════════════
Buyer list size: 11
- ⚠️ BELOW minimum 100
- Analyst's verdict: "Wait 30-60 days for more seeds"
- Alternative: combine với engaged users (page like + video view 75%)

══════════════════════════
🎯 Expanded Seed (Recommended)
══════════════════════════
1. Purchasers (11)
2. ATC last 30d (45)
3. Video 75% viewers (320)
4. Page engagement last 90d (180)
TOTAL: 556 → sufficient for LAL 1%

══════════════════════════
🚀 LAL Ladder Build
══════════════════════════

LAL 1% (~ 920K reach VN):
- Most similar to buyer behavior
- Test budget: 100K/day
- Expected CPM: 60-90K
- Expected ROAS: 3-4x (lifetime baseline)

LAL 3% (~ 2.8M reach VN):
- Broader, less similar
- Test budget: 150K/day
- Expected CPM: 50-75K
- Expected ROAS: 2.5-3x

LAL 5% (~ 4.5M reach VN):
- Scale audience
- Only after LAL 1% + 3% proven
- Test budget: 200K/day
- Expected ROAS: 2-2.5x

══════════════════════════
🎨 Interest Stack Tests
══════════════════════════

### Stack 1: Solopreneur Vietnam
Layer A: "Solopreneur" OR "Online business"
Layer B (NARROW): "Marketing automation" OR "ChatGPT" OR "AI tools"
Estimated audience: 250K-500K
Test: 100K/day, 7 days

### Stack 2: Course Buyer Behavior
Layer A: "Online course" OR "Skillshare" OR "MasterClass"
Layer B (NARROW): "Digital marketing" OR "E-commerce"
Estimated audience: 400K-800K
Test: 150K/day, 7 days

### Stack 3: Tech Founder VN
Layer A: "Startup Vietnam" OR "Tech entrepreneur"
Layer B (NARROW): "Y Combinator" OR "Product Hunt"
Estimated audience: 80K-150K (narrow)
Test: 80K/day, 14 days (small needs longer)

══════════════════════════
📅 Test Sequence
══════════════════════════

Week 1: Launch LAL 1% + Stack 1 parallel
- Compare CPA + ROAS
- Identify winner

Week 2: Scale winner +50%, kill loser
Add LAL 3% (if budget allow)

Week 3-4: Optimize winning audience
Add LAL 5% nếu LAL 1% saturating

══════════════════════════
⚠️ Avoid Mistakes
══════════════════════════

- ❌ Don't test 5+ audiences parallel (split-testing chaos)
- ❌ Don't use "Detailed targeting expansion" (Meta auto-broadens, lose control)
- ❌ Don't refresh LAL <30 days (need consistent signal)
- ❌ Don't combine LAL 1% với Interest stack (cannibalize each other)
```

## Manual Trigger

```
/auto-audience-expand all-buyers
/auto-audience-expand last-90d
/auto-audience-expand niche-pack-buyers
```

→ Specify subset nếu muốn build niche audience.

## Integration Required

- ✅ Meta Ads API write access (create Custom Audiences)
- ✅ Order archive (Redis) for seed extraction
- ✅ TikTok Ads API (nếu mirror cross-platform)

## Setup Custom Audiences

Ads Lead generate Custom Audience IDs ready to use:
```
audience_id_buyers_all: 23857234234
audience_id_buyers_90d: 23857234235
audience_id_LAL_1pct: (created sau khi trigger)
audience_id_LAL_3pct: (created sau khi trigger)
audience_id_LAL_5pct: (created sau khi trigger)
```

→ Paste vào Meta Ads campaign setup.

## Next Step

Sau khi audiences built:
- Setup campaign cho từng audience (1 per audience)
- Same creative across audiences (isolate audience variable)
- Monitor qua `/auto-daily-ops`
- Compare ROAS sau 7 ngày
- Scale winner qua `/auto-weekly-optimize`

---

🐹 Ads Lead lead. Analyst validate seed quality. Growth Lead sync với 90-day plan.
