---
description: 🛡️ Xử lý 12 kiểu từ chối phổ biến của khách
argument-hint: [objection type or text]
---
Get responses for customer objections.

<args>$ARGUMENTS</args>

## Categories
- `price` - Price objections ("too expensive")
- `trust` - Trust objections ("I don't know you")
- `timing` - Timing objections ("not now")
- `need` - Need objections ("I don't need this")
- `authority` - Authority objections ("need to ask someone")
- `[custom text]` - Classify and respond to any objection

## Process
1. Activate Conversion Agent
2. Use Objection Handler skill
3. Classify objection → select reframe technique → craft response
4. Output: Response script + pre-emptive copy suggestion

## Examples
- `/agent-objection price online course` — Get reframes for "too expensive" on a digital course
- `/agent-objection trust new brand` — Handle "I don't know you" for a new brand launch
- `/agent-objection urgency limited offer` — Overcome "I'll buy later" on a time-limited deal

## Tips
- Address objections before they arise in your sales page — don't wait for DMs
- "Is this a scam?" is the #1 objection in VN market — always prepare for it
- Combine with `/agent-sales-page` to embed objection responses directly into your copy

## ✅ Next Step

After preparing objection responses:
1. **`/agent-landing-page`** — Render sales page với objections embedded
2. **`/agent-copy`** — Re-write specific sections (headline, CTA) để pre-address top objections
3. **`/agent-sales-page review`** — Audit cuối cùng trước khi deploy

→ **Full workflow chain**: `/agent-sales-page` → `/agent-copy` → **`/agent-objection`** → `/agent-landing-page` → `/agent-payment-embed` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-objection` giúp anh chị **handle 5 loại objection** phổ biến nhất trong thị trường VN — pre-emptive (embed vào sales page) hoặc reactive (response cho DMs).

Conversion Agent dùng reframe techniques đã test:
- **Price reframe** — "đắt" → "tính theo giá trị / per use / vs alternative"
- **Trust reframe** — "không biết anh" → social proof + guarantee + transparency
- **Timing reframe** — "để sau" → cost of inaction + scarcity thật
- **Need reframe** — "không cần" → uncover hidden need / future regret
- **Authority reframe** — "phải hỏi" → empower decision-making

Đặc biệt cho VN market: "Có scam không?" là objection #1 — phải handle TRƯỚC mọi sale.

### ⏱️ Thời gian

**10-15 phút** mỗi objection category (output 5-7 response variants)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Build sales page → cần section "Phản đối thường gặp" (FAQ format)
- DMs tràn ngập 1 objection cụ thể (vd: "đắt quá")
- Conversion rate <3% — likely có objection chưa handle
- Launch sản phẩm mới — pre-empt objection trước launch
- Train sales team / chatbot response

❌ **KHÔNG dùng khi:**
- Chưa có sản phẩm cụ thể (chạy `/agent-offer` trước)
- Chỉ cần copy chung (dùng `/agent-copy` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Identify objection chính trong DMs hoặc audit sales page**

Common signals:
- "Có giảm giá không?" → price objection
- "Học xong có việc làm không?" → outcome trust objection
- "Để em suy nghĩ thêm" → timing objection
- "Em đang bận, để sau" → timing + priority objection
- "Để em hỏi vợ/chồng" → authority objection

**Bước 2: Run command với category**

```
/agent-objection price khoá coaching 5M VND
```

**Bước 3: Agent ask context**

> 🤖 Conversion Agent: Em build response cho "đắt quá" cho coaching 5M.
> 1. Audience income range (5-15M / 15-30M / 30M+)?
> 2. Alternative thị trường giá bao nhiêu (anchor cao hơn để reframe)?
> 3. Cần response cho sales page (pre-emptive) hay DMs (reactive)?

**Bước 4: Agent generate 5-7 reframe responses**

Output:
```
💬 OBJECTION RESPONSES — PRICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Context: coaching 5M, audience 15-30M income, vs alternative 15-20M

🔄 REFRAME #1: Per-use math
"5M chia cho 12 tuần = 416K/tuần = 60K/ngày — 
 tương đương 1 cốc cà phê. Đổi 1 cà phê/ngày 
 lấy thu nhập 30M/tháng có đáng không?"

🔄 REFRAME #2: Alternative cost
"Coaching 1-1 freelance trên thị trường thường 
 15-20M. Em offer 5M vì batch (tối đa 10 người) — 
 anh chị tiết kiệm 10-15M cho cùng outcome."

🔄 REFRAME #3: ROI math
"Mentee mới nhất Mai - tháng 1 sau coaching 
 đã thu 28M. ROI = 5.6x trong 30 ngày."

