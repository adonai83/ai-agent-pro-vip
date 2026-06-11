# 🎨 Creative Refresh Workflow — Khi Fatigue Detect

> Trigger khi ad fatigue (Frequency >3, CTR drop >25%). Gen 5 variations + brief.

## Workflow Sequence

```
[Fatigue detected — manual OR auto]
    ↓
1. Ads Lead: Pull winner ad data + winner DNA analysis
    ↓
2. Content Ops: Gen 5 creative briefs theo angles:
   - V1: Same angle, new hook
   - V2: Same hook, new visual
   - V3: UGC framing
   - V4: Founder direct
   - V5: Curiosity-driven
    ↓
3. [Optional] Trigger /agent-image gen visuals
    ↓
4. Designer brief packaged (Figma/Canva/Ideogram)
    ↓
5. Ads Ops: Schedule launch + A/B test setup
    ↓
6. Monitor: 7 ngày → winner declaration
```

## Fatigue Triggers

Auto-detect:
- Frequency &gt;3.0 AND CTR drop &gt;25% vs peak
- Frequency &gt;4.0 (regardless of CTR)
- CPC up &gt;40% trong 7 ngày
- Reach saturation (Reach plateau 14d)

Manual trigger:
```
/auto-creative-refresh ad_123456789
/agent-content-ops refresh creative cho campaign X
```

## Output: Creative Brief Package

### Per Variation

```markdown
### Variation N — [Angle Name]

**Hook**: "[3-7 words Vietnamese]"
**Body**: "[2-4 sentences]"
**CTA**: "[3-5 words single verb]"

**Visual Brief**:
- Subject + setting + mood
- Color palette (brand-guide.md)
- Aspect ratio (1:1 + 9:16 + 4:5)
- Style (cinematic / lifestyle / UGC)

**Image Gen Prompt** (cho Ideogram/DALL-E):
[Ready-to-paste prompt theo prompt-library-vietnamese.md template]

**Designer Tool**: [Ideogram / Figma / Canva / Real video]
**Cost estimate**: [$X per variation]
```

## Image Generation Pipeline

Em (Claude) tự call:
```
/agent-image gen [variation 1 prompt] --aspect=9:16
/agent-image gen [variation 2 prompt] --aspect=1:1
...
```

→ 5 variations × 2-3 aspect ratios = 10-15 images sẵn sàng.

## A/B Test Setup

Ads Lead recommend test 3 variations đầu:
- Each variation: $50/day budget
- Duration: 7 ngày minimum
- Audience: same as winner (isolate creative variable)
- Pause winner ad sau 24h (cannibalize budget)
- Success metric: CTR + ROAS > current winner baseline

## Performance Tracking

| Day | Action | Owner |
|-----|--------|-------|
| Day 1 | Launch 3 variations | Ads Ops |
| Day 3 | Initial CTR check | Ads Lead |
| Day 5 | Refine if any variation broken | Content Ops |
| Day 7 | Winner declaration | Ads Lead |
| Day 8 | Scale winner +30%, kill bottom | Ads Ops |
| Day 14 | Mid-month review | Growth Lead |
| Day 30 | Plan next refresh | All |

## Cost Breakdown

| Item | Cost |
|------|------|
| 5 image gen (Ideogram) | $0.10 |
| 5 image gen (DALL-E 3) | $0.20 |
| 5 video B-roll (captions.ai) | $0.50 |
| Designer (real) | $50-200 |
| Ad spend test (7d × 3 × $50) | $1,050 |

→ Total minimum: ~$1,051 cho 1 refresh cycle.

## Integration

- Ads Lead: brief from winner DNA
- Content Ops: gen briefs + activate image-generation skill
- Ads Ops: schedule launch + A/B test
- Data Ops: pull performance data daily
- Analyst: validate winner declaration statistically

---

🐹 Ads Lead lead. Content Ops execute. Ads Ops deploy.
