---
description: 🎨 Khám phá brand DNA — voice + values + archetype
argument-hint: [step or full]
---
Build complete brand guideline for your business or run a specific step.

<args>$ARGUMENTS</args>

## Actions
- `full` - End-to-end brand build (discovery + visual + voice + sync)
- `discovery` - Phase 1: extract brand DNA only
- `visual` - Phase 2: visual identity only (needs discovery done)
- `voice` - Phase 3: brand voice only (needs discovery done)

## Process
1. Activate Brand Agent
2. Use Brand Discovery, Visual Identity, Brand Voice, Content-Brand Sync skills as needed
3. Output: Complete brand guideline document
4. Update other agents' context with brand rules

## Examples
- `/agent-brand full` — Complete brand build from zero in 1 session (60-90 min)
- `/agent-brand discovery` — Just extract brand DNA (15 min) — start here if new brand
- `/agent-brand visual` — Color palette + typography + logo direction (30 min)
- `/agent-brand voice` — Tone, vocabulary, channel-specific voice (30 min)

## Tips
- Run `discovery` FIRST — without brand DNA, visual/agent-voice work is guesswork
- Be specific in answers — "innovative + modern" mean nothing, "irreverent + data-obsessed" is usable
- Pick ONE archetype primary (max 2) — multi-archetype = confused brand
- After complete build, run `/agent-brand-check` regularly to prevent drift

## ✅ Next Step

After setting up brand:
1. **`/agent-voice [channel]`** — Define tone + vocabulary per platform (FB/IG/LinkedIn)
2. **`/agent-visual palette`** — Build color palette + typography từ brand DNA
3. **`/agent-brand-check`** — Audit existing content có match brand không

→ **Full workflow chain**: **`/agent-brand`** → `/agent-voice` → `/agent-visual` → `/agent-brand-check` → `/agent-content` → `/agent-sales-page`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-brand` giúp anh chị **build brand guideline foundational** — DNA, visual identity, voice — trước khi viết bất cứ content/agent-copy nào.

Brand Agent sẽ extract qua 3 phase:
- **Phase 1: Discovery** — Brand DNA (purpose, values, archetype, positioning)
- **Phase 2: Visual** — Color palette, typography, logo direction, mood board
- **Phase 3: Voice** — Tone, vocabulary, do's & don'ts, channel-specific voice

Output là **brand guideline document** (single source of truth) — mọi agent khác (Conversion, Attraction, Insights) sẽ reference document này để giữ consistency.

Khác biệt với DIY: agent dùng framework **Brand Archetype 12 types** (Hero, Sage, Outlaw, Magician...) — không phải "pick màu đẹp + chọn font hay".

### ⏱️ Thời gian

- **Discovery only**: 15-20 phút
- **Visual only**: 20-30 phút (cần discovery xong)
- **Voice only**: 25-30 phút (cần discovery xong)
- **Full build**: 60-90 phút end-to-end

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Brand mới hoàn toàn, chưa có identity
- Brand cũ "drift" — mỗi post tone khác nhau, không recognizable
- Sắp launch sản phẩm mới cần positioning
- Hire designer nhưng cần brief rõ ràng
- Audit existing brand cũ + refresh

❌ **KHÔNG dùng khi:**
- Chỉ cần 1 logo concept (dùng `/agent-visual logo` thay)
- Chỉ audit 1 piece content (dùng `/agent-brand-check` thay)
- Chưa có business model rõ ràng (chạy `/agent-research` + `/agent-offer` trước)

### 🚀 Step-by-step walkthrough

**Bước 1: Quyết định scope**

| Tình huống | Command |
|-----------|---------|
| Brand mới, full build | `/agent-brand full` (60-90 min) |
| Đã có visual nhưng voice yếu | `/agent-brand voice` (30 min) |
| Đã có voice + DNA nhưng cần visual | `/agent-brand visual` (30 min) |
| Discovery only để think về brand | `/agent-brand discovery` (15 min) |

**Bước 2: Chuẩn bị input trước khi run**

Brand Agent sẽ ask:
- Tên brand + tagline (nếu có)
- 3-5 sản phẩm/service chính
- Target audience (đã có từ `/agent-research`)
- 3 brand anh chị admire + lý do
- 3 brand muốn tránh + lý do
- Adjective describe brand (vd: "playful + smart + honest")

**Bước 3: Run command**

```
/agent-brand full
```

**Bước 4: Trả lời 8-12 câu Discovery questions**

Sample questions:
> 🤖 Brand Agent: Em build brand DNA. 12 câu (10-15 phút):
> 1. Anh chị start brand này vì lý do gì (besides money)?
> 2. Mission statement 1 dòng?
> 3. 3 values quan trọng nhất?
> 4. Brand archetype gần nhất: Hero / Sage / Outlaw / Magician / 
>    Lover / Jester / Caregiver / Ruler / Creator / Innocent / 
>    Explorer / Everyman?
> 5. Positioning: chỗ đứng khác đối thủ là gì?
> [...]

→ Trả lời cụ thể, KHÔNG generic ("good quality" / "innovative" — useless)

**Bước 5: Agent generate Phase 2 - Visual Identity**

Output:
```
🎨 VISUAL IDENTITY — [Brand Name]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎨 PRIMARY COLORS (3):
- Brand Black: #0A0A0A (90% usage)
- Energy Yellow: #FFD60A (CTA only)
- Trust Blue: #0066FF (links, hover)

🌈 SECONDARY (5):
- [hex codes + use case]