🔄 REFRAME #4: Cost of inaction
"Tiếp tục stuck 15M/tháng = mất 15M cơ hội 
 mỗi tháng. Sau 1 năm = 180M missed income."

🔄 REFRAME #5: Risk reversal
"Em offer 14-day money-back guarantee. 
 Nếu tuần đầu không thấy framework work, 
 refund 100% — anh chị không mất gì."

📌 PRE-EMPTIVE COPY (sales page section):
"Em biết 5M không nhỏ. Đây là cách em tính giá trị:
 [Reframe #1 + #3] — anh chị quyết định có đáng không."

📌 REACTIVE COPY (DMs):
"Em hiểu — câu hỏi giá là câu hỏi đúng đó anh chị. 
 Anh chị đang so sánh với gì để feel 'đắt'?"
```

**Bước 5: Embed pre-emptive vào sales page section 7**

Format: Q&A style với 5-7 objections, mỗi câu trả lời 100-150 chữ.

### 💡 Real-world example

**Input:**
```
/agent-objection trust shop dropshipping skincare mới launch
```

**Conversation:**
```
Anh chị: /agent-objection trust shop dropshipping skincare mới launch

🤖 Conversion Agent: Trust objection cho shop mới. Quick check:
   1. Anh chị có testimonials chưa (vd 10 khách thật)?
   2. Có giấy phép kinh doanh / công bố mỹ phẩm chưa?
   3. Channel khách tìm thấy (FB ad / TikTok / Shopee)?

Anh chị: 50 khách thật rồi, có công bố, traffic chính FB ad

🤖 Conversion Agent: Build 7 reframes cho "shop mới có thật không?"

   💬 OBJECTION RESPONSES — TRUST (NEW SHOP)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   🔄 REFRAME #1: Show certificate
   "Sản phẩm có công bố mỹ phẩm Bộ Y tế số XXX 
    (ảnh đính kèm)"

   🔄 REFRAME #2: Show real customers
   "50 chị đã mua tháng trước - đây là 10 review 
    có ảnh trước/sau (carousel + tags)"

   🔄 REFRAME #3: COD risk reversal
   "Ship COD - anh chị kiểm hàng trước khi thanh toán. 
    Không ưng = không nhận."

   [4 reframes tiếp...]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip objection section trên sales page | Khách stuck với doubt → bounce | Mandatory: section 7 sales page = 5-7 objections handled |
| Reframe quá defensive ("Không phải scam đâu!") | Khách càng nghi | Reframe với PROOF (cert, testimonial, guarantee) — không phải lời nói |
| Same response cho mọi objection ("Yên tâm") | Sound robotic | Pick specific reframe technique match với specific objection |
| Không handle "có scam không" cho VN market | Lose 30-40% conversion | "Có scam không?" = MUST-HANDLE objection #1 VN, embed visible trên page |
| Pre-emptive copy quá dài (500+ chữ mỗi objection) | Khách scroll mệt | 100-150 chữ mỗi objection, dùng bullet + bold |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| DMs cùng 1 objection lặp lại 10+ lần | Đó là signal — embed pre-emptive copy lên sales page section 7 |
| Reframe sound "sales-y" quá | Re-run với "tone consultative, không pushy" + add empathy opener |
| Khách phản đối mới chưa có trong 5 category | Dùng `/agent-objection [paste text objection]` — agent classify + reframe |
| Conversion vẫn thấp sau khi embed | Audit với `/agent-sales-page review` — có thể objection chính ở section khác (vd pricing anchor sai) |

### 🎓 Pro tips

- **Track top 3 objections** từ DMs/comments mỗi tuần → embed lên sales page → giảm DM volume 50%+
- **Empathy opener trước reframe** — "Em hiểu" / "Câu hỏi đúng đó anh chị" → khách feel heard
- **Specific reframe > generic** — "5M chia 12 tuần = 60K/ngày" hơn "Đầu tư cho bản thân"
- **Risk reversal là vũ khí mạnh nhất** — money-back guarantee giảm objection 60%+
- **A/B test reframes** — không phải reframe nào cũng work với mọi audience, test 2-3 variants

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-copy [framework]`** | Re-write objection responses theo framework cụ thể (vd PAR) |
| **`/agent-sales-page`** | Embed objection section vào section 7 sales page |
| **`/agent-landing-page`** | Render objection FAQ vào HTML deployable |
| **`/agent-voice audit`** | Verify objection responses match brand voice |

### 📐 Workflow integration

```
Conversion Polish Phase:
  /agent-sales-page [outline 8 sections]
       ↓
  /agent-copy [each section]
       ↓
  /agent-objection price          ← anh chị đang ở đây
  /agent-objection trust
  /agent-objection timing
       ↓
  [Embed vào sales page section 7]
       ↓
  /agent-landing-page render
       ↓
  /agent-deploy vercel
```
