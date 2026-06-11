---
description: 📄 Build sales page cao chuyển đổi (17 sections)
argument-hint: [product name]
---
Create a complete sales page for your product.

<args>$ARGUMENTS</args>

## Actions
- `[product]` - Full sales page creation
- `outline [product]` - Sales page structure only
- `review [url/text]` - Review existing sales page

## Process
1. Activate Conversion Agent
2. Use Sales Page Blueprint skill
3. Build section-by-section: hero → problem → solution → proof → offer → CTA
4. Output: Complete sales page copy

## Examples
- `/agent-sales-page full online course 799K` — Create a complete sales page for a 799K VND online course
- `/agent-sales-page outline coaching program` — Generate sales page structure and wireframe only
- `/agent-sales-page review https://example.com` — Review and critique an existing sales page with improvements

## Tips
- Always lead with the customer's pain, not your features — empathy converts
- Include 3+ testimonials or social proof elements; no proof = no trust
- Place SePay/VietQR payment button above the fold so buyers act immediately

## ✅ Next Step

After building sales page outline:
1. **`/agent-copy [framework]`** — Viết headline + body copy persuasive cho mỗi section
2. **`/agent-objection [category]`** — Build objection handling responses để embed vào sales page
3. **`/agent-landing-page`** — Render thành deployable HTML

→ **Full workflow chain**: `/agent-offer` → **`/agent-sales-page`** → `/agent-copy` → `/agent-objection` → `/agent-landing-page` → `/agent-payment-embed` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-sales-page` giúp anh chị **build sales page hoàn chỉnh** từ A-Z theo blueprint 8 sections đã được test conversion thực tế trong thị trường VN (10%+ conversion rate cho cold traffic).

Conversion Agent sẽ build từng section theo đúng tâm lý mua hàng của khách VN:
- **Hero section** — Hook + promise + CTA (3 giây quyết định stay/leave)
- **Problem agitation** — Khoét đau khách trước khi giải pháp
- **Solution introduction** — Bridge từ pain sang sản phẩm
- **Social proof** — Testimonials, screenshots, case studies
- **Offer stack** — Value stacking visualization (bonus + bonus + bonus)
- **Pricing + scarcity** — Anchor giá + urgency thật
- **Objection handling** — Pre-emptive responses cho 5-7 phản đối phổ biến
- **Final CTA + guarantee** — Risk reversal + last push

### ⏱️ Thời gian

**45-60 phút** cho full sales page; **15-20 phút** cho outline-only

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có offer rõ ràng (chạy `/agent-offer` xong)
- Cần page bán hàng chính thức (không phải lead magnet)
- Launch sản phẩm mới hoặc relaunch sản phẩm cũ
- Conversion rate hiện tại <5% cần audit (`/agent-sales-page review`)

❌ **KHÔNG dùng khi:**
- Chưa validate niche (chạy `/agent-research` trước)
- Chưa package offer (chạy `/agent-offer` trước)
- Chỉ cần lead magnet page đơn giản (dùng `/agent-lead-magnet` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Chuẩn bị context trước khi run**

Có sẵn:
- Tên sản phẩm + giá
- Target audience cụ thể (đã có từ `/agent-research`)
- 3-5 testimonials thật (hoặc placeholder nếu chưa có)
- Bonus list (từ `/agent-offer`)

**Bước 2: Gõ command với product context**

```
/agent-sales-page khoá IELTS Speaking 7.0 30 ngày, giá 1.99M
```

**Bước 3: Conversion Agent ask context cần thiết**

> 🤖 Conversion Agent: Em build sales page cho khoá IELTS Speaking. Hỏi nhanh 4 câu:
> 1. Target avatar chính: học sinh / sinh viên / đi làm?
> 2. Promise chính: tăng band cụ thể bao nhiêu (vd 5.5 → 7.0)?
> 3. Có testimonials số liệu cụ thể không (Y/N)?
> 4. Bonus list từ `/agent-offer`: paste vào hoặc skip?

**Bước 4: Agent generate từng section**

Output structure:
```
📄 SALES PAGE: IELTS Speaking 7.0 30 ngày
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 HERO SECTION
Headline: "Từ 5.5 lên 7.0 Speaking trong 30 ngày — 
           Phương pháp luyện cho người đi làm bận"
Sub: "Không cần học 4h/ngày. Chỉ 25 phút mỗi sáng + 
      framework speaking đã giúp 247 học viên đạt 7.0+"
