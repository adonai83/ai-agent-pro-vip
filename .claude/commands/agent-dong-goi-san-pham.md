---
description: 🎁 Đóng gói offer — value stack + price anchor
argument-hint: [product/service name]
---
Design and package a compelling offer.

<args>$ARGUMENTS</args>

## Actions
- `[product]` - Full offer packaging
- `stack [product]` - Build offer stack (core + bonuses)
- `price [product]` - Pricing strategy recommendation

## Process
1. Activate Offer Agent
2. Use Offer Packaging skill
3. Apply value ladder + offer stack + pricing psychology
4. Output: Complete offer document with pricing

## Examples
- `/agent-offer full digital marketing course` — Package a complete course offer with bonuses and guarantee
- `/agent-offer stack coaching program` — Build an irresistible offer stack (core + bonuses + urgency)
- `/agent-offer price ebook 49K-199K` — Get pricing strategy recommendation for ebook in VND range

## Tips
- Use the Value Equation: Dream Outcome x Perceived Likelihood / Time Delay x Effort
- Start with a strong core offer, then layer bonuses to increase perceived value
- Price in VND charm pricing (X99K) — e.g., 499K feels significantly less than 500K

## ✅ Next Step

After packaging offer, the suggested next commands are:
1. **`/agent-brand setup`** — Định hình brand identity cho sản phẩm vừa đóng gói (nếu chưa có)
2. **`/agent-sales-page [tên sản phẩm] [giá]`** — Build sales page 17 sections từ offer này
3. **`/agent-funnel [type]`** — Design funnel architecture cho launch sản phẩm

→ **Full workflow chain**: `/agent-research` → `/agent-competitor` → `/agent-offer` → **`/agent-brand setup`** → `/agent-sales-page` → `/agent-copy` → `/agent-payment-setup` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-offer` giúp anh chị **đóng gói value stack hoàn chỉnh** — từ core offer + bonuses + guarantee + giá — để biến ý tưởng thành 1 offer "irresistible" mà khách thấy giá là phải mua ngay.

Offer Agent sẽ apply:
- **Value Equation của Hormozi**: Dream Outcome × Perceived Likelihood / Time Delay × Effort
- **Value stack** (core + 4-7 bonuses đánh đúng pain point)
- **Pricing psychology** (charm pricing X99K, tier structure, anchoring)
- **Risk reversal** (guarantee đủ mạnh để bù lo lắng)
- **Urgency/Scarcity** (lý do khách phải mua HÔM NAY, không phải mai)

Đây là output **central piece** — sales page, ad copy, email follow-up — tất cả derive từ offer document này.

### ⏱️ Thời gian

**30-60 phút** (mỗi lần tinh chỉnh — đáng giá vì offer = 80% conversion)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Xong `/agent-research` + `/agent-competitor`, biết gap cần exploit
- Muốn re-package sản phẩm hiện tại để tăng AOV
- Test 2-3 offer variations để A/B
- Build offer bumps + upsells cho funnel
- Trước khi build sales page (sales page = visual của offer)

❌ **KHÔNG dùng khi:**
- Chưa research thị trường (không biết khách muốn gì)
- Đã có offer + đang convert tốt 3-5% → focus traffic (`/agent-funnel`, `/agent-content`)
- Muốn pricing strategy thuần (dùng `/agent-offer price` thay vì full)

### 🚀 Step-by-step walkthrough

**Bước 1: Chuẩn bị input cho agent**

Trước khi gõ command, anh chị note:
- Tên sản phẩm dự kiến
- 1-2 gap từ `/agent-competitor`
- Budget khách (price band đã benchmark)
- Skill/expertise của anh chị (để build bonus relevant)

**Bước 2: Gõ command với tên cụ thể**

```
/agent-offer khoá IELTS Speaking 7.0 trong 30 ngày
```

Hoặc theo action:
```
/agent-offer stack coaching tiếng Anh thương mại
/agent-offer price ebook dropshipping 49K-499K
```

**Bước 3: Agent ask 5-7 câu để build value stack**

> 🤖 Offer Agent: Em cần info để build offer này. 5 câu qualify:
> 1. Dream outcome khách muốn: gì? (cụ thể, đo lường được)
> 2. Time frame realistic: bao lâu deliver được kết quả?
> 3. Effort khách phải bỏ: nhiều/vừa/ít?
> 4. Anh chị có thể deliver: live? recorded? 1-1? community?
> 5. Top 3 pain points lớn nhất của khách trong ngách này?

→ **Reply chi tiết** — quality output phụ thuộc 90% vào câu trả lời.

**Bước 4: Agent build value stack 4-7 bonuses**

Agent sẽ tự:
- Map mỗi bonus đến 1 pain point cụ thể
- Calculate "perceived value" của từng bonus (giá nếu bán riêng)
- Tổng giá trị stack > 5x giá bán → khách thấy "deal"

**Bước 5: Đọc offer document + finalize giá**

Output format:

```
🎁 OFFER PACKAGE: IELTS Speaking 7.0 trong 30 ngày
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 BIG PROMISE:
"Tăng 1.5 band Speaking (5.5 → 7.0) trong 30 ngày — hoặc anh chị
 được hoàn 100% + giữ luôn toàn bộ tài liệu"

