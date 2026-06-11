---
description: 🖼️ Build visual identity — màu, font, layout
argument-hint: [element]
---
Design specific visual element (color palette, typography, logo concept) following brand guideline.

<args>$ARGUMENTS</args>

## Actions
- `palette` - Generate or refine color palette (3 primary + 5 secondary + neutrals)
- `typography` - Heading + body font pairing recommendation
- `logo [type]` - Logo direction (wordmark / symbol / combination)
- `mood-board` - Imagery style guide and reference brands

## Process
1. Activate Brand Agent
2. Use Visual Identity skill
3. Load Brand DNA from `/agent-brand discovery`
4. Generate visual element with hex codes, font names, mockups
5. Output: Visual asset description (text + Canva direction)

## Examples
- `/agent-visual palette` — Build 3 primary + 5 secondary color palette with hex
- `/agent-visual typography` — Recommend heading + body font pairing (Google Fonts)
- `/agent-visual logo wordmark` — Generate 3-5 wordmark logo concept descriptions
- `/agent-visual mood-board` — Imagery style + 5 reference brands

## Tips
- WCAG AA contrast (4.5:1 for text) is non-negotiable
- Always test Vietnamese diacritical rendering — many fonts break ô/ơ/ư/đ
- Recommended Vietnamese-friendly fonts: Be Vietnam Pro, Manrope, Inter, Roboto
- Logo: this provides DIRECTION not final art — hire designer or use Canva for final

## ✅ Next Step

After defining visual identity:
1. **`/agent-brand-check`** — Final audit toàn bộ brand identity (voice + visual + DNA)
2. **`/agent-landing-page [type]`** — Apply colors + typography vào landing page
3. **`/agent-content`** — Tạo visual content templates (Canva) với palette mới

→ **Full workflow chain**: `/agent-brand` → `/agent-voice` → **`/agent-visual`** → `/agent-brand-check` → `/agent-landing-page`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-visual` giúp anh chị **design specific visual element** (palette / typography / logo / mood-board) theo brand guideline đã thiết lập — không phải "pick màu đẹp random".

Brand Agent sẽ:
- **Pull brand DNA** từ `/agent-brand discovery`
- **Apply Visual Identity framework** (WCAG contrast, Vietnamese diacritical safe, archetype-matching)
- **Output actionable specs** (hex codes, Google Fonts names, Canva directions)

Đặc biệt critical cho VN market: **Vietnamese diacritical font check** — nhiều font đẹp nhưng break ô/ơ/ư/đ → khách thấy lỗi.

### ⏱️ Thời gian

- **Palette**: 15-20 phút
- **Typography**: 10-15 phút
- **Logo direction**: 20-30 phút
- **Mood-board**: 20-25 phút

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có brand DNA từ `/agent-brand discovery` → cần build visual
- Refresh palette/typography cũ
- Brief cho designer/Canva creator
- Build landing page → cần palette match brand
- Audit current visual có align với DNA không

❌ **KHÔNG dùng khi:**
- Chưa có brand DNA (chạy `/agent-brand discovery` trước)
- Cần final logo art (đây chỉ DIRECTION — hire designer cho final)
- Audit full identity (dùng `/agent-brand-check` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Verify Brand DNA đã có**

Pre-requisite: chạy `/agent-brand discovery` xong → có:
- Archetype (Hero / Sage / Outlaw / Magician...)
- Values + positioning
- Target audience
- 3 brands admire (reference)

**Bước 2: Pick element cần build**

| Element | Output |
|---------|--------|
| `palette` | 3 primary + 5 secondary + 3 neutrals (hex codes) |
| `typography` | Heading + body font pairing (Google Fonts) |
| `logo [type]` | 3-5 wordmark/symbol/combination concepts |
| `mood-board` | 5 reference brands + imagery style |

**Bước 3: Run command**

```
/agent-visual palette
```

**Bước 4: Brand Agent ask context**

> 🤖 Brand Agent: Em build palette. Pull DNA: Sage archetype + 
>   "data-backed + clean + slightly playful". Quick check:
>   1. Industry: coaching / e-commerce / SaaS / media?
>   2. Primary channel: FB / Instagram / LinkedIn / landing page?
>   3. Mood: warm / cool / vibrant / muted?

**Bước 5: Agent generate palette**

Output:
```
🎨 COLOR PALETTE — Copy Mastery VN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 PRIMARY (3):
1. Brand Black:    #0A0A0A    (90% usage — text, header)
2. Energy Yellow:  #FFD60A    (CTA, accent only — 5%)
3. Trust Blue:     #0066FF    (links, hover, secondary CTA — 5%)

🌈 SECONDARY (5):
4. Soft Gray:      #F5F5F5    (backgrounds)
5. Medium Gray:    #8E8E93    (subtitle, muted text)
6. Success Green:  #34C759    (positive, testimonial)
7. Warning Amber:  #FF9500    (urgency, scarcity)
8. Error Red:      #FF3B30    (error states only)

⚪ NEUTRALS (3):
9. White:          #FFFFFF
10. Off-white:     #FAFAFA
11. Deep Black:    #000000

📐 USAGE RULE (60-30-10):
- 60% neutral (white + off-white)
- 30% primary (brand black)
- 10% accent (yellow + blue)

♿ WCAG AA CHECK:
✅ Black on white: 21:1 (pass)
✅ Yellow on black: 14.5:1 (pass)
✅ Blue on white: 6.8:1 (pass)
⚠️ Yellow on white: 2.1:1 (FAIL — never use yellow text 
   on white background, only as bg or accent)

