---
description: 🎬 Gen Vietnamese video script + B-roll prompts cho captions.ai workflow
argument-hint: "[topic] [duration]"
---

# /agent-video-captions [topic] [duration]

> **Premium command** — Content Ops + Captions.ai skill collaborate.
> Output: Vietnamese script + B-roll prompts ready paste vào captions.ai.

## Workflow

1. Em analyze topic + intent
2. Pick hook style (pain/curiosity/proof/number/urgency)
3. Structure script (60s default, or custom duration)
4. Gen 5-6 B-roll prompts theo scene
5. Suggest captions.ai settings (avatar, voiceover, B-roll mode)
6. Output ready-to-paste cho captions.ai Studio

## Arguments

- `topic`: Chủ đề video (e.g., "AI Agent Kit Pro 699K", "Why TikTok over Meta")
- `duration` (optional): `30s` | `60s` (default) | `90s`

## Output Format

```markdown
## 🎬 CAPTIONS.AI VIDEO — [Topic]

### 🎯 Hook (3 seconds)
> "[Vietnamese hook sentence]"
> Type: [Pain/Curiosity/Number/Proof/Urgency]
> Predicted 3s-retention: [%]

### 📝 Full Script (60s)

[Time-stamped script với voiceover + B-roll directions]

### 🎨 B-Roll Prompts (5-6 scenes)

**Scene 1** (0-3s)
[Detailed prompt cho captions.ai AI generator]

**Scene 2** (3-12s)
[...]

...

### 📱 Caption Text Overlays
[Time-stamped text overlays cho captions.ai]

### ⚙️ Captions.ai Settings
- Mode: [Talking Head / B-roll Only / Hybrid]
- AI Avatar: [recommendation if Talking Head]
- Voiceover: [Vietnamese accent / English / hybrid]
- Eye Contact AI: [ON/OFF]
- Background music: [genre + BPM]

### 📐 Export
1080×1920 @ 30fps · MP4 · 8 Mbps

### 🎯 Best Platform
[Reels / TikTok / Shorts] — posting time [recommendation]

### 📊 Performance Prediction
- Hook strength: [Strong/Medium/Weak]
- Watch-through estimate: [%]
- Expected engagement rate: [%]
```

## Manual Trigger Examples

```
/agent-video-captions Kit Pro 699K
/agent-video-captions Tại sao TikTok hơn Meta 30s
/agent-video-captions Customer success Tuấn 90s
/agent-video-captions Anti-pattern Solopreneur thường mắc
```

## Integration with Captions.ai

1. **AI Studio mode**: Paste script vào Captions Studio → chọn AI avatar → render
2. **Voiceover mode**: Khách thu giọng + upload, captions auto-add B-roll
3. **Hybrid**: Founder talking head + AI B-roll fill scenes

### Captions.ai Pricing (2026)
- **Free**: 5 videos/tháng, có watermark
- **Pro $24/tháng**: Unlimited, no watermark — em recommend cho creator solo
- **Studio $69/tháng**: Team + API + advanced — agency tier

## Skill Activation

Command này load:
- `skills/captions-ai-video-gen/SKILL.md` — main methodology
- `skills/captions-ai-video-gen/references/vietnamese-hook-library.md` — 50 hooks
- `skills/captions-ai-video-gen/references/b-roll-prompt-templates.md` — B-roll library

Coordinator: **Content Ops** (Content Operations) primary owner.
Validation: Brand voice check qua `brand-guide-example.md`.

## Next Step

Sau khi gen video assets:
1. Khách paste vào captions.ai Studio → render
2. Trigger `/agent-content-ops schedule [video] Reels Mon 9AM` để cross-post
3. Monitor performance qua `/auto-daily-ops` next day
4. Refresh sau 7 ngày dựa Ads Lead's CTR analysis

---

🐹 Content Ops + Captions.ai = video pipeline tự động hoá. Anh chị chỉ paste + click.
