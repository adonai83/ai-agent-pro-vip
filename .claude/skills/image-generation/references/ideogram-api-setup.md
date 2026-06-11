# Ideogram API Setup — Step-by-step

> Em recommend Ideogram cho Vietnamese ad creative.
> Lý do: text-in-image support tốt nhất, giá $8/tháng unlimited, output 1024×1792 9:16 chuẩn cho Reels/TikTok.

## Bước 1: Sign up + Upgrade Pro (5 phút)

1. Vào https://ideogram.ai
2. Sign up Google / Email
3. Vào **Subscription** → chọn **Pro $8/month**
4. Tier Pro:
   - 400 image generations/tháng
   - Priority queue (gen 5-10s vs 30s free)
   - Commercial license
   - API access ⭐

## Bước 2: Generate API Key (2 phút)

1. Vào https://developer.ideogram.ai
2. Click **API Keys** → **+ New Key**
3. Name: "AI Agent Kit Pro Premium"
4. Copy key (format: `8a3b4c5d-...`)
5. Lưu cẩn thận — KHÔNG share

## Bước 3: Set Environment Variable

### macOS
```bash
# Open zsh config
nano ~/.zshrc

# Add line cuối file:
export IDEOGRAM_API_KEY="paste_your_key_here"

# Save: Ctrl+O, Enter, Ctrl+X
source ~/.zshrc

# Verify
echo $IDEOGRAM_API_KEY
```

### Windows (PowerShell)
```powershell
# Permanent
[Environment]::SetEnvironmentVariable("IDEOGRAM_API_KEY", "your_key_here", "User")

# Reload terminal
# Verify
$env:IDEOGRAM_API_KEY
```

### Linux (bash)
```bash
echo 'export IDEOGRAM_API_KEY="your_key_here"' >> ~/.bashrc
source ~/.bashrc
echo $IDEOGRAM_API_KEY
```

## Bước 4: Test API Call

```bash
curl -X POST "https://api.ideogram.ai/generate" \
  -H "Api-Key: $IDEOGRAM_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "image_request": {
      "prompt": "A modern Vietnamese cafe interior, golden hour lighting, photorealistic",
      "aspect_ratio": "ASPECT_9_16",
      "model": "V_2"
    }
  }'
```

→ Response sẽ có `data[0].url` chứa link image.

## Bước 5: Verify trong Claude Code

Mở Claude Code, gõ:
```
/agent-image gen test image: "modern Vietnamese coffee shop, cinematic"
```

→ Em (Claude) tự call API + download PNG về folder `images/`.

## API Reference Quick

### Endpoint
```
POST https://api.ideogram.ai/generate
```

### Headers
```
Api-Key: $IDEOGRAM_API_KEY
Content-Type: application/json
```

### Body Schema
```json
{
  "image_request": {
    "prompt": "string (required, max 1024 chars)",
    "aspect_ratio": "ASPECT_1_1 | ASPECT_9_16 | ASPECT_16_9 | ASPECT_3_4 | ASPECT_4_3 | ASPECT_10_16 | ASPECT_16_10",
    "model": "V_1 | V_1_TURBO | V_2 | V_2_TURBO",
    "magic_prompt_option": "AUTO | ON | OFF",
    "style_type": "GENERAL | REALISTIC | DESIGN | RENDER_3D | ANIME",
    "negative_prompt": "string (optional)",
    "seed": "integer (optional, for reproducible)"
  }
}
```

### Response
```json
{
  "created": "2026-06-01T02:30:00Z",
  "data": [
    {
      "prompt": "expanded prompt",
      "resolution": "1024x1792",
      "is_image_safe": true,
      "seed": 12345,
      "url": "https://ideogram.ai/api/images/[uuid].png",
      "style_type": "DESIGN"
    }
  ]
}
```

### Best Settings cho Vietnamese Ad Creative

| Field | Value | Why |
|-------|-------|-----|
| `model` | `V_2` | Latest, best quality |
| `aspect_ratio` | `ASPECT_9_16` | Reels/TikTok native |
| `style_type` | `DESIGN` | Optimized text + clean composition |
| `magic_prompt_option` | `AUTO` | Auto-enhance prompt |
| `negative_prompt` | `"text in foreign language, watermark, low quality"` | Avoid common issues |

### Style Type Comparison

- **GENERAL**: Versatile, default
- **REALISTIC**: Photo-realistic, good for product shots
- **DESIGN**: Ad creative, text overlay friendly ⭐
- **RENDER_3D**: 3D rendered look
- **ANIME**: Anime/manga style

## Pricing Detail

| Tier | Price | Generations | Best for |
|------|-------|-------------|----------|
| Free | $0 | 10/day, watermark, slow | Test only |
| Basic | $7/m | 400/month, no watermark | Hobby |
| **Plus** | **$16/m** | **1000/month, all features** | **Agency** ⭐ |
| Pro | $48/m | 3000/month + priority + API | High volume |

→ Em recommend **Plus tier** cho agency dùng nhiều brand.

## Rate Limits

- Free: 10 generations/day
- Paid: 60 generations/hour, 1000-3000/month theo tier
- Burst: 5 concurrent generations
- Reset: hourly window

## Troubleshoot

### "Invalid API Key"
- Verify key đầy đủ (UUID format)
- Re-generate trong developer console

### "Rate limit exceeded"
- Wait 1 hour
- Or upgrade tier

### Image quality kém
- Switch `model` từ V_1 → V_2
- Add style hints trong prompt
- Set `magic_prompt_option: AUTO`

### Vietnamese text bị lỗi font
- Use `style_type: DESIGN`
- Format: `TEXT: "exact Vietnamese phrase"` trong prompt
- Wrap text trong quotes giúp render đúng

---

🐹 Setup xong → Claude Code gen image inline, không cần switch UI nữa.
