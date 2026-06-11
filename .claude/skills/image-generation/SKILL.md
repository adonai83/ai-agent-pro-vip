---
name: image-generation
description: Gen hình ảnh trực tiếp từ Claude Code — Ideogram (text-in-image), DALL-E 3, Flux (Replicate) — save PNG ngay vào folder
---

# Image Generation Skill — Premium

> **Purpose**: Claude Code call API gen image trực tiếp → save PNG vào folder.
> Khách không cần copy prompt → paste UI web → download → re-upload nữa.

## 3 Providers Supported

| Provider | Strength | Pricing | Vietnamese text |
|----------|----------|---------|-----------------|
| **Ideogram** ⭐ | Text-in-image, ad creative | $8/tháng (400 imgs) | ✅ Excellent |
| **DALL-E 3** | Aesthetic, premium quality | $0.04/image | ❌ Renders ngược |
| **Flux Schnell** (Replicate) | Cost, speed | $0.003/image | ⚠️ Limited |

→ **Em recommend Ideogram primary** cho Vietnamese ads creative.

## Setup (1 lần)

### Option A — Ideogram (Recommended)

1. Vào https://ideogram.ai → Sign up → upgrade Pro ($8/tháng)
2. Vào https://developer.ideogram.ai → Generate API key
3. Set env var trong shell:

```bash
# Add to ~/.zshrc (Mac) hoặc ~/.bashrc (Linux) hoặc System env (Windows)
export IDEOGRAM_API_KEY="your_key_here"
```

4. Reload shell: `source ~/.zshrc`

### Option B — DALL-E 3 (OpenAI)

1. Vào https://platform.openai.com → API keys → Create
2. Add credit ($5 minimum)
3. Set env:
```bash
export OPENAI_API_KEY="sk-..."
```

### Option C — Flux Schnell (Replicate)

1. Vào https://replicate.com → Sign up
2. Add billing card
3. Get API token: https://replicate.com/account/api-tokens
4. Set env:
```bash
export REPLICATE_API_TOKEN="r8_..."
```

## Usage trong Claude Code

### Cơ bản
```
/agent-image gen ad creative cho Kit Pro 699K, angle pain-first
```

Claude sẽ:
1. Optimize prompt từ user request (apply brand guide)
2. Call Ideogram API qua bash
3. Download PNG về `images/[timestamp].png`
4. Display preview path
5. Report file location

### Advanced với specific provider
```
/agent-image gen [prompt] --provider=dall-e
/agent-image gen [prompt] --provider=flux
/agent-image gen [prompt] --size=1024x1792 --style=cinematic
```

### Batch generation
```
/agent-image batch 5 variations of "Vietnamese founder at laptop"
```

→ Em gen 5 prompts variation, call API 5 lần, save 5 PNG.

## Bash Implementation Templates

### Ideogram API call

```bash
curl -X POST "https://api.ideogram.ai/generate" \
  -H "Api-Key: $IDEOGRAM_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "image_request": {
      "prompt": "[OPTIMIZED PROMPT HERE]",
      "aspect_ratio": "ASPECT_9_16",
      "model": "V_2",
      "magic_prompt_option": "AUTO",
      "style_type": "DESIGN"
    }
  }' > response.json

# Extract image URL + download
IMAGE_URL=$(node -e "console.log(JSON.parse(require('fs').readFileSync('response.json','utf8')).data[0].url)")
curl -s -o "images/$(date +%s).png" "$IMAGE_URL"
```

### DALL-E 3 API call

```bash
curl -X POST "https://api.openai.com/v1/images/generations" \
  -H "Authorization: Bearer $OPENAI_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "dall-e-3",
    "prompt": "[PROMPT]",
    "n": 1,
    "size": "1024x1792",
    "quality": "hd",
    "style": "vivid"
  }' > response.json

IMAGE_URL=$(node -e "console.log(JSON.parse(require('fs').readFileSync('response.json','utf8')).data[0].url)")
curl -s -o "images/$(date +%s).png" "$IMAGE_URL"
```

### Flux Schnell (Replicate)

```bash
# Start prediction
PRED_ID=$(curl -s -X POST "https://api.replicate.com/v1/predictions" \
  -H "Authorization: Token $REPLICATE_API_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "version": "black-forest-labs/flux-schnell",
    "input": {
      "prompt": "[PROMPT]",
      "aspect_ratio": "9:16",
      "output_format": "png",
      "num_outputs": 1
    }
  }' | node -e "console.log(JSON.parse(require('fs').readFileSync('/dev/stdin','utf8')).id)")

# Poll until done (Flux Schnell ~2-4 seconds)
sleep 4
RESULT=$(curl -s "https://api.replicate.com/v1/predictions/$PRED_ID" \
  -H "Authorization: Token $REPLICATE_API_TOKEN")
IMAGE_URL=$(echo "$RESULT" | node -e "console.log(JSON.parse(require('fs').readFileSync('/dev/stdin','utf8')).output[0])")
curl -s -o "images/$(date +%s).png" "$IMAGE_URL"
```

