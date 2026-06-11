---
description: 🌊 Thiết kế funnel TOFU → MOFU → BOFU
argument-hint: [funnel type]
---
Design a marketing funnel for your offer.

<args>$ARGUMENTS</args>

## Actions
- `design [type]` - Design new funnel (lead-magnet, webinar, launch, evergreen)
- `map` - Map existing funnel stages
- `optimize` - Get funnel optimization suggestions

## Process
1. Activate Attraction Agent
2. Use Funnel Architecture skill
3. Design TOFU → MOFU → BOFU flow
4. Output: Funnel blueprint with traffic → conversion path

## Examples
- `/agent-funnel design lead-magnet-to-sale` — Design a funnel from free lead magnet to paid product
- `/agent-funnel map webinar launch` — Map out a full webinar launch funnel with email sequences
- `/agent-funnel optimize checkout` — Get optimization suggestions for checkout page drop-offs

## Tips
- Keep funnels simple — 3-5 steps max; every extra step loses ~20% of traffic
- Every step needs one clear CTA; never give visitors two choices
- Test with free traffic (organic posts, DMs) before spending on paid ads

## ✅ Next Step

After designing funnel architecture:
1. **`/agent-content [platform]`** — Build content cho top-of-funnel (attract visitors)
2. **`/agent-lead-magnet [type]`** — Tạo lead magnet để capture emails ở middle-of-funnel
3. **`/agent-sales-page`** — Build sales page cho bottom-of-funnel (convert)

→ **Full workflow chain**: `/agent-offer` → **`/agent-funnel`** → `/agent-content` → `/agent-lead-magnet` → `/agent-sales-page` → `/agent-copy` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-funnel` giúp anh chị **thiết kế funnel architecture** — bản đồ traffic flow từ "người lạ" → "khách hàng" → "raving fan". Không có funnel rõ ràng = traffic đổ vào "lỗ hổng" và conversion thấp.

Attraction Agent sẽ design:
- **TOFU (Top of Funnel)**: cách thu hút traffic mới (content, ads, SEO)
- **MOFU (Middle of Funnel)**: cách capture + nurture (lead magnet, email sequence)
- **BOFU (Bottom of Funnel)**: cách convert ra revenue (sales page, checkout, upsell)
- **Conversion benchmarks** tại mỗi step (để biết step nào "leak")
- **Tech stack** (tools cần dùng: Telegram, SePay, Vercel, Drive)

Funnel chuẩn = mỗi 1000 visitor → 100 lead → 5-10 buyer → 2-3 upsell. Anh chị sẽ biết exact chỗ leak để fix.

### ⏱️ Thời gian

**30-45 phút** (1 funnel architecture hoàn chỉnh)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Có offer rồi nhưng không biết bán theo flow nào
- Conversion thấp dưới 1% — nghi traffic đi vào "dead end"
- Muốn scale từ organic sang paid ads (cần funnel rõ để track ROAS)
- Setup launch sản phẩm mới (cần roadmap end-to-end)
- Build evergreen funnel chạy tự động 24/7

❌ **KHÔNG dùng khi:**
- Chưa có offer (làm `/agent-offer` trước)
- Bán 1-1 high-ticket (5M+) → funnel quá overkill, dùng DM flow
- Đã có funnel + conversion > 5% → focus optimize (`/agent-optimize`)

### 🚀 Step-by-step walkthrough

**Bước 1: Xác định funnel type**

Anh chị chọn 1 trong 4 type chính:
- **`lead-magnet`**: Free PDF/checklist → email → tripwire 99K → core offer
- **`webinar`**: Free workshop 60-90min → pitch live → checkout sau workshop
- **`launch`**: 7-14 day promo (pre-launch content → cart open 3-5 ngày → close)
- **`evergreen`**: Always-on (ads → opt-in → email automation → sales page 24/7)

**Bước 2: Gõ command với type cụ thể**

```
/agent-funnel design lead-magnet-to-sale
/agent-funnel design webinar IELTS launch
/agent-funnel design evergreen dropshipping course
```

**Bước 3: Agent ask qualify**

> 🤖 Attraction Agent: Em design funnel này. 4 câu qualify:
> 1. AOV mục tiêu là bao nhiêu? (giúp em chọn funnel phù hợp)
> 2. Traffic source chính: organic (FB/IG) hay paid (FB ads/Google)?
> 3. Anh chị có email list chưa? Bao nhiêu sub?
> 4. Tech stack hiện có: gì? (Sheets, Telegram, SePay, Vercel, ConvertKit...)

**Bước 4: Agent build funnel blueprint**

Agent sẽ output:
- ASCII flowchart từng step
- Conversion benchmark cho mỗi step
- Email sequence nếu có MOFU
- Tech tool recommendation
- Estimated traffic → revenue calculation

**Bước 5: Implement từng step**

Output có actionable next-steps:

```
🎯 FUNNEL BLUEPRINT: Lead Magnet → IELTS Speaking 7.0 Course
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 STAGE 1: TOFU (Traffic)
   FB Reel "5 lỗi speaking band 5.5 vs 7.0" (3-5 reels/tuần)
   → Bio link → Landing page

   Benchmark: 10,000 view → 500 click landing (5% CTR)

📍 STAGE 2: MOFU (Capture)
   Landing page: "Lấy free 50 câu hỏi Speaking band 7.0"
   → Form email → Auto deliver PDF qua email

   Benchmark: 500 click → 150 opt-in (30% conversion)

📍 STAGE 3: MOFU (Nurture)
   Email sequence 5 emails (Day 0,1,2,4,7):
   - Day 0: Deliver PDF + welcome
   - Day 1: Story "Em từ band 5.0 lên 7.5"
   - Day 2: Common mistake (build trust)
   - Day 4: Case study học viên
   - Day 7: Offer sales page (open cart)

   Benchmark: 150 leads → 30 click sales page (20% CTR)

