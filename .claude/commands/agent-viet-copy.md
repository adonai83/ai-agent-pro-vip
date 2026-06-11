---
description: ✏️ Viết copy thuyết phục theo framework (PAS/AIDA…)
argument-hint: [formula] [topic]
---
Generate copy using persuasion frameworks.

<args>$ARGUMENTS</args>

## Formulas
- `par` - Problem-Amplify-Resolve
- `cascade` - Attention Cascade (awareness → interest → desire → action)
- `arc` - Transformation Arc (before → bridge → after)
- `pven` - Promise-Vision-Evidence-Nudge
- `fep` - Feature-Edge-Payoff
- `story` - Storytelling framework

## Process
1. Activate Conversion Agent
2. Use Copywriting skill
3. Apply selected formula + power words + emotional triggers
4. Output: Persuasive copy in chosen framework

## Examples
- `/agent-copy par email subject line` — Write email subject lines using Problem-Amplify-Resolve
- `/agent-copy cascade sales headline` — Create attention-grabbing sales headlines for cold traffic
- `/agent-copy fep product description` — Write product descriptions using Feature-Edge-Payoff

## Tips
- Match framework to audience awareness: PAR for pain-aware, Cascade for cold traffic, ARC for testimonials
- Always test 3 headline variants — small wording changes can double conversions
- Keep each CTA to one single action; multiple asks = no action

## ✅ Next Step

After writing copy:
1. **`/agent-objection [category]`** — Build objection responses cho 5-7 phản đối phổ biến nhất
2. **`/agent-landing-page`** — Render copy vào deployable HTML sales page
3. **`/agent-voice`** — Audit copy có match brand voice không

→ **Full workflow chain**: `/agent-sales-page` → **`/agent-copy`** → `/agent-objection` → `/agent-landing-page` → `/agent-payment-embed` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-copy` giúp anh chị **viết copy persuasive** theo 6 framework đã được test conversion (không phải copy "đẹp văn chương" mà là copy BÁN ĐƯỢC HÀNG).

Conversion Agent sẽ pick framework match với:
- **Awareness level** của audience (cold / warm / hot traffic)
- **Section** đang viết (headline / body / CTA / email subject)
- **Emotional state** muốn evoke (curiosity / urgency / trust / desire)

6 framework chính:
- **PAR** (Problem-Amplify-Resolve) — best cho audience pain-aware
- **Cascade** (Awareness → Interest → Desire → Action) — best cho cold traffic
- **ARC** (Before-Bridge-After) — best cho testimonials + transformation stories
- **PVEN** (Promise-Vision-Evidence-Nudge) — best cho high-ticket coaching
- **FEP** (Feature-Edge-Payoff) — best cho product description
- **Story** — best cho founder narrative + brand storytelling

### ⏱️ Thời gian

**5-15 phút** mỗi piece (1 headline / 1 email subject / 1 section body)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Sau `/agent-sales-page` có outline → cần polish từng section
- Viết email subject lines cho campaign
- Cần 3-5 headline variants để A/B test
- Re-write section đang convert kém
- Viết FB ad copy cho cold traffic

❌ **KHÔNG dùng khi:**
- Chưa có context sản phẩm rõ ràng (chạy `/agent-offer` trước)
- Cần full sales page (dùng `/agent-sales-page` thay)
- Cần social content (dùng `/agent-content` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Xác định framework match với mục đích**

| Mục đích | Framework | Why |
|----------|-----------|-----|
| Cold FB ad headline | Cascade | Audience chưa biết anh chị → phải đi từ attention |
| Email subject line cho list cũ | PAR | List đã biết pain → khoét nhanh, resolve nhanh |
| Sales page testimonial section | ARC | Transformation arc dễ relate |
| High-ticket coaching ($2k+) sales page | PVEN | Build evidence chain tỉ mỉ cho price cao |
| Product description trên shopee/landing | FEP | Buyer mode, cần feature/payoff |
| Founder story / about page | Story | Emotion + connection |

**Bước 2: Gõ command với framework + context**

```
/agent-copy par email subject line khoá IELTS Speaking
```

**Bước 3: Agent sẽ ask 2-3 câu clarifying nếu cần**

> 🤖 Conversion Agent: PAR cho IELTS Speaking subject line. Quick check:
> 1. Audience: chưa từng học IELTS / đã học nhưng stuck / sắp thi?
> 2. Pain point #1 anh chị muốn highlight (sợ nói / band thấp / time pressure)?
> 3. Cần 1 subject hay 5 variants A/B?

**Bước 4: Agent generate copy theo framework**

Output cho PAR email subject:
```
📧 EMAIL SUBJECT LINES — PAR FRAMEWORK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Pain (Problem):
1. "Anh chị Speaking IELTS bao lâu rồi vẫn 5.5?"
2. "Học 6 tháng - vẫn không qua được band 6"