## Prompt Optimization Pipeline

Em (Claude) tự apply 4 layers cho mỗi gen:

### Layer 1 — User Intent
"Gen ad creative cho Kit Pro pain-first" → high-level intent

### Layer 2 — Brand Context
Load `brand-guide-example.md` cho:
- Color palette (violet + fuchsia + cyan)
- Typography style
- Mood (futuristic + warm)
- Forbidden phrases/visuals

### Layer 3 — Platform Spec
Detect target platform:
- FB Feed: 1:1 square
- Reels/TikTok: 9:16 vertical
- IG Stories: 9:16
- LinkedIn: 1.91:1
- Twitter: 16:9

### Layer 4 — Provider Optimization
Tune prompt theo provider:
- Ideogram: include "TEXT: '[exact Vietnamese text]'"
- DALL-E: emphasize style adjectives
- Flux: shorter, denser prompt

## Example Conversation

**User**: `/agent-image gen ad creative cho Kit Pro 699K target Solopreneur VN 30s, pain angle "đã đốt tiền khoá học"`

**Claude (Content Ops + image-generation skill)**:
> 🎨 Generating image cho anh chị...
>
> **Optimized prompt** (Ideogram):
> ```
> Vietnamese male solopreneur, 30s, sitting at messy desk piled with online course receipts,
> staring at empty laptop bank balance screen, dimly lit home office, golden hour window light,
> mood: defeated but determined, style: cinematic photo, vertical 9:16,
> color palette: warm amber + deep violet, NO TEXT, NO LOGOS
> ```
>
> **Settings**: Ideogram V_2 · Aspect 9:16 · Style DESIGN · Magic Prompt AUTO
>
> 📡 Calling Ideogram API...
> ✅ Downloaded: `images/1717209600-pain-solopreneur.png`
>
> 📊 Stats:
> - Generation time: 8.3s
> - Cost: $0.02 (Pro tier credit)
> - File size: 2.4 MB
> - Resolution: 1024×1792
>
> 💡 Variations: anh chị có muốn em gen 2 alt versions với:
> - Different time of day (morning hopeful vs evening defeat)
> - Different age range (40s established vs 25s starting)
>
> Gõ: `/agent-image variations` để gen thêm 2 versions.

## Cost Management

Daily/Monthly budget tracking:

| Provider | $1 budget |
|----------|-----------|
| Ideogram Pro | 50 images |
| DALL-E 3 HD | 13 images |
| Flux Schnell | 333 images |

**Recommend**:
- Ad creative production: Ideogram ($8/tháng unlimited)
- Premium hero images: DALL-E 3 ($0.04/image)
- Volume testing: Flux Schnell ($0.003/image)

## Output Folder Structure

```
[project-root]/images/
├── 1717209600-pain-solopreneur.png
├── 1717209601-pain-solopreneur-var2.png
├── 1717209602-curiosity-ai-comparison.png
└── archive/
    └── older-images/
```

→ Em tự tạo folder `images/` nếu chưa có.

## Integration với Other Agents

**Content Ops** (Content Ops) primary owner — gọi skill khi cần ad creative.

**Ads Lead** (Media Buyer) request creative refresh → Content Ops → image-generation → output PNG.

**CS Lead** (Customer Ops) request testimonial visual → Content Ops → image-generation.

## Troubleshoot

### "IDEOGRAM_API_KEY not set"
- Verify env: `echo $IDEOGRAM_API_KEY`
- Reload shell: `source ~/.zshrc`
- Add to permanent shell config

### "API rate limit"
- Ideogram Pro: 60 imgs/hour
- DALL-E 3: 7 imgs/minute (Tier 1)
- Flux: 500 reqs/minute

### Image quality kém
- Specify style adjective: "cinematic", "photorealistic", "editorial"
- Add lighting: "golden hour", "studio lighting"
- Increase quality: DALL-E `"quality": "hd"`

### Vietnamese text render ngược
- Use Ideogram (best support)
- DALL-E 3: limited support (50% accuracy)
- Flux: NO text rendering — use as background only

---

🐹 Skill này cho phép khách gen image NGAY trong Claude Code session. Không cần switch tab UI web nữa.
