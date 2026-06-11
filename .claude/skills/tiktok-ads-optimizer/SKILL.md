---
name: tiktok-ads-optimizer
description: "Analyze TikTok Ads performance, recommend kill/scale/test actions, generate Spark Ads + creative briefs"
version: 1.0.0
category: ads
tags: [tiktok-ads, optimization, roas, creative, spark-ads]
---

# TikTok Ads Optimizer Skill

## When to Use This Skill

Activate when:
- Reviewing daily/weekly TikTok Ads performance
- Deciding which TikTok ads to kill/scale
- Diagnosing creative fatigue (faster than FB)
- Setting up Spark Ads (boost organic content)
- Comparing TikTok vs FB performance
- Adapting FB winners to TikTok format

## TikTok-Specific Considerations

### What's different from FB Ads

1. **Creative fatigue is FASTER**: TikTok ads die in 3-7 days vs FB's 14-21 days. Plan refresh cadence accordingly.

2. **Hook in 1 second** (vs 3 on FB): If first frame doesn't stop scroll, ad is dead.

3. **Native > polished**: Production-quality ads underperform "phone-shot" content. Counter-intuitive.

4. **Spark Ads > traditional**: Boost existing organic posts that already perform. Higher engagement, lower CPA.

5. **Audio matters**: Trending sounds increase reach. Use TikTok Creative Center to find trending audio.

6. **Vertical 9:16 only**: Square (1:1) and horizontal (16:9) ads don't perform on TikTok.

7. **Younger demo**: 18-30 dominates. Avoid B2B-style copy. Use creator language.

## Input Format (v1.0 Manual CSV)

```
[TIKTOK ADS DATA]
Campaign,Ad Group,Ad Name,Status,Spend,Impressions,Video Views,VTR,CTR,CPM,CPC,Conversions,CPA,ROAS,Frequency
TT Cold,Interest Marketing,Spark Ad #1,Active,400000,98000,67800,69%,2.3%,40816,17,12,33333,3.8,1.6
TT Cold,Lookalike,Ad #2 Founder Story,Active,320000,71000,42600,60%,1.8%,45070,25,9,35556,3.1,1.9
TT Cold,Broad,Ad #5 Stock Footage,Active,250000,180000,54000,30%,0.5%,13889,28,3,83333,1.2,1.4
...
[/TIKTOK ADS DATA]
```

## Key Metrics + Thresholds for TikTok

### Performance Metrics
- **VTR** (View-Through Rate): 6-second views / Impressions
  - Target: 50%+
  - Kill: < 30%

- **CTR**: Same as FB but typically lower on TikTok
  - Target: 1.5%+
  - Kill: < 0.6%

- **CPA**: Often 30-50% LOWER than FB for VN market
  - Target: < 250k VND
  - Kill: > 400k VND

- **ROAS**: Often comparable to FB
  - Target: 3.0x+
  - Kill: < 1.5x after 3 days

### TikTok-Specific Signals
- **Like rate**: Likes / Impressions — engagement quality
- **Share rate**: Shares / Impressions — virality signal
- **Profile visits**: Tells you brand interest, not just buying intent

## Reference Files

- `references/tiktok-hook-formulas.md` — 30 proven first-second hook templates
- `references/spark-ads-setup-guide.md` — Step-by-step boost organic to ad
- `references/tiktok-creative-fatigue-signs.md` — Spot dying ads in 24-48h
- `references/trending-audio-strategy.md` — Use Creative Center to find audio

## Best Practices

1. **Refresh creatives weekly**: TikTok ads die fast. Plan 5-10 new creatives/week for active campaigns.

2. **Start with Spark Ads**: Boost organic content that already got 1k+ views organically. Higher ROI than cold creative.

3. **Hook in 1 second**: First frame must visually stop. Test: pause at 0:01 — does it intrigue?

4. **Native style wins**: Phone-shot, raw audio, jump cuts beats polished production. Counter-intuitive but proven.

5. **Use Smart Targeting initially**: TikTok algo is strong. Don't over-target — give algo room.

6. **Vertical only**: 9:16 (1080×1920). Square ads waste 50% of screen.

7. **Captions in video**: 80% watch with sound OFF first. Add text overlays for hooks.

## Output Format

### Daily TikTok Ads Report