Amplify:
3. "1 năm nữa anh chị vẫn 5.5 nếu tiếp tục cách cũ"
4. "Mỗi tháng trôi qua = 1 cơ hội du học/visa mất đi"

Resolve:
5. "30 ngày — Speaking 5.5 lên 7.0 (kèm proof)"
6. "Framework giúp 247 học viên đạt 7.0+ (mở thử)"

🎯 Recommendation: A/B test #2 vs #5 — 
   PAIN vs RESOLVE headline (winner = framework chính cho campaign)
```

**Bước 5: Test + iterate**

Send 3 variants → measure open rate / CTR → keep winner → re-run `/agent-copy` cho variant tiếp theo.

### 💡 Real-world example

**Input:**
```
/agent-copy cascade FB ad headline cho dropshipping skincare nữ 25-35
```

**Conversation:**
```
Anh chị: /agent-copy cascade FB ad headline cho dropshipping skincare nữ 25-35

🤖 Conversion Agent: Cascade cho cold FB ad — perfect framework. 
   Quick check:
   1. Product price range: <500K / 500K-1M / 1M+?
   2. Pain hook chính: mụn / lão hoá / da dầu / sạm?
   3. USP: ingredient gì độc đáo (Niacinamide, Retinol, Vitamin C...)?

Anh chị: 200-400K, da dầu mụn, Niacinamide 10%

🤖 Conversion Agent: Generate ngay 5 cascade variants...

   📱 FB AD HEADLINES — CASCADE FRAMEWORK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   [Attention]
   1. "Da dầu mụn? Stop spending 500K/tháng skincare sai"

   [Interest]  
   2. "Niacinamide 10% — ingredient #1 các BS da liễu khuyên cho 
      da dầu mụn (mà 90% skincare VN không có)"

   [Desire]
   3. "247 chị review da bớt dầu - mụn giảm 70% sau 30 ngày 
      (chỉ 290K)"

   [Action]
   4. "Tặng 50 chị đầu tiên — Bộ test 7 ngày FREE 
      (chỉ trả ship 30K) → Click"
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Dùng PAR cho cold audience không biết pain mình có | Audience confused, scroll qua | Cold → Cascade. PAR chỉ dùng khi audience đã aware pain |
| Headline >12 từ | Mobile không hiện đủ, CTR giảm | Headline ≤10 từ; >10 từ là body copy không phải headline |
| Multiple CTA trong 1 piece copy | Decision fatigue | 1 piece = 1 CTA. Đừng "click here OR call OR DM" |
| Power words spam (BÙNG NỔ! HOT! GIẢM 90%!) | Khách feel scammy | Replace với specific number: "Giảm 47% còn 290K" (không phải "GIẢM SỐC!") |
| Không A/B test, chỉ pick 1 variant | Miss winner có thể 2-3x performance | Luôn generate 3-5 variants, test, scale winner |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Copy feel "tạm tạm", không sắc | Specify emotional trigger: `/agent-copy par + add urgency + add specificity` |
| Output dùng từ ngữ không phù hợp VN | Add context: "tone đời thường, không sách vở" hoặc paste 2-3 sample copy của anh chị để agent learn voice |
| Headline không hook | Add pain layer: `/agent-copy cascade headline + start with pain question` |
| CTA yếu | Re-run với explicit ask: `/agent-copy fep CTA với urgency + specific benefit` |

### 🎓 Pro tips

- **Power of 3** — luôn generate 3 variants minimum cho A/B test, không bao giờ pick 1 ngay
- **Specificity > Generality** — "247 học viên" > "nhiều học viên"; "290K" > "rẻ"; "30 ngày" > "nhanh"
- **Lead với câu hỏi cho cold traffic** — câu hỏi engagement gấp 3x câu khẳng định
- **Voice consistency** — chạy `/agent-voice audit` trên output copy để đảm bảo match brand voice
- **Save winning copy** vào swipe file Notion — reference cho campaign tương lai

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-objection [category]`** | Sau khi có copy → handle pre-emptive objections |
| **`/agent-voice audit`** | Verify copy có match brand voice không |
| **`/agent-sales-page`** | Embed copy vào full sales page structure |
| **`/agent-landing-page`** | Render copy thành HTML deployable |
| **`/agent-content`** | Adapt copy thành social media posts |

### 📐 Workflow integration

```
Conversion Pipeline:
  /agent-sales-page [tên sản phẩm]   (outline 8 sections)
       ↓
  /agent-copy par hero headline      ← anh chị đang ở đây (per section)
  /agent-copy cascade problem section
  /agent-copy fep offer stack
  /agent-copy story founder section
       ↓
  /agent-voice audit "[copy output]"
       ↓
  /agent-objection price
       ↓
  /agent-landing-page render
```