💎 CORE OFFER (giá nếu mua riêng: 4.99M):
- 30 video bài giảng (1 bài/ngày, 15-20 phút)
- 30 ngày 1-1 mentor feedback voice
- 50 đề thi mock + chấm chi tiết

🎁 BONUSES (giá nếu mua riêng: 8.97M):
✅ Bonus 1: "Vocabulary 7.0 Pack" — 500 từ chủ đề (giá riêng: 1.99M)
   → Pain: "Em không biết từ vựng band 7"
✅ Bonus 2: "Pronunciation Course" — 7 ngày fix âm khó (1.49M)
   → Pain: "Phát âm em bị accent Việt nặng"
✅ Bonus 3: "Mock Test Live mỗi tuần" — 4 buổi (1.99M)
   → Pain: "Em sợ thi thật áp lực"
✅ Bonus 4: "Community 500+ học viên" — 1 năm (990K)
   → Pain: "Em không có bạn cùng học"
✅ Bonus 5: "Lifetime update" — tài liệu cập nhật forever (2.5M)

📊 TOTAL VALUE: 13.96M
💰 GIÁ BÁN: 1.99M (charm: 1.999K hoặc 1M999)
🎯 SAVING: Tiết kiệm 11.97M (86% off)

🛡️ GUARANTEE:
"30-day band guarantee — tăng ít nhất 1.0 band sau 30 ngày,
 hoặc full refund + giữ tài liệu"

⚡ URGENCY:
- Chỉ nhận 50 học viên/tháng (1-1 capacity)
- Early bird 999K (50% off) - 7 ngày đầu

→ Anh chị review document này, em sẽ adjust theo feedback.
```

### 💡 Real-world example

**Input:**
```
/agent-offer khoá học freelance Upwork cho dev Việt
```

**Conversation flow:**
```
Anh chị: /agent-offer khoá học freelance Upwork cho dev Việt

🤖 Offer Agent: Em sẽ package offer này. 5 câu qualify:
   1. Dream outcome: dev muốn earn bao nhiêu $/tháng?
   2. Time frame: tháng thứ mấy có job đầu tiên?
   3. Effort: dev phải invest mấy giờ/tuần?
   4. Anh chị deliver dạng nào? (course, mentor, community)
   5. Top 3 pain dev gặp khi vào Upwork lần đầu?

Anh chị:
   1. $2000-5000/tháng (thay được lương full-time VN)
   2. Tháng 2-3 là realistic
   3. 10-15 giờ/tuần (cả learn + apply jobs)
   4. Course 30 video + community Discord + review portfolio 1-1
   5. (a) Không biết viết proposal win
       (b) Hồ sơ chưa có review nên không ai hire
       (c) Pricing thấp quá → race to bottom