🎨 CANVA HEX LIST (paste directly):
#0A0A0A, #FFD60A, #0066FF, #F5F5F5, #8E8E93, 
#34C759, #FF9500, #FF3B30, #FFFFFF, #FAFAFA, #000000
```

**Bước 6: Save palette + apply**

Apply vào:
- Landing page (`/agent-landing-page` sẽ pull palette)
- Canva templates (paste hex list)
- Social content templates

### 💡 Real-world example

**Input:**
```
/agent-visual typography
```

Cho brand: coaching freelance VN (Sage archetype, mature audience 25-35).

**Conversation:**
```
Anh chị: /agent-visual typography

🤖 Brand Agent: Em recommend typography pairing. DNA pull:
   Sage + confident + clean. Audience 25-35 VN professional.
   
   🔤 TYPOGRAPHY RECOMMENDATION
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━

   📌 PAIRING #1 (RECOMMENDED — modern + VN-safe):
   - Heading: Manrope Bold (Google Fonts)
   - Body:    Be Vietnam Pro Regular
   - Display: Space Grotesk Bold (hero only)

   ✅ Vietnamese diacritical check:
      "Việt Nam ơi đó!" → render perfect ✓
   ✅ Mobile readability: tested at 14px ✓
   ✅ Hierarchy: Manrope 800 vs 400 = clear contrast ✓

   📌 PAIRING #2 (ALTERNATIVE — warmer):
   - Heading: Plus Jakarta Sans Bold
   - Body:    Inter Regular
   - Display: Cormorant Garamond (quote only)

   ⚠️ AVOID THESE FONTS FOR VN MARKET:
   - Playfair Display (break ơ/ô)
   - Lobster, Pacifico (script — bad VN diacritic)
   - Bebas Neue (no lowercase + bad VN)
   - Most "free Google" decorative fonts

   📥 IMPLEMENTATION:
   <link href="https://fonts.googleapis.com/css2?
      family=Manrope:wght@400;700;800
      &family=Be+Vietnam+Pro:wght@400;500;700
      &display=swap" rel="stylesheet">

   📐 TYPE SCALE (mobile-first):
   h1: 32px / 40px (mobile / desktop) — Manrope 800
   h2: 24px / 32px — Manrope 700
   h3: 20px / 24px — Manrope 700
   Body: 16px / 16px — Be Vietnam Pro 400
   Small: 14px / 14px — Be Vietnam Pro 400
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Pick font đẹp Google Fonts không check Vietnamese | Khách thấy lỗi ơ/ô/ư/đ | MANDATORY: test với "Việt Nam ơi đó!" trước khi pick |
| Palette 8+ màu primary | Visual chaotic, không recognizable | MAX 3 primary, 5 secondary, 3 neutrals |
| Skip WCAG AA contrast check | Text khó đọc, accessibility fail | Test text contrast 4.5:1 minimum, dùng webaim.org/contrast |
| Yellow/light color làm text trên white bg | Khách không đọc được CTA | Light accent chỉ dùng làm BACKGROUND hoặc ICON, không text |
| Logo concept = final art expectation | Disappointed khi cần production-ready | Đây là DIRECTION — hire designer Fiverr/Canva pro cho final |
| Không pull brand DNA trước | Visual không match archetype | Mandatory pre-requisite: `/agent-brand discovery` xong |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Palette không feel "anh chị" | Add explicit mood: `/agent-visual palette + warm + Vietnamese-cozy` hoặc reference 2-3 brand love |
| Typography break trên mobile | Re-check type scale — body minimum 16px, line-height 1.5+ |
| Logo concept quá generic | Re-run với explicit constraint: "must include detail referencing [story/value]" |
| Mood-board không cohesive | Re-run với specific category: "5 brand giáo dục VN cao cấp" thay vì "5 brand đẹp" |

### 🎓 Pro tips

- **Vietnamese-safe fonts**: Be Vietnam Pro, Manrope, Inter, Roboto, Plus Jakarta Sans, Open Sans
- **60-30-10 rule**: 60% neutral, 30% primary, 10% accent — đừng break
- **WCAG AA = non-negotiable** — 4.5:1 contrast cho text, dùng webaim.org/contrast checker
- **Mobile-first type scale** — 70% traffic VN từ mobile, body 16px minimum
- **Save palette hex list trong Notion** — paste vào mọi Canva/Figma project
- **Logo direction ≠ final art** — output là brief cho designer, không phải file SVG production
- **Test diacritical** với câu test: "Việt Nam ơi! Đẹp đẽ ướt át" — covers ơ/ô/ư/đ/ấ/ướ

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-brand discovery`** | Pre-requisite — setup DNA trước khi visual |
| **`/agent-brand-check`** | Full audit visual + voice + DNA |
| **`/agent-landing-page`** | Apply palette + typography vào landing page deployable |
| **`/agent-content`** | Build Canva templates với palette mới |
| **`/agent-voice`** | Voice match với visual identity |

### 📐 Workflow integration

```
Brand Foundation:
  /agent-research [ngách]
       ↓
  /agent-brand discovery     (DNA)
       ↓
  /agent-visual palette       ← anh chị đang ở đây
  /agent-visual typography
  /agent-visual logo wordmark
  /agent-visual mood-board
       ↓
  /agent-voice [channel]      (voice match với visual)
       ↓
  /agent-brand-check          (verify all aligned)
       ↓
  /agent-landing-page         (apply palette to HTML)
```
