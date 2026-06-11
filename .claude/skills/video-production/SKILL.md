---
name: video-production
description: "End-to-end short-form video production for Vietnamese sellers — orchestrates script, AI visuals/B-roll, Vietnamese voiceover, editing and captions across CapCut, captions.ai, HeyGen, Veo/Kling, ElevenLabs; exports to Reels/TikTok/Shorts specs"
version: 1.0.0
category: attraction
tags: [video, short-form, reels, tiktok, shorts, capcut, captions-ai, avatar, voiceover, b-roll, ai-video]
---

# Video Production Skill

## When to Use This Skill

Activate when the user wants a **finished video**, not just a script — Reels/TikTok/Shorts for selling, awareness, or how-to. Pairs with `captions-ai-video-gen` (script + B-roll prompts) and `image-generation` (thumbnails/B-roll stills).

## The 6-Step Pipeline

1. **Script** — Hook (first 3s decides everything) + Body (demo/proof/story) + CTA. Use `captions-ai-video-gen` or `copywriting`.
2. **Visual mode** — pick by the user's resources:
   - **Avatar AI** (ngại lên hình): HeyGen / captions.ai / Synthesia
   - **Self-shot + B-roll** (có điện thoại): film talking-head, add B-roll
   - **B-roll AI** (no footage): Google Veo / Kling / Runway / Pika
   - **Product B-roll** (hàng vật lý): film/photo product + voiceover
3. **Voiceover** — Vietnamese TTS (Vbee, FPT.AI, ElevenLabs multilingual) OR real voice OR avatar speaks.
4. **Edit** — CapCut (free, VN-popular) or captions.ai (auto-caption + eye-contact correction). Cut to rhythm, on-screen text, b-roll overlay.
5. **Captions** — auto-subtitle MANDATORY (≈90% watch muted). CapCut/captions.ai auto-caption in Vietnamese.
6. **Export** — correct platform spec + strong first frame / thumbnail.

## Platform Export Specs

| Nền tảng | Tỉ lệ | Thời lượng tối ưu | Ghi chú |
|---|---|---|---|
| TikTok | 9:16 | 21-34s (bán hàng) | Hook 3s, trend audio nếu được |
| Reels (IG/FB) | 9:16 | 15-30s | Text-safe zone tránh UI |
| YouTube Shorts | 9:16 | ≤60s | Title + first frame quan trọng |
| YouTube (dài) | 16:9 | 3-8 phút | Cho how-to/review sâu |

## Hook Patterns (3s đầu)

- Vấn đề + ngược kỳ vọng: "Đừng mua [X] trước khi xem cái này"
- Kết quả trước: "Đây là cách em bán hết 200 đơn trong 3 ngày"
- Câu hỏi đúng nỗi đau (tránh personal-attribute, xem `ad-policy-check`)
- Demo tức thì: cận cảnh sản phẩm đang dùng

## Golden Rules

1. **3 giây đầu là sống/chết** — đặt cảnh/câu mạnh nhất lên đầu.
2. **Luôn có phụ đề** (xem tắt tiếng).
3. **Nhạc bản quyền sạch** (thư viện CapCut) — tránh strike/tắt tiếng.
4. **Rà claim** (`ad-policy-check`) trước khi dùng chạy ads — video sai claim = khoá account.
5. Video dọc 9:16 cho mọi nền tảng short-form.

## Coordinates With

- `captions-ai-video-gen` (script/B-roll prompts) · `image-generation` (thumbnail/B-roll)
- `ad-policy-check` (compliance trước ads) · `brand-voice`/`visual-identity` (đồng nhất)
- `tiktok-ads-optimizer` / `fb-ads-optimizer` (Spark Ads / creative)

## Anti-Patterns

- ❌ Video ngang 16:9 đăng TikTok/Reels (cắt UI, giảm reach)
- ❌ Không phụ đề
- ❌ Hook chậm (giới thiệu bản thân 10s đầu → rớt người xem)
- ❌ Claim "khỏi 100%/thu nhập đảm bảo" trong video chạy ads (dính policy)