🤖 Offer Agent: Perfect. Em build offer...
   [thinking 10s]
   
   🎁 OFFER: Upwork Income Replacement cho Dev VN
   
   Big promise: "$2000+/tháng trong 90 ngày — hoặc hoàn 100%"
   
   Core (giá riêng 5.99M):
   - 30 video Upwork mastery
   - Review portfolio 1-1 unlimited
   - Community Discord 200 dev đã làm Upwork
   
   Bonuses (8.5M):
   - Proposal Templates 50 mẫu đã win → fix pain (a)
   - "Zero-to-First-Job Sprint" 14 ngày → fix pain (b)
   - Pricing Strategy Workshop → fix pain (c)
   - Tax & USD invoice guide cho VN dev
   
   Total: 14.49M | Bán: 2.99M | Save: 11.5M
   Guarantee: 90-day income replacement
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Bonus không liên quan pain point | Khách thấy "filler", không tăng perceived value | Mỗi bonus phải map đúng 1 pain → ghi rõ "Bonus này fix pain X" |
| Giá Total Value < 3x giá bán | Khách không thấy "deal", conversion thấp | Build value stack đến khi Total ≥ 5x giá bán |
| Guarantee yếu (vd: 7-day refund nếu chưa mở) | Risk reversal không đủ mạnh | Dùng outcome-based guarantee (vd: "tăng 1 band hoặc hoàn 100%") |
| Urgency fake (vd: "chỉ còn 3 slot" forever) | Mất trust khi khách phát hiện | Dùng urgency thật: capacity 1-1 mentor / cohort start date |
| Charm pricing sai (vd: 2.000.000) | Tâm lý không trigger "rẻ hơn" | Dùng 1.999K / 999K — khác biệt psychological lớn |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Offer "đại trà", giống competitor | Re-input gap cụ thể từ `/agent-competitor` vào câu qualify |
| Giá quá thấp so với value (lỗ) | Re-run: `/agent-offer price [tên] target AOV 3-5M` để agent suggest tier |
| Bonus quá nhiều (10+) nhìn loãng | Giảm xuống 4-5 bonuses chính, mỗi cái value > 500K |
| Không biết charm pricing nào dùng | Dùng `/agent-offer price [tên]` để agent suggest 3 charm options |

### 🎓 Pro tips

- **Test offer trước khi build sản phẩm** — pre-sell với landing page, nếu ai mua thì mới build
- **Tạo 3 tier** (Basic / Pro / VIP) — anchoring khách chọn Pro (giá giữa)
- **Bumps tại checkout** = +20-30% AOV không cần extra traffic (add `/agent-offer bump`)
- **Guarantee dài hơn industry standard** — đối thủ 7 ngày → anh chị 30-60 ngày
- **Anchor giá Total Value mạnh** — hiển thị "13.96M" gạch ngang, dưới "Chỉ 1.99M" → trigger "deal"

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-brand setup`** | Sau offer → định hình brand identity nếu là sản phẩm mới |
| **`/agent-sales-page`** | Build sales page visualize offer document |
| **`/agent-funnel`** | Design funnel architecture (lead magnet → tripwire → core → upsell) |
| **`/agent-copy [framework]`** | Write ad copy / email copy dựa trên big promise + bonuses |
| **`/agent-payment-embed`** | Add SePay VietQR cho checkout sau khi offer ready |

### 📐 Workflow integration

```
Offer Research Workflow (Day 1-2):
  /agent-research [ngách]
       ↓
  /agent-competitor [3 đối thủ]
       ↓
  /agent-offer [tên sản phẩm]  ← anh chị đang ở đây
       ↓
  /agent-brand setup (nếu cần)
       ↓
  /agent-sales-page → /agent-copy → /agent-payment-setup → /agent-deploy
       ↓
  [Launch sản phẩm]
```