🔤 TYPOGRAPHY:
- Headings: Manrope Bold (Vietnamese-friendly)
- Body: Be Vietnam Pro Regular
- Display: Space Grotesk (hero only)

🎯 LOGO DIRECTION: Wordmark, no symbol
- Geometric sans-serif
- All lowercase
- Custom 'a' với hidden detail [...]
```

**Bước 6: Agent generate Phase 3 - Brand Voice**

Output:
```
🎤 BRAND VOICE — [Brand Name]
━━━━━━━━━━━━━━━━━━━━━━━━━━━

📣 TONE: Confident but humble, data-backed, no fluff
   
✅ DO:
- "247 học viên đạt 7.0+" (specific number)
- "Em build cái này vì..." (transparent reasoning)
- Question-led headlines

❌ DON'T:
- "Bùng nổ!", "Sốc!", "Tuyệt vời!" (hype words)
- Emoji spam 🔥💯⭐ (max 1-2 per post)
- "Chuyên gia hàng đầu" (claim without proof)

📱 CHANNEL VOICE:
- Facebook: storytelling + emoji moderate
- LinkedIn: data-backed + zero emoji
- TikTok: punchy + slang OK
- Email: conversational + warm
```

**Bước 7: Save output thành brand guideline document**

Save vào Notion/Drive — mọi command tương lai (`/agent-content`, `/agent-copy`, `/agent-sales-page`) sẽ reference document này.

### 💡 Real-world example

**Input:**
```
/agent-brand full
```

Cho brand: coaching freelance copywriting cho người Việt 25-35 tuổi.

**Conversation:**
```
Anh chị: /agent-brand full

🤖 Brand Agent: Build full brand cho [tên brand]. Em ask 12 câu discovery.

Q1: Brand name + tagline (nếu có)?
Anh chị: "Copy Mastery VN" — chưa có tagline

Q2: Anh chị start vì lý do gì besides money?
Anh chị: "Em từng đi làm copywriter agency 5 năm - thấy hệ thống 
        đào tạo VN cho copywriter freelance còn thiếu. Em muốn 
        build framework để người mới có thể skip 2-3 năm trial-error"

Q3: Mission 1 dòng?
Anh chị: "Help Vietnamese copywriters earn 30M+/tháng trong 6 tháng"

[Q4-12...]

🤖 Brand Agent: Perfect. Em phân tích:

   💎 BRAND DNA
   - Archetype: Sage (teacher/mentor) primary + Hero secondary
   - Positioning: "The data-backed path to copywriter freelance success"
   - Values: Specificity, Transparency, Results-first
   - Voice: Confident teacher, không hype, evidence-led

   [Phase 2 Visual + Phase 3 Voice tiếp theo...]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Pick 3+ archetype primary | Confused brand, không recognizable | MAX 2 archetype (1 primary + 1 supporting) |
| Adjective generic ("innovative, modern") | Visual + voice không actionable | Specific: "irreverent + data-obsessed + slightly arrogant" |
| Skip discovery phase, jump thẳng visual | Visual không có purpose, dễ drift | DISCOVERY FIRST — luôn |
| Copy brand admire 100% | Lose differentiation | Học framework, không copy execution |
| Không save guideline document | Mỗi content/agent-copy tương lai inconsistent | Save Notion/Drive — single source of truth |
| Skip Vietnamese diacritical font check | Khách thấy lỗi ơ/ô/ư/đ | Mandatory: test font với "Việt Nam" full diacritic |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Output Phase 1 too generic | Re-run với detail hơn ở Q3-5 (values + archetype + positioning) |
| Visual không feel "anh chị" | Re-run `/agent-visual palette` với explicit mood reference (vd "Apple-clean nhưng warm hơn") |
| Voice output cứng nhắc | Add: "voice should be 70% professional + 30% playful" hoặc paste 2-3 sample post của anh chị |
| Brand drift sau 1-2 tháng | Chạy `/agent-brand-check sweep last-30-days` quarterly |

### 🎓 Pro tips

- **Discovery > Visual > Voice** — order matters, không skip
- **1 primary archetype** — Hero, Sage, Outlaw... pick 1, support max 1
- **"Brand admire" exercise** — list 3 brand anh chị love → analyze WHY → extract pattern cho brand mình
- **Save Notion brand book** — link mọi command tương lai về document này
- **Quarterly audit** với `/agent-brand-check sweep` — prevent drift trước khi too late
- **Vietnamese-friendly fonts mandatory**: Be Vietnam Pro, Manrope, Inter, Roboto (không phải Playfair, Lobster — break diacritic)

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-voice [channel]`** | Refine voice per platform (FB / LinkedIn / TikTok) |
| **`/agent-visual [element]`** | Refine specific element (palette / typography / logo) |
| **`/agent-brand-check`** | Audit existing content có match brand không |
| **`/agent-content`** | Tạo content đợt mới với brand guidelines applied |
| **`/agent-sales-page`** | Sales page sẽ pull brand voice + visual automatic |

### 📐 Workflow integration

```
Brand Foundation Phase (run 1 lần, reference forever):
  /agent-research [ngách]
       ↓
  /agent-offer [sản phẩm]
       ↓
  /agent-brand full          ← anh chị đang ở đây
       ├── Phase 1: Discovery (15 min)
       ├── Phase 2: Visual (30 min)
       └── Phase 3: Voice (30 min)
       ↓
  [Save brand guideline document]
       ↓
  /agent-brand-check (quarterly audit)
       ↓
  /agent-content, /agent-copy, /agent-sales-page → all reference brand
```
