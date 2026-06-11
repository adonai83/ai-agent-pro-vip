# 🎯 Audience Expansion Workflow — LAL Builder

> Build LAL 1/3/5% từ buyer list + 3 interest stacks mới.

## Workflow Sequence

```
[LAL ROAS drop OR monthly refresh trigger]
    ↓
1. Data Ops: Pull buyer list 90 ngày qua
    ↓
2. Analyst: Validate seed quality (minimum 100 buyers)
    ↓
3. Ads Lead: Identify which audience to refresh
    ↓
4. Ads Ops: Build Custom Audiences trong Meta:
   - Purchasers 90d
   - ATC 30d
   - Video 75% viewers
   - Page engagement 90d
    ↓
5. Ads Ops: Build LAL 1%/3%/5% ladder
    ↓
6. Ads Lead: Recommend interest stack tests
    ↓
7. Ads Ops: Launch test campaigns
    ↓
8. Monitor: 7d → winner audience
```

## Triggers

Auto:
- LAL ROAS drop &gt;30% (saturation)
- Buyer list crosses 100/200/500 threshold (re-seed)
- Monthly review (refresh stale audiences)

Manual:
```
/auto-audience-expand all-buyers
/auto-audience-expand last-90d
/auto-audience-expand niche-pack-buyers
```

## Seed Quality Check

Analyst validate:
- Minimum 100 buyers (statistical viable)
- Geo distribution (VN coverage)
- Time distribution (avoid data &gt;12 months)
- Behavioral signal strength

→ Nếu &lt;100 buyers, combine với engaged users (page like + video 75%).

## LAL Ladder Spec

### LAL 1% (~ 920K reach VN)
- Most similar to buyers
- Budget test: 100K/day
- Expected CPM: 60-90K
- Expected ROAS: 3-4x

### LAL 3% (~ 2.8M reach VN)
- Broader, less similar
- Budget test: 150K/day
- Expected CPM: 50-75K
- Expected ROAS: 2.5-3x

### LAL 5% (~ 4.5M reach VN)
- Scale audience
- Only AFTER 1% + 3% proven
- Budget test: 200K/day
- Expected ROAS: 2-2.5x

## Interest Stack Tests

### Stack 1: Solopreneur Vietnam
- Layer A: "Solopreneur" OR "Online business"
- Layer B (NARROW): "Marketing automation" OR "ChatGPT" OR "AI tools"
- Audience: 250K-500K
- Test: 100K/day, 7 days

### Stack 2: Course Buyer Behavior
- Layer A: "Online course" OR "Skillshare" OR "MasterClass"
- Layer B (NARROW): "Digital marketing" OR "E-commerce"
- Audience: 400K-800K
- Test: 150K/day, 7 days

### Stack 3: Tech Founder VN (narrow)
- Layer A: "Startup Vietnam" OR "Tech entrepreneur"
- Layer B (NARROW): "Y Combinator" OR "Product Hunt"
- Audience: 80K-150K
- Test: 80K/day, 14 days (small needs longer)

## Test Sequence

| Week | Action |
|------|--------|
| W1 | Launch LAL 1% + Stack 1 parallel · Compare CPA + ROAS |
| W2 | Scale winner +50% · Kill loser · Add LAL 3% |
| W3 | Optimize winning audience · Add LAL 5% nếu LAL 1% saturating |
| W4 | Identify scale ceiling · Plan refresh tháng sau |

## Anti-patterns

- ❌ Test 5+ audiences parallel (split-test chaos)
- ❌ Use "Detailed targeting expansion" (auto-broaden, lose control)
- ❌ Refresh LAL &lt;30 days (need consistent signal)
- ❌ Combine LAL 1% với Interest stack (cannibalize)
- ❌ Scale LAL 3-5% trước khi LAL 1% proven

## Custom Audience IDs

Ads Lead generate ready-to-paste audience IDs:
```
audience_id_buyers_all: 23857234234
audience_id_buyers_90d: 23857234235
audience_id_engaged_video_75: 23857234236
audience_id_LAL_1pct: [created sau khi trigger]
audience_id_LAL_3pct: [created sau khi trigger]
audience_id_LAL_5pct: [created sau khi trigger]
```

## Integration

- Data Ops: pull buyer list
- Analyst: quality validate
- Ads Lead: strategy + interest stacks
- Ads Ops: Meta API create Custom Audiences
- Daily monitoring qua /auto-daily-ops

---

🐹 Ads Lead lead. Analyst validate. Ads Ops execute.