CTA: [ĐĂNG KÝ NGAY — 1.99M (Sale -50%)]

😰 PROBLEM SECTION
"Anh chị đã thử...nhưng:
 ❌ Học 1-1 với foreigner — đắt mà không có framework
 ❌ Xem YouTube free — biết technique nhưng không dám nói
 ❌ Tham gia group speaking — toàn beginner, không sửa được lỗi"

[7 sections tiếp theo...]
```

**Bước 5: Review output + customize**

Agent sẽ output:
- Markdown text format (copy vào landing page)
- Word count mỗi section
- Suggested images/screenshots positions
- A/B test variants cho headline + CTA

**Bước 6: Hand-off sang `/agent-copy` để polish**

Sau khi có structure → chạy `/agent-copy par hero section` để re-write headline punchier.

### 💡 Real-world example

**Input:**
```
/agent-sales-page coaching 1-1 freelance copywriting 5M VND
```

**Conversation:**
```
Anh chị: /agent-sales-page coaching 1-1 freelance copywriting 5M VND

🤖 Conversion Agent: Em build sales page cho coaching 5M. Hỏi nhanh:
   1. Target: người mới hoàn toàn / đã có job muốn switch / freelance cũ?
   2. Outcome promise: thu nhập mục tiêu sau coaching (vd 20M/tháng)?
   3. Format coaching: weekly call / async chat / hybrid?
   4. Anh chị có case study cụ thể không?

Anh chị: 
   1. Đã có job muốn switch freelance
   2. 30M/tháng trong 6 tháng
   3. Hybrid (weekly call + daily chat)
   4. Có 3 mentee đạt 25M+/tháng

🤖 Conversion Agent: Perfect, em build ngay...
   [generate 8 sections full page ~2000 chữ]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Hero headline focus vào feature ("Coaching 12 tuần") | CTR thấp, khách lướt qua | Headline focus vào OUTCOME ("Từ 0 → 30M/tháng trong 6 tháng") |
| Không có social proof section | Trust thấp, conversion <2% | Minimum 3 testimonials có TÊN + ẢNH + SỐ LIỆU |
| Pricing section đứng một mình (không có anchor) | Khách feel "đắt" | Anchor giá: "Coaching 1-1 thị trường 15-20M, em offer 5M vì..." |
| Skip objection section | DMs "có scam không, có thật không" tràn ngập | Pre-empt 5-7 objections quan trọng nhất (price, trust, timing) |
| Page quá dài >5000 chữ cho sản phẩm <1M | Khách scroll mệt, bounce | Match length to price: <500K = 800 chữ, 1-5M = 2000 chữ, 5M+ = 3000+ chữ |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Output quá generic, không feel "anh chị" | Re-run với detail hơn về avatar (age, job, income, pain point cụ thể) |
| Headline không "hook" | Chạy `/agent-copy cascade hero headline` để generate 5 variants |
| Không biết section nào yếu nhất | Chạy `/agent-sales-page review [url]` để get scored audit |
| Conversion rate <3% sau deploy | Audit với `/agent-sales-page review` + check `/agent-objection price` xem có pre-empted chưa |

### 🎓 Pro tips

- **Hook trong 3 giây** — hero headline phải làm khách dừng lướt, không phải "giải thích sản phẩm"
- **Mỗi section 1 CTA** — đừng để khách phải scroll lên đầu mới mua được
- **Social proof ưu tiên SỐ LIỆU + TÊN THẬT** > generic testimonials ("Sản phẩm tuyệt vời!")
- **Mobile-first preview** — 70%+ traffic VN từ mobile, render check trước khi publish
- **A/B test 3 headline variants** mỗi launch — small change có thể double conversion

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-copy [framework]`** | Sau khi có outline → re-write từng section punchier |
| **`/agent-objection [category]`** | Build pre-emptive responses embed vào section 7 |
| **`/agent-landing-page`** | Render text output thành deployable HTML |
| **`/agent-payment-embed`** | Add SePay VietQR payment button vào CTA sections |
| **`/agent-sales-page review`** | Audit conversion sau 100 visitors đầu tiên |

### 📐 Workflow integration

```
Conversion & Sales Workflow:
  /agent-offer [sản phẩm]
       ↓
  /agent-sales-page [tên sản phẩm]  ← anh chị đang ở đây
       ↓
  /agent-copy par headline
       ↓
  /agent-objection price + trust
       ↓
  /agent-landing-page render
       ↓
  /agent-payment-embed sepay
       ↓
  /agent-deploy vercel
```
