---
description: ✅ Audit brand consistency trên toàn site
argument-hint: [content or url]
---
Check if content matches established brand guideline — voice, visual, message, channel.

<args>$ARGUMENTS</args>

## Actions
- `[content]` - Quick check (30 seconds) — top 3 issues + rewrite suggestion
- `full [content]` - Full audit (5 min) — all 4 axes scored + detailed rewrite
- `sweep [folder]` - Audit batch of content (10-50 pieces) — identify drift patterns

## Process
1. Activate Brand Agent
2. Use Content-Brand Sync skill
3. Load brand guideline (single source of truth)
4. Check content on 4 axes: voice, visual, message, channel
5. Output: Score 1-10 + issues + rewrite

## Examples
- `/agent-brand-check "Bài FB post here..."` — Quick check on a post
- `/agent-brand-check full "[sales page copy]"` — Full audit before publishing
- `/agent-brand-check sweep last-30-days` — Audit recent content for drift patterns

## Tips
- Run BEFORE publishing — easier to fix in draft than post-launch
- Score 7+ = ship-ready, 5-6 = needs edits, <5 = rewrite
- Look for systemic drift — if 30%+ content drifts, brand guideline may need update
- Don't just flag — always provide rewrite suggestion

## ✅ Next Step

After brand audit:
1. **`/agent-content`** — Tạo content đợt mới đã apply brand đúng
2. **`/agent-copy`** — Re-write sections bị flag drift
3. **`/agent-voice`** — Refine brand voice guide nếu phát hiện systematic drift

→ **Full workflow chain**: `/agent-brand` → `/agent-voice` → `/agent-visual` → **`/agent-brand-check`** → `/agent-content` → `/agent-sales-page`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-brand-check` là **QA tool** giúp anh chị audit content trước khi publish — đảm bảo mọi piece content match brand guideline trên 4 axes: **voice, visual, message, channel**.

Brand Agent sẽ score 1-10 + identify issues + provide rewrite.

3 modes:
- **Quick check** (30s): Top 3 issues + 1 rewrite — dùng cho daily content
- **Full audit** (5 min): All 4 axes scored + detailed rewrite — dùng cho sales page launch
- **Sweep** (10 min for 10-50 pieces): Identify drift PATTERN — dùng quarterly review

Khác `/agent-voice audit` (chỉ check voice) — `/agent-brand-check` covers 4 axes (voice + visual + message + channel).

### ⏱️ Thời gian

- **Quick check**: 30 giây
- **Full audit**: 5 phút
- **Sweep batch**: 10-15 phút cho 10-50 pieces

### 📋 Khi nào dùng

✅ **Dùng khi:**
- BEFORE publish — quick check 30s mỗi post
- Sales page launch — full audit
- Quarterly brand review — sweep last 30/90 days
- Team member viết content — verify match brand
- Notice brand drift — sweep để identify pattern

❌ **KHÔNG dùng khi:**
- Chưa có brand guideline (chạy `/agent-brand full` trước)
- Chỉ check 1 yếu tố cụ thể (dùng `/agent-voice audit` hoặc `/agent-visual` thay)
- Cần generate content mới (dùng `/agent-content` hoặc `/agent-copy` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Verify brand guideline đã có**

Pre-requisite: chạy `/agent-brand full` xong → có brand guideline document với:
- Voice: tone + do's/don'ts
- Visual: palette + typography
- Message: positioning + values
- Channel: per-platform adjustments

**Bước 2: Pick mode**

| Tình huống | Mode |
|-----------|------|
| Sắp publish 1 FB post | `/agent-brand-check "[paste post]"` (quick) |
| Sales page sắp launch | `/agent-brand-check full "[paste copy]"` |
| Quarterly review 30-90 ngày content | `/agent-brand-check sweep last-30-days` |

**Bước 3: Run command với content**

```
/agent-brand-check "Anh chị ơi! BÙNG NỔ! Khoá học HOT nhất 2026 đây! 
              Đăng ký ngay 🔥🔥🔥💯💯⭐⭐ — giảm SỐC 90%!"
```

**Bước 4: Agent score + identify issues**

Output (quick mode):
```
🔍 BRAND CHECK — QUICK
━━━━━━━━━━━━━━━━━━━━━━

📊 Score: 3/10 (Major drift — needs rewrite)

❌ TOP 3 ISSUES:

1. VOICE DRIFT: 4 hype words violate "no hype" rule
   - "BÙNG NỔ", "HOT", "SỐC", "💯"
   → Brand voice: confident + data-backed, không hype

2. EMOJI SPAM: 5 emoji exceed "max 2 per post" rule
   - 🔥🔥🔥💯💯⭐⭐
   → Reduce to 1-2 functional emoji

3. CLAIM WITHOUT EVIDENCE: "HOT nhất 2026"
   - Generic superlative, no proof
   → Brand rule: claim must have data

🔄 REWRITE:
"Anh chị — em mở batch tháng 5, 10 slots.
Mentee tháng 4 thu trung bình 28M.
Slot batch trong comment 👇"

📊 Score after rewrite: 8/10 ✓
```

**Bước 5: Apply rewrite + verify**

Copy rewrite version → publish.

### 💡 Real-world example

**Full audit input:**
```
/agent-brand-check full "[paste sales page copy 2000 chữ]"
```

**Output:**
```
🔍 BRAND CHECK — FULL AUDIT
━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 OVERALL SCORE: 6.5/10 (Needs edits before launch)

