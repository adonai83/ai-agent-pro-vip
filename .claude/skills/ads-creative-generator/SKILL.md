---
name: ads-creative-generator
description: "Generate ad creative variations (hooks, copy, visual briefs) based on data-proven winning patterns across FB and TikTok"
version: 1.0.0
category: ads
tags: [creative, copy, hook, ad-variations, brief]
---

# Ads Creative Generator Skill

## When to Use This Skill

Activate when:
- Need new ad creative variations
- Want to scale winning ad with multiple variations
- Diagnosing creative fatigue → fresh angles needed
- Adapting cross-platform (FB → TikTok)
- Building creative pipeline for next week

## Creative Generation Methodology

### Input: Data + Brand Context

To generate good creative, agent needs:
1. **Winning patterns** from `fb-ads-optimizer` or `tiktok-ads-optimizer`
2. **Brand voice** from `brand-voice` skill
3. **Visual identity** from `visual-identity` skill
4. **Target persona** from `brand-discovery`
5. **Product/agent-offer** context

### Output: Multi-Variation Creative Brief

Each creative brief contains:
- 3-5 hook variations (different psychological angles)
- 3-5 body copy variations
- Visual direction (specific to platform)
- Audio direction (for TikTok)
- CTA variations
- A/B test framework

## Hook Frameworks

### Framework 1: Pain Point Hook
Pattern: "Anh có đang [pain]?"

Examples:
- "Anh có đang làm việc của 10 người mà không đủ tiền thuê?"
- "Anh có đang đốt 5tr/tháng vào FB Ads mà ROAS dưới 2x?"
- "Anh có đang stuck ở 50tr doanh thu/tháng?"

### Framework 2: Specific Number Hook
Pattern: "[Number] [thing] [outcome]"

Examples:
- "699K đổi 8 tiếng/ngày — math không phức tạp"
- "7 AI Agent thay thế 5 nhân viên"
- "12 tháng em build kit này. Anh dùng nó trong 24h"

### Framework 3: Confession/Story Hook
Pattern: "12 tháng trước em..."

Examples:
- "12 tháng trước em làm 14 tiếng/ngày stuck ở 50tr/tháng"
- "3 năm trước em nghĩ AI là hype. Em sai"
- "Em đã đốt 50tr tiền ngu mới hiểu cách tối ưu FB Ads"

### Framework 4: Comparison Hook
Pattern: "X làm [way 1]. Tôi làm [way 2]"

Examples:
- "Đa số làm marketing 12 tiếng/ngày. Em làm 6 tiếng. Doanh thu cao hơn"
- "Người khác bán bộ kit AI 799k. Em bán 699k và có thêm 2 agent"
- "Thuê agency 30tr/tháng. Hoặc 699k 1 lần"

### Framework 5: Pattern Interrupt
Pattern: Counter-intuitive statement

Examples:
- "Đừng thuê content writer"
- "Stop làm việc chăm chỉ"
- "Quên cách dạy marketing cũ"

### Framework 6: Direct Address
Pattern: "Nếu anh là [persona], đọc cái này"

Examples:
- "Nếu anh bán khóa học online, dừng làm 1 thứ"
- "Nếu anh đang chạy FB Ads VN, đây là số liệu"
- "Nếu anh là chủ shop Shopee, anh đang miss thứ này"

### Framework 7: Question Hook
Pattern: "Sao [outcome] mà [pain]?"

Examples:
- "Sao đối thủ scale 3x mà anh stuck?"
- "Sao em làm 6h/ngày doanh thu cao hơn anh làm 14h?"
- "Sao FB Ads của anh CPA 500k mà người ta 200k?"

### Framework 8: Authority Hook
Pattern: "Sau 12 tháng + 500+ test..."

Examples:
- "Sau 12 tháng build AI agents cho VN solopreneur..."
- "Sau test 500+ FB ad creatives, đây là 3 thứ luôn work..."
- "Sau 100+ customers, em phát hiện 1 pattern"

## Reference Files

- `references/30-proven-hook-templates.md` — Hook formulas with VN examples
- `references/copy-frameworks-pas-aida-bab.md` — Classic frameworks adapted for ads
- `references/visual-brief-templates.md` — Platform-specific visual specs
- `references/audio-strategy-tiktok.md` — Trending sound selection

## Best Practices

1. **Generate 5+ variations per concept**: Don't show "best one" — show 5 variations and let data decide.

2. **One variable per test**: Same hook, 5 different visuals. Or same visual, 5 different hooks. Not both at once.

3. **Match angle to awareness level**:
   - Unaware: Pain hooks
   - Problem-aware: Authority hooks
   - Solution-aware: Comparison hooks
   - Product-aware: Specific offer hooks

4. **Platform-native > polished**:
   - TikTok: phone-shot, jump cuts, native audio
   - FB: longer form OK, story arcs work
   - IG Reels: hybrid (FB-like polish + TikTok-like format)

5. **Always include Vietnamese cultural reference**: family, scaling pain, regional pride. Generic = ignored.