```markdown
# TikTok Ads Daily — [Date]

## Account Summary (Yesterday)
- Total spend: 2,100,000đ
- Total revenue: 6,720,000đ (TikTok-attributed)
- Blended ROAS: 3.2x
- Total conversions: 9
- vs FB: 32% lower CPA, 18% lower AOV

## By Campaign

### TT Cold Acquisition (Spend 1.4tr, ROAS 2.9x)

#### Winners 🟢
| Ad | Spend | VTR | CTR | ROAS | Action |
|----|-------|-----|-----|------|--------|
| Spark Ad #1 "Pain Hook" | 400k | 69% | 2.3% | 3.8x | **Scale +50%** + boost original post |
| Founder Story #2 | 320k | 60% | 1.8% | 3.1x | **Continue + duplicate with new sound** |

#### Losers 🔴
| Ad | Spend | VTR | Issue | Action |
|----|-------|------|-------|--------|
| Ad #5 Stock Footage | 250k | 30% | Hook weak | **Kill** — VTR 2x below target |
| Ad #7 Long Script | 180k | 42% | Too long for TikTok | **Refresh** — cut to 15-20s |

### TT Retargeting (Spend 700k, ROAS 4.8x)
[breakdown]

## Creative Fatigue Watch
- Spark Ad #1: Day 4, frequency 1.6 — still fresh
- Founder Story #2: Day 6, frequency 2.2 — refresh in 3 days
- Ad #4 (currently winning): Day 10, frequency 3.1 — **kill this week**

## Trending Sounds This Week
1. [Sound name] — used by 45% of viral business content
2. [Sound name] — emerging trend
3. [Sound name] — Vietnamese remix winning

→ **Action**: Adapt 2 winning ads with these sounds, test 7 days.

## Tomorrow's Action List
1. 🔴 KILL Ad #5 (VTR 30% confirmed dying)
2. 🟢 SCALE Spark Ad #1 +50% budget
3. 🟢 BOOST original organic post for Spark Ad #1 (separate org-budget)
4. 🟢 CREATE 3 new Spark candidates from this week's top organic
5. 🟡 REFRESH Ad #7 — re-cut to 15s with new hook
```

### Weekly Strategy Review

```markdown
# TikTok Ads Weekly Strategy — Week of [Date]

## WoW Performance
[comparison]

## Creative Performance Patterns

### Top hooks this week (by VTR)
1. "POV: anh đang stuck ở 50tr/tháng..." — VTR 78%
2. "Đây là 3 thứ NCT/Maya KHÔNG có..." — VTR 71%
3. "Sao em làm 6 tiếng mà doanh thu gấp 3 anh làm 14 tiếng?" — VTR 69%

### Pattern observations
- Question hooks outperform statement hooks +25%
- "Confession" style outperforms "advice" style +18%
- Time-based hooks ("3 năm trước...") get more shares

### What's NOT working
- Generic "Try our product" — VTR 28%
- Long script (>30s) — drops at 15s mark consistently
- Stock footage opens — VTR < 35%

## Spark Ads vs Traditional

| Type | Avg ROAS | Avg CPA | Notes |
|------|----------|---------|-------|
| Spark (boosted organic) | 4.1x | 145k | Use more |
| Traditional (no organic post) | 2.8x | 230k | Hard to scale |

→ **Strategy**: Shift 70% budget to Spark Ads. Focus organic content for Spark candidates.

## Comparison: TikTok vs FB

| Metric | TikTok | FB |
|--------|--------|-----|
| CPA | 175k | 280k |
| ROAS | 3.2x | 2.7x |
| AOV (attributed) | 720k | 850k |
| Audience age | 22-32 | 28-45 |
| Time to fatigue | 5 days | 14 days |

→ **Insight**: TikTok cheaper acquisition, FB higher LTV. Run both, segment audiences by age.
```

## Vietnamese Market Considerations

### TikTok benchmarks for VN digital product

| Metric | Good | Average | Poor |
|--------|------|---------|------|
| CPM | <40k | 40-80k | >100k |
| VTR | 60%+ | 40-60% | <30% |
| CTR | 1.5%+ | 0.8-1.5% | <0.5% |
| CPA | <200k | 200-300k | >400k |
| ROAS | 3.5x+ | 2.5-3.5x | <2x |

### VN TikTok specifics

**What works**:
- Vietnamese voice-over (always)
- "Confession" format ("Anh không biết là...")
- POV format ("POV: bạn đang...")
- Specific city/region references
- Cultural humor (subtle)
- Founder face for first 2 seconds
- Native phone-shot quality

**What doesn't work**:
- English voice-over
- Polished commercial production
- Western influencer style
- Aggressive sales pitch in first 5 seconds
- No captions (sound-off problem)
- Generic luxury imagery

### TikTok Shop integration
If anh sells on TikTok Shop in future:
- TikTok Shop ads have different metrics
- Direct purchase from TikTok in-app
- Lower friction = higher CR but lower AOV
- Currently low priority for digital product (TikTok Shop optimized for physical goods)

## Integration Notes

Inputs from:
- TikTok Ads Manager export (manual CSV)
- TikTok Creative Center (trending sounds, hashtags)
- `ga4-integration` — true conversion data
- `fb-ads-optimizer` — winning creative patterns to adapt

Outputs to:
- `ads-creative-generator` — TikTok-specific creative briefs
- `content-creation` — organic TikTok content as Spark candidates
- Cross-platform budget allocation recommendations
