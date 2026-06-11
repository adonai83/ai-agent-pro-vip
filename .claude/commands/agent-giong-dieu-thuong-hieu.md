---
description: 🗣️ Định nghĩa voice & tone — vocabulary do/don't
argument-hint: [context]
---
Generate copy in established brand voice for any context.

<args>$ARGUMENTS</args>

## Actions
- `[context]` - Generate copy in brand voice for given context
- `samples [count]` - Generate sample paragraphs in brand voice
- `audit [content]` - Check if existing content matches brand voice

## Process
1. Activate Brand Agent
2. Load Brand Voice guide from `/agent-brand voice` output
3. Generate copy adjusted to context (FB / sales page / email / etc.)
4. Output: Copy in correct brand voice

## Examples
- `/agent-voice facebook post about new product launch` — FB-tone copy in brand voice
- `/agent-voice email subject line for upsell` — Email-tone subject in brand voice
- `/agent-voice samples 5` — 5 sample paragraphs showing voice in action
- `/agent-voice audit "..."` — Check if pasted content matches voice

## Tips
- Specify channel — voice modulates per platform (FB vs LinkedIn vs TikTok)
- Use this BEFORE Conversion Agent writes copy — ensures consistency
- If output doesn't feel right, brand voice guide may need refinement

## ✅ Next Step

After defining voice:
1. **`/agent-visual`** — Build visual identity (palette + typography) match với voice
2. **`/agent-brand-check`** — Audit existing copy có dùng đúng voice không
3. **`/agent-copy`** — Bắt đầu viết sales copy với voice đã defined

→ **Full workflow chain**: `/agent-brand` → **`/agent-voice`** → `/agent-visual` → `/agent-brand-check` → `/agent-copy` → `/agent-content`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-voice` giúp anh chị **generate copy in brand voice** đã được establish qua `/agent-brand voice` — đảm bảo mọi piece content/agent-copy đều consistent.

Brand Agent sẽ:
- **Load brand voice guide** đã setup
- **Adjust tone** theo channel (FB ≠ LinkedIn ≠ TikTok)
- **Generate copy** match với voice + context cụ thể
- **Audit existing content** xem có match voice không

Khác `/agent-copy` (Conversion Agent — focus persuasion framework) — `/agent-voice` focus VOICE consistency (tone, vocabulary, do's/don'ts).

### ⏱️ Thời gian

**5-10 phút** mỗi piece (1 FB post / 1 email / 5 sample paragraphs)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có brand voice từ `/agent-brand voice` → cần generate copy in that voice
- Audit content có match voice không (`/agent-voice audit`)
- Test voice với 5 sample paragraphs (`/agent-voice samples 5`)
- Adapt 1 copy gốc sang nhiều channel (FB → LinkedIn → TikTok)
- Train team viết theo voice

❌ **KHÔNG dùng khi:**
- Chưa setup brand voice (chạy `/agent-brand voice` trước)
- Cần persuasion framework (dùng `/agent-copy` thay — PAR/Cascade/ARC...)
- Audit full brand identity (dùng `/agent-brand-check` thay — covers voice + visual + DNA)

### 🚀 Step-by-step walkthrough

**Bước 1: Verify brand voice guide đã có**

Pre-requisite: chạy `/agent-brand voice` xong → có brand voice document với:
- Tone descriptors (vd: "confident but humble")
- Do's & don'ts list
- Channel-specific adjustments (FB/IG/LinkedIn/TikTok)
- Sample paragraphs reference

**Bước 2: Pick mode**

| Mode | Use case |
|------|----------|
| `[context]` | Generate 1 piece copy in voice (vd: FB post / email subject) |
| `samples [count]` | Generate N sample paragraphs để verify voice |
| `audit [content]` | Check existing content có match voice không |

**Bước 3: Run command**

```
/agent-voice facebook post launching coaching program 5M
```

**Bước 4: Brand Agent generate theo voice + channel**

Output:
```
📱 FACEBOOK POST — IN BRAND VOICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Voice: confident teacher + data-backed + slight humor]
[Channel: FB — storytelling + emoji moderate]

✏️ DRAFT:

"3 năm trước em viết quote 200K/bài.
Bây giờ em quote 5M/bài.

Cùng 1 người, cùng skill level.

Khác biệt = framework positioning.

Em vừa mở batch coaching tháng 5 (10 slots).
Mentee gần nhất tháng đầu thu 28M.

Link slot batch trong comment 👇

P/S: Em build cái này vì 5 năm trước em wishful 
có ai dạy em sớm hơn. Đỡ mất 2 năm trial-error."

📊 VOICE CHECK:
✅ Specific numbers (200K → 5M, 28M, 10 slots)
✅ Transparent reasoning ("Em build vì...")
✅ No hype words
✅ Question-led-ish hook (implicit)
✅ FB tone (P/S, emoji moderate)

🔄 ALTERNATIVE OPENERS (A/B):
1. "Em quote 5M/bài. Đây là cách em đến đó:"
2. "Quote 200K → 5M. Frameworks > skills."
3. "Mentee Mai thu 28M tháng đầu. Em share framework:"
```

**Bước 5: Audit nếu cần**

```
/agent-voice audit "[paste content cần check]"
```

Output:
```
🔍 VOICE AUDIT REPORT
━━━━━━━━━━━━━━━━━━━━

