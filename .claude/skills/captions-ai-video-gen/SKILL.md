---
name: captions-ai-video-gen
description: Generate Vietnamese video scripts + image prompts cho captions.ai workflow — short-form (Reels, TikTok, Shorts) với AI avatar, B-roll, eye-contact correction
---

# Captions.ai Video Generation Skill

> **Purpose**: Generate complete video production assets cho captions.ai (https://captions.ai) — 1 trong những AI video tool mạnh nhất 2026 cho short-form content.

## What Captions.ai Does

1. **AI Studio (Text-to-Video)** — paste script, AI avatar đọc + lip-sync
2. **Eye Contact AI** — gaze correction cho talking head videos
3. **Auto B-roll** — tự add stock + AI-generated B-roll theo script
4. **Auto Captions** — multi-language subtitles synced với audio
5. **Vertical Editor** — full 9:16 editor cho Reels/TikTok/Shorts

## Vietnamese Workflow (Recommended)

### Option A — Pure AI Avatar (Khách không cần quay)
1. Em (Claude) gen Vietnamese script + B-roll prompts
2. Khách paste vào captions.ai AI Studio
3. Chọn AI avatar gần với target persona
4. Captions auto-render + auto-caption
5. Export 9:16 video → upload Reels/TikTok

⚠️ **Limit**: AI avatar đọc tiếng Việt accent có thể không tự nhiên 100%.
→ **Best for**: B-roll-heavy content, voiceover OK với accent foreign.

### Option B — Founder Talking Head + Captions Edit
1. Khách quay video founder (smartphone OK)
2. Upload captions.ai
3. Apply: Eye Contact AI + Auto Captions + B-roll
4. Em gen B-roll prompts + caption text
5. Export

✅ **Recommended cho Vietnamese market** — natural accent + authority.

### Option C — Hybrid (Voiceover + B-roll)
1. Khách thu giọng riêng (smartphone OK)
2. Upload audio captions.ai
3. AI auto-generate B-roll visuals theo audio
4. Em gen scene-by-scene visual prompts
5. Export

→ Phù hợp introverted founders không muốn lên hình.

## Script Structure (60-second video)

```
[0-3s] HOOK — pattern interrupt, single sentence
[3-15s] SETUP — establish pain/curiosity
[15-45s] BODY — main message, 3 beats
[45-55s] PROOF — social proof / data / story
[55-60s] CTA — single action verb
```

## B-Roll Prompt Format (cho Captions.ai AI generator)

```
Style: cinematic / corporate / lifestyle / vlog
Aspect ratio: 9:16 (vertical)
Duration: 2-4 seconds per scene
Mood: [keyword e.g., "focused", "energetic", "calm"]
Visual elements: [specific objects/scenes]
Color palette: [reference brand-guide.md]
NO TEXT in image (captions tự render text overlay)
```

## Output Format

Khi user trigger captions.ai workflow, output theo template:

```markdown
## 🎬 CAPTIONS.AI VIDEO — [Topic]

### 📝 Script (Vietnamese, 60s)

**[0-3s] HOOK** (text overlay: bold, large)
> "[Hook sentence in Vietnamese]"
> 🎬 B-roll: [scene description]
> 🎤 Voiceover: [tone notes]

**[3-15s] SETUP**
> "[Setup script - 2-3 sentences]"
> 🎬 B-roll: [scene 2-3 visuals]

**[15-45s] BODY (3 beats)**
> Beat 1 (~10s): "[message 1]"
> 🎬 B-roll: [...]
>
> Beat 2 (~10s): "[message 2]"
> 🎬 B-roll: [...]
>
> Beat 3 (~10s): "[message 3]"
> 🎬 B-roll: [...]

**[45-55s] PROOF**
> "[Social proof / data point]"
> 🎬 B-roll: [proof visual]

**[55-60s] CTA**
> "[Call to action - 5 từ max]"
> 🎬 B-roll: [product visual or screen]

### 🎨 B-Roll Prompts (cho Captions.ai AI Studio)

**Scene 1**: [Detailed prompt cho captions.ai image gen]
**Scene 2**: [...]
**Scene 3**: [...]
**Scene 4**: [...]
**Scene 5**: [...]

### 📱 Captions Text Overlays

| Time | Text | Style |
|------|------|-------|
| 0-3s | "[Hook bold]" | Large, top center |
| 3-8s | "[Setup keyword]" | Medium, bottom |
| ...  | ... | ... |

### 🎯 Captions.ai Settings (recommended)

- AI Studio mode: [Talking Head / B-roll Only / Hybrid]
- Avatar: [if Option A — recommend specific avatar style]
- Voiceover: [language + accent if AI voice]
- Eye Contact AI: [ON if footage uploaded]
- Auto Captions: ON · Style: Bold + Background
- Background music: [genre + mood]

### 📐 Export Settings

- Resolution: 1080×1920 (9:16)
- Framerate: 30fps
- Bitrate: 8-10 Mbps
- Format: MP4 (H.264)

### 📊 Performance Prediction

- Hook strength: [Strong/Medium/Weak]
- Watch-through estimate: [60-75% / 40-60% / <40%]
- Best platform: [Reels / TikTok / Shorts / All]
- Posting time: [recommended]
```

## Integration với Content Ops (Premium Operations Agent)

Content Ops triggers captions.ai workflow khi:
- Anh chị request video content (Reels/TikTok/Shorts)
- Creative refresh detect static image fatigue
- Ads Lead recommend video angle cho ad creative

Content Ops + captions.ai output flow:
```
Ads Lead analyze winner pattern
  ↓
Content Ops structure video script (this skill)
  ↓
Khách paste vào captions.ai Studio
  ↓
Captions.ai render → khách review
  ↓
Content Ops schedule post FB/IG/TikTok
```

## References

- `references/vietnamese-hook-library.md` — 50+ hook templates Vietnamese
- `references/b-roll-prompt-templates.md` — B-roll prompt library
- `references/captions-ai-workflow-guide.md` — step-by-step captions.ai

## Pricing Note

Captions.ai pricing (2026):
- Free: 5 videos/month, watermark
- Pro: $24/month — unlimited, no watermark
- Studio: $69/month — team + advanced features

→ Recommend khách Pro $24/tháng cho creator solo, Studio cho agency.

---

🐹 Skill này dùng kèm Content Ops agent — đầu ra script + image prompts ready cho captions.ai workflow.
