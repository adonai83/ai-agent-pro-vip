---
description: 🎨 Creative refresh khi fatigue — gen 5 ad variations + brief gửi designer
argument-hint: "[ad-id]"
---

# /auto-creative-refresh [ad-id]

> **Premium command** — Detect ad fatigue (Frequency >3 + CTR decay) → Ads Lead gen 5 creative briefs cho refresh.

## Fatigue Detection

Triggers automatic nếu:
- **Frequency >3.0** AND CTR drop >25% vs peak
- **Frequency >4.0** (regardless of CTR)
- **CPC up >40%** trong 7 ngày qua
- **Reach saturation** (Reach plateau 14 days)

Manual trigger: anh chị thấy creative cũ → muốn refresh.

## Workflow

1. **Pull winner ad data**: copy text, image/video URL, audience, performance
2. **Ads Lead analyzes** what made it work (which angle + hook + CTA)
3. **Gen 5 variations** keeping winner DNA:
   - V1: Same angle, new hook
   - V2: Same hook, new visual style
   - V3: Same offer, UGC framing
   - V4: Different angle (problem-aware → solution-aware)
   - V5: Curiosity-driven (open loop)
4. **Brief format** cho designer/AI image gen tool

## Output

```
🎨 CREATIVE REFRESH — Ad [ID]

══════════════════════════════
📊 Why Refresh?
══════════════════════════════
Frequency: 3.8 (peak 1.8)
CTR: 1.2% (peak 2.4%, -50%)
CPC: 28K (peak 15K, +87%)
Verdict: FATIGUE confirmed

══════════════════════════════
🧬 Winner DNA Analysis
══════════════════════════════
Angle: "Đã mua nhiều khoá học"
Hook: "Sao em vẫn không có kết quả?"
Visual: Founder talking head + screenshot
CTA: "Tìm hiểu tại sao"
Conversion driver: Pain awareness

══════════════════════════════
🎯 5 Creative Briefs
══════════════════════════════

### Variation 1 — Same angle, new hook
**Hook**: "Em đã đốt 50tr cho khoá học. Vẫn không có 1 đồng doanh thu."
**Visual**: Founder + receipt 50tr stack
**CTA**: "Em sai chỗ nào?"
**Tool**: Ideogram (text overlay)

### Variation 2 — Same hook, new visual
**Hook**: Same as Variation 1
**Visual**: Animation - icon-burning-money fade to AI Agent dashboard
**CTA**: "AI Agent giải quyết được không?"
**Tool**: After Effects / Runway

### Variation 3 — UGC framing
**Hook**: "Em là Tuấn, mua kit 699K hôm 31/5. 2 tuần sau em được..."
**Visual**: Real customer Tuấn talking head (cần record)
**CTA**: "Xem trang chi tiết"
**Tool**: Real video, no AI

### Variation 4 — Solution-aware
**Hook**: "Solopreneur cần 9 nhân viên AI? Đây là cách build."
**Visual**: Architecture diagram - 9 agents flowing
**CTA**: "Setup trong 30 phút"
**Tool**: Figma / Canva

### Variation 5 — Curiosity
**Hook**: "Anh chị KHÔNG cần ChatGPT Pro. Đây là tại sao."
**Visual**: Comparison table ChatGPT vs Claude Agent Kit
**CTA**: "Xem so sánh"
**Tool**: Canva / table generator

══════════════════════════════
📤 Designer Instructions
══════════════════════════════

Format cho mỗi variation:
- Square 1:1 (Feed)
- Vertical 9:16 (Reels + Stories)
- Native size theo platform

Brand colors: [paste brand-guide.md colors]
Font: [paste brand-guide.md typography]
Logo: corner top-left, 8% width

══════════════════════════════
🧪 Test Plan
══════════════════════════════

Ads Lead recommend test 3 variations đầu tiên:
- Each variation $50/day budget
- 7 days minimum
- Audience same as winner
- Pause winner ad sau 24h (cannibalize budget)
- Success metric: CTR + ROAS > current winner baseline

══════════════════════════════
📅 Re-check
══════════════════════════════

After 7 days:
- Ads Lead analyze winner among 3 variations
- Scale winner +30% budget
- Kill bottom variation
- Plan next refresh trong 30 ngày
```

## Integration with Tools

### Ideogram (text-heavy ads)
- Có Vietnamese text rendering
- Recommended for Variation 1, 4, 5

### Runway / Kling (video)
- Recommended for Variation 2 (animation)
- Cost: ~$5-10 per video

### Canva (DIY)
- Recommended for Variation 5 (comparison table)
- Free tier sufficient

### Real video recording
- Recommended for Variation 3 (UGC)
- Customer testimonial = high trust

## Manual Trigger

```
/auto-creative-refresh ad_123456789
/auto-creative-refresh top-ad-this-week
/auto-creative-refresh campaign Conversion_Campaign_01
```

## Integration Required

- ✅ Meta Ads API (pull ad data)
- ⚙️ Image gen API (Ideogram / OpenAI DALL-E) — optional auto-render
- ✅ Brand guide reference (`brand-guide-example.md`)

## Next Step

Sau khi gen creatives:
- Anh chị approve briefs hoặc adjust
- Send tới designer (paid) HOẶC self-render với AI tool
- Upload Meta Ads Library
- Setup A/B test campaign
- Monitor qua `/auto-daily-ops`

---

🐹 Ads Lead lead. Anh chị cần content-specific tweak: ping `/agent-content`.