Score: 6/10 (Needs refinement)

✅ Match:
- Confident tone ✓
- Data-backed (3 numbers) ✓

❌ Drift:
- Hype word "BÙNG NỔ" — violate "no hype" rule
- 5 emoji 🔥🔥🔥 — exceed "max 2 emoji" rule
- Generic claim "tốt nhất thị trường" — violate "evidence > claim"

🔄 REWRITE:
[Agent provide rewrite cleaned of drift]
```

### 💡 Real-world example

**Input:**
```
/agent-voice samples 5
```

Cho brand "Copy Mastery VN" (Sage archetype, confident-data-backed voice).

**Conversation:**
```
Anh chị: /agent-voice samples 5

🤖 Brand Agent: Generate 5 sample paragraphs in Copy Mastery voice.
   [Pull brand voice guide từ /agent-brand voice trước đó]

   📝 SAMPLE 1 — FB Post intro
   "5 năm copy agency dạy em 1 thứ: framework > talent. 
    Em từng nghĩ writing talent quan trọng nhất. Sai. 
    247 mentee data prove cái khác."

   📝 SAMPLE 2 — Email opener
   "Tuần trước em audit 23 sales page của mentee. 
    18/23 có cùng 1 lỗi. Em share cái lỗi đó hôm nay."

   📝 SAMPLE 3 — LinkedIn (more formal)
   "Vietnamese copywriting market data 2026: AOV trung bình 
    3.2M, top 10% kiếm 30M+/tháng. Đây là gap analysis:"

   📝 SAMPLE 4 — TikTok caption (punchier)
   "Quote 200K → 5M trong 2 năm. 
    1 framework. Không phải writing skill.
    Cmt 'framework' em DM detail."

   📝 SAMPLE 5 — Sales page hero
   "Từ 200K/bài lên 5M/bài trong 6 tháng — 
    framework đã giúp 247 copywriter Vietnam 
    earn 30M+/tháng (data inside)."

   ✅ Voice consistency check: all 5 samples match
      - Specific numbers ✓
      - Sage tone (teaching) ✓
      - No hype ✓
      - Channel adjusted (LinkedIn formal, TikTok punchy)
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip `/agent-brand voice` setup, jump `/agent-voice` luôn | Agent dùng default voice, không match brand | Mandatory: `/agent-brand voice` trước, save guide, mới dùng `/agent-voice` |
| Không specify channel | Voice generic, không adapt per platform | Always specify: "facebook post" / "linkedin article" / "tiktok caption" |
| Audit chỉ 1 post → conclude brand drift | Sample size quá nhỏ | Audit minimum 10 posts để identify drift pattern, dùng `/agent-brand-check sweep` |
| Generate voice samples mà không save | Mỗi lần generate output khác nhau (random seed) | Save 5-10 sample paragraphs làm reference cho team viết theo |
| Voice quá rigid (không adjust per channel) | LinkedIn post sound như TikTok caption | Voice guide phải có channel-specific section, agent reference đúng |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Output không feel "anh chị" | Re-check `/agent-brand voice` guide — có thể quá generic, refine với detail hơn |
| Voice cứng nhắc, đọc như AI | Add: "voice should feel human, conversational" + paste 2-3 real post của anh chị |
| Channel adjustment sai (FB sound như LinkedIn) | Re-check brand voice guide có channel-specific section không, nếu không → refine `/agent-brand voice` |
| Audit flag sai (đúng voice mà bị flag) | Voice guide có thể quá strict, loosen rule "do's/don'ts" |

### 🎓 Pro tips

- **Save 10 sample paragraphs** làm reference doc — team có thể copy structure
- **Channel adjustment > one voice fits all** — FB ≠ LinkedIn ≠ TikTok ≠ Email
- **Audit weekly batch** với `/agent-voice audit` trên 5-10 recent posts để catch drift sớm
- **Voice evolution** — brand voice có thể tinh chỉnh sau 6 tháng nếu audience expand
- **Test với A/B variants** — 3 variants per post → measure engagement → keep winner pattern

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-brand voice`** | Setup brand voice guide trước (pre-requisite) |
| **`/agent-visual`** | Build visual identity match với voice |
| **`/agent-brand-check`** | Full audit (voice + visual + DNA) — bigger scope than `/agent-voice audit` |
| **`/agent-copy`** | Persuasion framework copy — sau khi voice setup, copy sẽ tự match |
| **`/agent-content`** | Generate content batches in voice |

### 📐 Workflow integration

```
Brand Voice Pipeline:
  /agent-brand voice       (setup voice guide - 1 lần)
       ↓
  Save guide vào Notion
       ↓
  /agent-voice samples 5   (verify voice work)
       ↓
  /agent-voice [context]   ← anh chị đang ở đây (per piece)
       ↓
  /agent-voice audit       (weekly check)
       ↓
  /agent-brand-check       (quarterly full audit)
```