📍 STAGE 4: BOFU (Convert)
   Sales page 17 sections + SePay VietQR checkout

   Benchmark: 30 click → 3 buy (10% conversion)

📍 STAGE 5: POST-PURCHASE (Upsell)
   Thank you page → bump 1-1 mentor 990K (30% take rate)
   Email Day 7 post-purchase: VIP coaching 4.9M

💰 ESTIMATED:
   10,000 view → 3 sale × 1.99M = 5.97M revenue
   + Bump 990K × 0.9 = 891K
   + Upsell 4.9M × 0.3 = 1.47M
   = Total: 8.33M per 10K view

🔧 TECH STACK NEEDED:
   - Landing page: Vercel (deploy với /agent-deploy)
   - Email: ConvertKit or Mailerlite free
   - Payment: SePay VietQR (setup với /agent-payment-setup)
   - Notification: Telegram bot (setup với /agent-notification)
   - Delivery: Google Drive auto (setup với /agent-delivery)
```

### 💡 Real-world example

**Input:**
```
/agent-funnel design webinar dropshipping launch
```

**Conversation flow:**
```
Anh chị: /agent-funnel design webinar dropshipping launch

🤖 Attraction Agent: Em design webinar funnel. 4 câu qualify:
   1. AOV course: bao nhiêu?
   2. Traffic chính: FB ads hay organic?
   3. Email list hiện có: bao nhiêu sub?
   4. Anh chị live workshop được không hay chỉ recorded?

Anh chị:
   1. 2.99M course + 9.9M VIP cohort
   2. FB ads (test budget 5M/tháng)
   3. 800 subscriber
   4. Live được, 90 phút/tuần

🤖 Attraction Agent: Perfect. Em build webinar funnel...

   🎯 FUNNEL: Dropship Mastery Webinar Launch

   PRE-LAUNCH (Tuần -2 đến -1):
   - 5 FB Reel teaser case study học viên cũ
   - Email list warm: "Workshop free coming"
   - Build landing page register webinar

   REGISTER PHASE (5 ngày):
   - FB ads → register page (target: 500 đăng ký, CPL 30K)
   - Email confirm + reminder 3 emails

   WEBINAR LIVE (90 phút):
   - 60 phút value (case study + framework)
   - 30 phút pitch course 2.99M (early bird 1.99M)
   - Q&A 15 phút + checkout link active
   - Expected: 200 attend live × 8% buy = 16 sale

   POST-WEBINAR (3 ngày):
   - Email Day 1: Replay + bonus expire
   - Email Day 2: FAQ + objection handler
   - Email Day 3 (cart close): Last chance
   - Expected: +10 sale từ replay

   💰 ESTIMATE:
   - Ad spend: 15M (500 register × 30K)
   - Revenue: 26 sale × 1.99M = 51.7M
   - VIP upsell: 3 × 9.9M = 29.7M
   - Total: 81.4M | ROAS: 5.4x
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Quá nhiều step (7+) trong funnel | Mỗi step mất 20% traffic → cuối còn rất ít | Stick to 3-5 step max (TOFU + MOFU + BOFU + 1-2 upsell) |
| Cho 2 CTA ở 1 step | Khách bối rối, không click cái nào | Mỗi step 1 CTA rõ ràng (download / register / buy) |
| Không có nurture sequence (chạy ads thẳng sales page) | Cold traffic không convert (< 1%) | Add MOFU email 3-5 emails warm trước khi pitch |
| Sales page không match angle ad | Ad promise X, sales page nói Y → bounce | Đảm bảo headline sales page = headline ad |
| Tech stack quá phức tạp (5+ tools) | Setup tốn 1 tuần, bug nhiều | Stick to 3-4 tools max (Vercel + SePay + Telegram + Email) |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Funnel quá complex (10+ step) | Re-run: `/agent-funnel design simple [type]` để agent simplify |
| Không biết conversion benchmark có realistic không | Check workflows/attraction-content-workflow.md có conversion table |
| Tech stack đề xuất không có VN support | Specify: `/agent-funnel design [type] VN-friendly tools only` |
| Funnel evergreen mà không có email automation | Pair với `/agent-lead-magnet email-sequence` để build automation |

### 🎓 Pro tips

- **Map funnel HIỆN TẠI trước khi design mới** — `/agent-funnel map` để biết leak ở đâu
- **Test free traffic trước paid** — DM 50 prospects, nếu 5 mua → scale với ads
- **Email sequence > 1 mass email** — drip 5 emails over 7 days convert 3-5x hơn 1 mass blast
- **Tripwire (99-299K) giữa lead magnet và core** — khách paid 1 lần rồi sẽ paid lần 2 dễ hơn
- **Track UTM** mỗi step để biết exact drop-off — Excel/Sheets đủ, không cần GA

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-content [platform]`** | Build content TOFU thu hút traffic vào funnel |
| **`/agent-lead-magnet [type]`** | Build lead magnet cho MOFU capture |
| **`/agent-sales-page`** | Build sales page cho BOFU convert |
| **`/agent-copy email-sequence`** | Write 5-7 email nurture sequence |
| **`/agent-analytics`** | Track conversion từng step sau khi launch funnel |

### 📐 Workflow integration

```
Attraction & Content Workflow (Day 3-5):
  /agent-offer [sản phẩm]
       ↓
  /agent-funnel design [type]  ← anh chị đang ở đây
       ↓
  /agent-content [platform] batch  (TOFU)
       ↓
  /agent-lead-magnet [type]  (MOFU)
       ↓
  /agent-sales-page  (BOFU)
       ↓
  /agent-deploy → Launch traffic
```
