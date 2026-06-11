---
description: 🎨 Gen hình ảnh trực tiếp từ Claude — Ideogram/DALL-E/Flux, save PNG vào folder
argument-hint: "[prompt] [--provider=ideogram|dalle|flux]"
---

# /agent-image [prompt] [--options]

> **Premium command** — Claude tự call API gen image, download PNG về folder.
> Không cần switch tab UI web nữa.

## Quick Examples

```
/agent-image gen ad creative cho Kit Pro 699K pain angle
/agent-image gen founder portrait Vietnamese male 30s
/agent-image gen 9:16 hero image Solopreneur lifestyle
/agent-image batch 5 variations of pain-first hook scene
```

## Setup Required (1 lần)

Trước khi dùng, anh chị setup API key (xem skill `image-generation`):

### Recommended: Ideogram ($8/tháng cho 400 imgs)
```bash
export IDEOGRAM_API_KEY="your_key"
```

### Alternative: DALL-E 3 ($0.04/image)
```bash
export OPENAI_API_KEY="sk-..."
```

### Cheap option: Flux Schnell ($0.003/image)
```bash
export REPLICATE_API_TOKEN="r8_..."
```

→ Đọc `skills/image-generation/references/ideogram-api-setup.md` cho hướng dẫn chi tiết.

## Workflow

Khi anh chị trigger command:

1. **Em analyze** topic + intent
2. **Em apply brand context** (color palette, mood, style từ brand-guide-example.md)
3. **Em optimize prompt** theo provider best practices
4. **Em call API** qua curl/bash
5. **Em save PNG** vào folder `images/[timestamp]-[topic].png`
6. **Em report** file path + cost + stats

## Output Format

```markdown
## 🎨 IMAGE GENERATED

### 📝 Final Prompt (sent to API)
[Optimized prompt with brand context]

### ⚙️ Settings
- Provider: [Ideogram V_2 / DALL-E 3 HD / Flux Schnell]
- Aspect: 9:16
- Style: DESIGN
- Magic prompt: AUTO

### 📁 Output
- File: `images/1717209600-pain-solopreneur.png`
- Size: 1024×1792 · 2.4 MB
- Generation time: 8.3s
- Cost: $0.02

### 💡 Variation Suggestions
[2-3 alt versions anh chị có thể request thêm]

### 🎯 Suggested Use
- Platform: FB/IG Reels
- Posting time: [recommendation]
- Pair with caption: [suggestion]
```

## Advanced Options

### Provider Selection
```
/agent-image gen [prompt] --provider=ideogram  (default, best Vietnamese text)
/agent-image gen [prompt] --provider=dalle     (best aesthetic, no Vietnamese text)
/agent-image gen [prompt] --provider=flux      (cheapest, fastest)
```

### Aspect Ratio
```
/agent-image gen [prompt] --aspect=1:1   (FB Feed)
/agent-image gen [prompt] --aspect=9:16  (Reels/TikTok, default)
/agent-image gen [prompt] --aspect=16:9  (LinkedIn/Twitter/Web)
/agent-image gen [prompt] --aspect=4:5   (IG Portrait)
```

### Style
```
/agent-image gen [prompt] --style=realistic   (photo)
/agent-image gen [prompt] --style=design      (ad creative, default)
/agent-image gen [prompt] --style=3d          (3D rendered)
/agent-image gen [prompt] --style=anime       (anime style)
```

### Batch Generation
```
/agent-image batch 5 [prompt]
```
→ Em gen 5 prompt variations + call API 5 lần + save 5 PNG files.

## Brand Context Auto-Apply

Em tự load `brand-guide-example.md` cho:
- ✅ Color palette: violet (#8b5cf6) + fuchsia (#ec4899) + cyan (#06b6d4)
- ✅ Mood: futuristic + warm
- ✅ Style: cinematic editorial
- ✅ Forbidden: no copyright brands, no trademark chars

Anh chị có thể override:
```
/agent-image gen [prompt] --brand=off  (skip brand context)
/agent-image gen [prompt] --colors="amber,navy"  (custom palette)
```

## Integration với Other Workflows

### From Content Ops (Content Ops)
Content Ops gen creative brief → call `/agent-image` với optimized prompt.

### From Ads Lead (Media Buyer)
Ads Lead recommend creative refresh → trigger `/auto-creative-refresh` → calls `/agent-image` batch.

### From `/agent-video-captions`
Video skill request B-roll scene image → call `/agent-image gen [scene description] --aspect=9:16`.

## Skill Loaded

Command này activate skill `image-generation/SKILL.md` + references:
- `references/ideogram-api-setup.md`
- `references/prompt-library-vietnamese.md`
- Optional: `references/dall-e-setup.md`, `references/flux-replicate-setup.md`

## Folder Structure

Em tự manage `images/` folder:
```
[your-project]/images/
├── 1717209600-pain-solopreneur.png  (timestamp + topic)
├── 1717209650-curiosity-ai.png
├── 1717209700-proof-tuan.png
└── archive/
    └── [old images moved sau 30 ngày]
```

## Cost Tracking

Em log mỗi gen vào `images/.cost-log.md`:
```
2026-06-01 02:30 · Ideogram V_2 · $0.02 · pain-solopreneur.png
2026-06-01 02:35 · Ideogram V_2 · $0.02 · curiosity-ai.png
```

→ Cuối tháng anh chị `cat images/.cost-log.md | wc -l` xem total generations.

## Next Step

Sau khi gen image:
1. Anh chị preview file qua Finder/Explorer (em report exact path)
2. Edit thêm nếu cần (Photoshop, Figma, Canva, captions.ai)
3. Upload Meta Ads / TikTok Ads / posts
4. Track performance qua `/auto-daily-ops`
5. Ads Lead analyze winner → trigger refresh nếu cần

---

🐹 Anh chị KHÔNG cần switch tab UI Ideogram/DALL-E nữa. Em gen ngay trong Claude Code session.