━━━ AXIS 1: VOICE (Score 6/10) ━━━
✅ Confident tone ✓
✅ Specific numbers (8 instances) ✓
❌ Section 3 (Problem): 2 hype words "BÙNG NỔ"
❌ Section 5 (Offer): "tốt nhất thị trường" — claim without evidence
🔄 Section 3 rewrite: [provided]
🔄 Section 5 rewrite: [provided]

━━━ AXIS 2: VISUAL (Score 8/10) ━━━
✅ Palette hex match brand guideline ✓
✅ Typography Manrope + Be Vietnam Pro ✓
❌ Hero section: yellow text on white bg — fail WCAG
🔄 Fix: change yellow to brand black

━━━ AXIS 3: MESSAGE (Score 6/10) ━━━
✅ Positioning clear (Sage archetype) ✓
❌ Tagline drift: copy mentions "khám phá" (Explorer archetype) 
   thay vì "framework" (Sage)
🔄 Replace 3 instances of "khám phá" → "framework"

━━━ AXIS 4: CHANNEL (Score 7/10) ━━━
✅ Long-form appropriate cho sales page ✓
❌ FB-style "P/S" trên sales page — không phù hợp
🔄 Remove 2 instances "P/S"

📋 ACTION ITEMS BEFORE LAUNCH:
[ ] Rewrite section 3 (provided)
[ ] Rewrite section 5 (provided)
[ ] Fix hero yellow contrast
[ ] Replace 3 "khám phá" → "framework"
[ ] Remove 2 "P/S"

📊 Estimated score after fixes: 8.5/10 ✓ Ship-ready
```

**Sweep mode example:**
```
/agent-brand-check sweep last-30-days
```

**Output:**
```
🔍 BRAND DRIFT SWEEP — LAST 30 DAYS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Analyzed: 32 posts (FB 18 + IG 8 + LinkedIn 6)

📊 OVERALL DRIFT: 38% (HIGH — needs intervention)

🔥 TOP DRIFT PATTERNS:

1. HYPE WORDS (15/32 posts — 47%)
   Most frequent: "BÙNG NỔ", "HOT", "SỐC"
   → Action: Refresher với team, audit weekly

2. EMOJI SPAM (10/32 — 31%)
   Avg emoji per post: 4.2 (rule: max 2)
   → Action: Update content template, limit auto-add

3. CLAIM WITHOUT EVIDENCE (8/32 — 25%)
   Examples: "tốt nhất", "số 1", "chuyên gia hàng đầu"
   → Action: Train team replace claim → specific number

4. CHANNEL MISMATCH (6/32 — 19%)
   LinkedIn posts dùng "P/S" + emoji moderate (FB style)
   → Action: Channel-specific template trong Notion

💡 RECOMMENDATION:
- Voice guide may need REFINEMENT (drift consistent với patterns)
- Mandatory `/agent-brand-check` BEFORE publish (block direct publish)
- Quarterly team training session on voice
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Chỉ check 1 post → conclude drift toàn bộ | Sample size quá nhỏ, judgement sai | Sweep minimum 10+ posts để identify pattern |
| Skip `/agent-brand-check` trước publish | Drift accumulate, audit dump sau 30 ngày | Mandatory: quick check 30s trước MỌI publish |
| Không apply rewrite được agent suggest | Audit useless, content vẫn drift | Apply rewrite + re-audit để confirm fix |
| Sweep mà không identify ACTION ITEMS | Insights không actionable | Sweep luôn end với "Top 3 actions to fix" |
| Score 7+ mà không ship | Perfectionism delay launch | Ship-ready threshold: 7/10. <5 = rewrite, 5-6 = edits, 7+ = ship |
| Drift = blame team, không refine voice guide | Recurring drift | Nếu drift >30% consistent → voice guide có thể quá strict/vague, refine |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Score luôn <5 mặc dù content "đúng feel" | Voice guide có thể quá strict — refine `/agent-brand voice` với less rigid do's/don'ts |
| Sweep output không actionable | Re-run với specific scope: "last 30 days FB only" thay vì "all content" |
| Audit conflicts với gut feel | Brand guideline có thể outdated — refresh `/agent-brand full` nếu >6 tháng |
| Team không follow audit recommendations | Embed audit step vào workflow (Notion template + mandatory checkbox trước publish) |

### 🎓 Pro tips

- **Quick check trước MỌI publish** — 30s spent saves 30 min apologizing for off-brand post
- **Sweep quarterly** — every 3 months audit last 90 days, identify drift pattern
- **Voice guide evolution** — nếu drift >30% consistent, có thể guide cần refine (audience evolved)
- **Team workflow integration** — embed `/agent-brand-check` mandatory bước trong Notion publish template
- **Ship-ready threshold**: 7/10 = ship, đừng wait perfect 10/10 (paralysis)
- **Save drift patterns** — top 3 drift mỗi quarter → train team specific

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-brand full`** | Pre-requisite — setup brand guideline trước |
| **`/agent-voice audit`** | Chỉ check voice axis (subset of `/agent-brand-check`) |
| **`/agent-content`** | Tạo content batch mới đã apply learnings từ audit |
| **`/agent-copy`** | Re-write sections bị flag drift |
| **`/agent-voice`** | Refine brand voice guide nếu systematic drift |

### 📐 Workflow integration

```
Brand QA Pipeline:
  /agent-brand full      (setup - 1 lần)
       ↓
  Content creation (/agent-content, /agent-copy, /agent-sales-page)
       ↓
  /agent-brand-check "[content]"    ← anh chị đang ở đây (per piece)
       ↓
  Apply rewrite if score <7
       ↓
  Publish
       ↓
  /agent-brand-check sweep (quarterly review)
       ↓
  Refine /agent-brand voice if drift >30%
```