6. **CTA last, not first**: First 70% of ad = value/story. CTA only in last 30%.

7. **Read aloud test**: If hook sounds awkward spoken, it won't work as voice-over.

## Output Format

### Creative Brief (per ad variation)

```markdown
# Ad Creative Brief: [Concept Name] — [Platform]

## Target Awareness Level
[Unaware / Problem-aware / Solution-aware / Product-aware]

## Hook (first 1-3 seconds)
"[Hook text]"

**Framework used**: [Pain Point / Story / Comparison / etc.]
**Why this works**: [psychological reasoning]

## Visual (first 3 seconds)
- **Shot**: [close-up founder face / split-screen / etc.]
- **Text overlay**: "[overlay text]"
- **B-roll**: [if applicable]

## Body Copy (3-25 seconds)
"[Body text]"

**Structure**:
- Setup: [identify pain/problem]
- Bridge: [reveal solution]
- Proof: [credibility marker]

## Visual (3-25 seconds)
- **Scene 1** (3-10s): [description]
- **Scene 2** (10-20s): [description]
- **Scene 3** (20-25s): [description]

## CTA (last 5 seconds)
"[CTA text]"

**Visual**: [button overlay, founder pointing, etc.]
**Sub-CTA**: [trust badge, guarantee mention]

## Audio (TikTok)
- **Voice-over language**: Vietnamese
- **Background music**: [trending sound name or generic mood]
- **Sound effects**: [if needed for emphasis]

## Format Specs
- **Duration**: [15s / 25s / 30s / 60s]
- **Aspect ratio**: 9:16 (TikTok/Reels) or 1:1 (FB feed)
- **Captions**: ON (sound-off viewing 80%)
- **Subtitles**: Burned in (not just CC)

## A/B Test Variations

This concept generates 3 variations for testing:

### Variation A: Conservative
- Hook: [most safe option]
- Risk: Low
- Expected CTR: 1.8%+

### Variation B: Mid-risk
- Hook: [more bold/contrarian]
- Risk: Medium
- Expected CTR: 2-2.5% (or 0.8% if flop)

### Variation C: High-risk swing
- Hook: [pattern-interrupt, controversial]
- Risk: High
- Expected: Either great (3%+) or fails fast (kill in 2 days)

## Success Criteria
- **Pause if**: CTR < 0.8% after 30k impressions
- **Continue if**: CTR > 1.5% AND ROAS > 2x after 100k impressions
- **Scale if**: ROAS > 3.5x for 3+ consecutive days

## Production Notes
- **Filmer**: Anh self-record or hire VN UGC creator
- **Editor**: Anh edit in CapCut (free) or hire editor on Fastwork
- **Time to produce**: 2-4 hours per variation
- **Cost estimate**: 0đ (DIY) or 500k-1.5M (outsource per ad)
```

### Batch Generation Example

When user asks "/agent-ad-creative tiktok 5", generate 5 variations in one go:

```markdown
# 5 TikTok Ad Variations — AI Agent Kit Pro

## Variation 1: Pain Hook
"Anh có đang làm 10 việc của 1 Marketing Manager?"
[full brief]

## Variation 2: Specific Number
"699K đổi 8 tiếng/ngày. Math không phức tạp."
[full brief]

## Variation 3: Confession
"12 tháng trước em làm 14 tiếng/ngày. Hôm nay 6 tiếng. Đây là cách."
[full brief]

## Variation 4: Comparison
"NCT/Maya bán 790k cùng kit. Em bán 699k + 2 agent độc quyền."
[full brief]

## Variation 5: Pattern Interrupt
"Đừng thuê content writer. Đây là lý do."
[full brief]

## Testing Protocol
- Launch all 5 simultaneously
- Equal budget (300k/ad)
- 5-day test window
- Kill bottom 3 after 3 days
- Scale top 2 in week 2
```

## Vietnamese Market Considerations

### Cultural elements to include
- **Family/community**: "Em viết cho anh và 100 chủ doanh nghiệp khác"
- **Scaling pain**: "Stuck ở X tr/tháng" resonates strongly
- **Regional**: Mention specific VN cities for relevance
- **Founder-led**: Personal face beats corporate brand
- **Authority + humility**: "Em đã sai khi..." builds trust

### What to avoid
- **Direct hard sell** in first 5 seconds (off-putting in VN)
- **Western influencer style** (overly polished, fake-energetic)
- **English-only** (alienates 60% of target)
- **Aggressive countdown** (feels scammy)
- **Generic luxury imagery** (doesn't match SME/solopreneur)

## Integration Notes

Inputs from:
- `fb-ads-optimizer` — winning patterns on FB
- `tiktok-ads-optimizer` — winning patterns on TikTok
- `brand-voice` — voice rules for copy
- `visual-identity` — visual brand consistency
- `clarity-heatmap` — landing page insights to address in ad

Outputs to:
- Production team (anh, freelancer, or agency)
- A/B test framework (results feed back to optimizers)
