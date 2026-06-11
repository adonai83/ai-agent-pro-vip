# 🎯 Quick Win Launch Playbook — 4 Ngày Đầu Tiên

> **Mục tiêu**: Có đơn hàng đầu tiên + data analytics đủ để optimize trong 4 ngày sau khi sở hữu AI Agent Kit Pro.
>
> **Đối tượng**: Anh chị vừa mua kit, chưa có sản phẩm digital hoặc đã có nhưng chưa bán được.
>
> **Cam kết**: Làm theo từng bước → có kết quả thật. Nếu không, hoàn tiền 100% trong 24h.

---

## 🔥 Tại sao là 4 NGÀY (không phải 30 ngày)?

Vì sự thật:
- Anh chị KHÔNG cần sản phẩm hoàn hảo
- Anh chị KHÔNG cần audience 10K follower
- Anh chị KHÔNG cần funnel phức tạp

Anh chị chỉ cần **1 đơn hàng đầu tiên + đủ data để biết kênh nào convert** để chứng minh:
- ✓ Có người trả tiền cho sản phẩm của mình
- ✓ Hệ thống automation hoạt động
- ✓ Tracking funnel đo đếm được mọi step
- ✓ Bản thân CÓ THỂ làm được

→ 1 đơn đầu tiên + 1 winning channel = niềm tin và lộ trình để tiếp tục scale.

---

## 📅 NGÀY 1 — VALIDATE (3-4 giờ)

### Mục tiêu cuối ngày:
- ✓ Có 1 ý tưởng sản phẩm digital được validate
- ✓ Có outline cụ thể (5-7 bullet points)
- ✓ Có brand identity sơ bộ (tên, màu, tone)
- ✓ Có 5-10 người target khả thi đã tag (bạn bè, follower, khách cũ)

### Bước 1: Pick a niche (45 phút)

Mở Claude Code, gõ:
```
/agent-research [ngành của anh chị]
```

Ví dụ:
- `/agent-research dạy IELTS online` (nếu anh chị là giáo viên tiếng Anh)
- `/agent-research dropshipping Shopee` (nếu anh chị bán online)
- `/agent-research coaching marketing` (nếu anh chị là consultant)

**Offer Agent** sẽ trả về:
- 5 ngách nhỏ trong ngành đó
- Mức độ cạnh tranh từng ngách
- Giá trung bình thị trường
- 3 đối thủ chính

→ Chọn **1 ngách** anh chị thấy phù hợp NHẤT với chuyên môn.

### Bước 2: Đóng gói offer (1 giờ)

Gõ:
```
/agent-offer [tên sản phẩm]
```

Ví dụ: `/agent-offer Khoá học IELTS 7.0 trong 3 tháng`

**Offer Agent** sẽ build:
- Promise chính (outcome cụ thể)
- 3-5 module/phần
- 2-3 bonus
- Giá đề xuất (front-end + upsell)
- Hormozi Value Equation score

⚠️ **Quan trọng**: Giá front-end nên **dưới 1M VND** cho đơn đầu tiên. Mục tiêu là VALIDATE, không phải maximize revenue.

### Bước 3: Validate trước khi xây (1 giờ)

Đăng 1 post lên Facebook/Zalo cá nhân:

> "Sắp ra mắt [sản phẩm], target [audience]. Ai quan tâm comment 'INFO' để nhận thông báo + giảm 30% cho 10 người đầu."

→ Nếu **5+ comment "INFO"** trong 24h → có demand. Tiếp tục.
→ Nếu **dưới 3 comment** → đổi niche/agent-offer khác.

### Bước 4: Brand setup nhanh (45 phút)

Gõ:
```
/agent-brand setup [tên brand]
```

**Brand Agent** sẽ build:
- Brand name + tagline
- Color palette (3-5 màu chính)
- Tone of voice
- Logo concept (text-based hoặc emoji)
- Sample bio cho FB/IG/TikTok

→ Đây là foundation cho mọi content sau này. Đừng skip.

### Bước 5: List 10 người target tag được (30 phút)

Liệt kê ra 10 người mà anh chị BIẾT họ có pain này:
- Khách hàng cũ
- Bạn bè làm trong ngành tương tự
- Follower thường tương tác

→ Note: Mai sẽ DM/inbox riêng họ sau khi sales page live.

### Deliverable ngày 1:
- [ ] 1 offer đã được Offer Agent đóng gói
- [ ] 1 post validate trên FB cá nhân với 5+ "INFO"
- [ ] Brand identity sơ bộ (tên, màu, tone)
- [ ] List 10 người target

---

## 🔧 NGÀY 2 — BUILD + TRACKING (5-6 giờ)

### Mục tiêu cuối ngày:
- ✓ Có sales page LIVE trên Vercel
- ✓ Có thanh toán SePay hoạt động
- ✓ Có Telegram bot ping khi có đơn
- ✓ **4 pixel tracking đầy đủ** (GA4 + Meta + TikTok + Clarity)
- ✓ **5-step funnel events hoạt động**

### 🌅 SÁNG (3 giờ) — BUILD SẢN PHẨM

### Bước 1: Build sales page (2 giờ)

Gõ:
```
/agent-sales-page [tên sản phẩm] [giá]
```

Ví dụ: `/agent-sales-page Khoá IELTS 7.0 3 tháng 599K`

**Conversion Agent** sẽ build sales page hoàn chỉnh theo blueprint 17 sections:
- Hero, Pain section, Solution
- Offer stack, Guarantee, FAQ
- Final CTA

→ Output: 1 file HTML (giống `index.html` mà anh chị đang nhìn này).

### Bước 2: Customize + Setup SePay (45 phút)

Chỉnh sửa trong file HTML:
- Tên anh chị / Tên brand
- Color palette (từ brand setup ngày 1)
- Founder story (1-2 đoạn câu chuyện anh chị)
- `YOUR_BANK_ACCOUNT` → STK SePay của anh chị
- `YOUR_BANK_CODE` → mã NH (VPB/TCB/ACB...)
- `YOUR_AMOUNT` → giá sản phẩm

### Bước 3: Deploy Vercel + Telegram bot (15 phút)

```bash
cd plans/launch
vercel --prod
```

Setup Telegram bot theo `plans/playbooks/notification-setup-guide.md`:
1. Tạo bot mới với @BotFather
2. Lấy bot token + chat ID
3. Setup SePay webhook → bot ping

### 🌆 CHIỀU (2-3 giờ) — TRACKING ĐẦY ĐỦ

### Bước 4: Setup 4 pixel tracking codes (1 giờ)

Gõ:
```
/tracking codes
```

**Tracking Agent** sẽ build 4 pixel codes:
1. **GA4** — Google Analytics 4 (free, đo lường tổng thể)
2. **Meta Pixel** — Facebook/Instagram Ads (cần cho FB Ads)
3. **TikTok Pixel** — TikTok Ads (cần cho TikTok Ads)
4. **Microsoft Clarity** — Heatmap + Session recording (free, debug UX)

→ Lấy 4 Pixel IDs từ các platform tương ứng, paste vào HTML, deploy.

### Bước 5: Setup 5-step funnel events (1 giờ)

Gõ:
```
/tracking events
```

**Tracking Agent** sẽ fire 5 events trên đường khách đi:
1. `view_item` — Khách vào sales page
2. `add_to_cart` — Click "SỞ HỮU NGAY"
3. `begin_checkout` — Vào trang checkout
4. `add_payment_info` — Nhìn thấy QR code
5. `purchase` — Thanh toán xong

Plus 2 engagement events:
- `engaged_scroll_70` — Scroll qua 70% trang
- `engaged_time_60` — Ở trên trang 60 giây

→ Đây là **xương sống** để biết khúc nào khách drop. Không có nó = mù.

### Bước 6: Integration check + test full flow (45 phút)

Gõ:
```
/agent-integration
```

**Tracking Agent** sẽ check:
- 4 pixels có fire đủ không (dùng GA4 Debug + Meta Pixel Helper extension)
- 5 events có trigger đúng order không
- Conversion API có connect không

→ Sau đó test:
1. Mở sales page mobile, scroll, click CTA
2. Vào checkout, fill form, nhìn QR
3. Chuyển 10K test
4. Đợi 30-60 giây → Telegram bot ping?
5. Mở GA4 Realtime → thấy 5 events fire đủ?

### Deliverable ngày 2:
- [ ] Sales page LIVE với URL Vercel
- [ ] SePay payment + Telegram bot hoạt động
- [ ] 4 pixels (GA4 + Meta + TikTok + Clarity) fire đầy đủ
- [ ] 5-step funnel events + 2 engagement events hoạt động
- [ ] Test 10K transaction thành công, data về GA4 Realtime

---

## 🚀 NGÀY 3 — LAUNCH: CONTENT + ADS (5-6 giờ)

### Mục tiêu cuối ngày:
- ✓ 7-day content pack đã produce + schedule
- ✓ FB Ads campaign LIVE (budget 200-500K/ngày)
- ✓ TikTok Ads campaign LIVE (nếu có)
- ✓ 100+ người biết về sản phẩm
- ✓ 500-1000 reach từ ads

### 🌅 SÁNG (2-3 giờ) — CONTENT PRODUCTION

### Bước 1: 7-day content pack (1.5 giờ)

Gõ:
```
/agent-content 7-day-pack [niche]
```

Ví dụ: `/agent-content 7-day-pack IELTS online`

**Attraction Agent** sẽ build 7 posts:
- Day 1: Pain awareness (khơi pain)
- Day 2: Founder story (vì sao em build)
- Day 3: Behind-the-scenes (cho thấy expertise)
- Day 4: Quick tip (free value)
- Day 5: Customer story / testimonial
- Day 6: Objection handling
- Day 7: Hard pitch + CTA

Mỗi post có:
- Hook headline
- Body copy
- Image prompt (cho Canva/AI image)
- CTA cụ thể

→ Schedule 7 posts qua 7 ngày tới, mỗi ngày 1 post.

### Bước 2: Ad creatives (1 giờ)

Gõ:
```
/agent-ad-creative facebook 5
/agent-ad-creative tiktok 3
```

**Ads Agent** sẽ build:
- 5 Facebook ad variations (carousel, single image, video, UGC, testimonial)
- 3 TikTok ad scripts (15s, 30s, hook-driven)

→ Mỗi ad có headline, primary text, CTA, image/video prompt.

### 🌆 CHIỀU (2-3 giờ) — LAUNCH CAMPAIGNS

### Bước 3: FB Ads campaign setup (1 giờ)

Mở Meta Ads Manager:
1. Tạo Campaign: **Sales** objective
2. Ad Set: Audience = Interest-based (target niche keywords)
3. Budget: **200-500K VND/ngày** cho ngày đầu
4. Placement: Auto (FB + IG + Stories)
5. Upload 5 ad variations (từ bước 2)
6. Pixel: chọn Meta Pixel đã setup ngày 2

→ **Quan trọng**: Conversion event = `purchase` (đã fire từ ngày 2).

### Bước 4: TikTok Ads campaign (45 phút) — Optional nếu có TikTok pixel

Mở TikTok Ads Manager:
1. Tạo Campaign: **Conversions** objective
2. Ad Group: Audience = Interest + Behavioral
3. Budget: **100-300K VND/ngày**
4. Upload 3 ad videos
5. Pixel: TikTok Pixel đã setup

### Bước 5: Schedule content + Soft launch (1 giờ)

1. **Schedule 7 posts** lên Meta Business Suite (FB + IG) + TikTok
2. **Đăng Day 1 content NGAY** lên FB cá nhân + page
3. **DM 10 người** đã list ngày 1:

```
Hi [tên], em vừa launch [sản phẩm].

Em thấy mấy lần [tên] có quan tâm đến [chủ đề pain] — thử coi đây có hợp với [tên] không.

Link: [URL Vercel]

Có gì feedback giúp em nha 🙏
```

4. **Đăng lên 3-5 group** Facebook/Zalo trong ngách (tone chia sẻ, không hard-sell)

### Deliverable ngày 3:
- [ ] 7-day content pack đã produce + schedule
- [ ] FB Ads campaign LIVE với 5 ad variations
- [ ] TikTok Ads campaign LIVE (optional)
- [ ] Day 1 content đã đăng FB cá nhân + group
- [ ] 10 người network đã được DM
- [ ] Ads bắt đầu chạy → có impression đầu tiên

---

## 📊 NGÀY 4 — GẶT HÁI + TỐI ƯU (4-5 giờ)

### Mục tiêu cuối ngày:
- ✓ **🎯 1+ đơn hàng thực** (KPI quan trọng nhất)
- ✓ Phân tích data 24h ads + content
- ✓ Identify winning ad + losing ad
- ✓ Optimize sales page dựa trên Clarity heatmap
- ✓ Plan ngày 5-7 dựa trên data

### 🌅 SÁNG (2-3 giờ) — DATA ANALYSIS

### Bước 1: Daily report (45 phút)

Gõ:
```
/agent-daily-report
```

**Insights Agent** sẽ pull data từ:
- GA4: Sessions, conversion rate, drop-off ở step nào
- Meta Ads: Impressions, CTR, CPC, ROAS từng ad
- TikTok Ads: VTR, CTR, CPM, conversions
- Clarity: Heatmap, rage clicks, dead clicks

→ Output: Bảng tổng hợp + 3 insights chính + 3 action items.

### Bước 2: Clarity insights — Heatmap deep dive (45 phút)

Gõ:
```
/agent-clarity insights
```

**Tracking Agent** sẽ analyze:
- Khách scroll tới đâu? (heatmap)
- Section nào bị skip? (low attention)
- Section nào khách dừng lâu? (high engagement)
- Có rage click / dead click ở chỗ nào không?

→ Tìm 2-3 section CẦN sửa trên sales page.

### Bước 3: Revenue report (30 phút)

Gõ:
```
/agent-revenue [past-24h]
```

**Insights Agent** sẽ tính:
- Total revenue
- AOV (Average Order Value)
- CAC (Customer Acquisition Cost) từng kênh
- ROAS (Return on Ad Spend)
- Profit margin

→ Identify winning channel: FB Ads vs TikTok Ads vs Organic.

### Bước 4: Identify winners + losers (30 phút)

Trong FB Ads Manager:
- **Winning ads** (CTR >2%, ROAS >2x) → Tăng budget 20-50%
- **Losing ads** (CTR <0.5%, không có conversion) → Pause
- **Pending ads** (chưa đủ data) → Wait 24h thêm

### 🌆 CHIỀU (2 giờ) — OPTIMIZE & SCALE

### Bước 5: Optimize FB Ads (45 phút)

Gõ:
```
/agent-fb-ads optimize
```

**Ads Agent** sẽ recommend:
- Tăng budget winning ad theo công thức 20% rule
- Build 3 ad variations mới từ winning ad
- Adjust targeting nếu CAC cao
- Setup retargeting cho khách đã view_item nhưng chưa purchase

### Bước 6: Optimize sales page (45 phút)

Gõ:
```
/agent-optimize sales-page
```

**Conversion Agent** sẽ recommend (dựa trên Clarity heatmap):
- Move CTA cao hơn nếu khách không scroll tới
- Rewrite hook headline nếu bounce rate cao
- Add testimonial section nếu trust thấp
- Simplify checkout nếu drop-off ở begin_checkout cao

→ Edit HTML + deploy lại Vercel.

### Bước 7: Capture testimonial từ khách đầu tiên (30 phút)

Khi đã có 1+ đơn:
- Inbox khách: "Anh chị có 30 giây share cảm nhận giúp em không?"
- Format: Video Zalo / screenshot chat / voice note
- Update vào sales page trong section testimonial

→ 1 testimonial thực = boost conversion 10-30%.

### Deliverable ngày 4:
- [ ] **🎯 1+ đơn hàng thực**
- [ ] Daily report đầy đủ (4 platforms data)
- [ ] Clarity heatmap analyzed
- [ ] Winning ads identified + scaled
- [ ] Losing ads paused
- [ ] Sales page optimized v2 LIVE
- [ ] 1 testimonial captured + added to sales page

---

## 🎯 NẾU CHƯA CÓ ĐƠN SAU NGÀY 4

KHÔNG sao. Data anh chị có giờ sẽ chỉ ra chính xác vấn đề ở đâu:

### Tình huống 1: CTR cao, CR thấp (>2% CTR, <1% CR)
→ **Vấn đề ở sales page**
- Hook hay nhưng nội dung không deliver
- Đọc Clarity heatmap → fix section drop-off cao nhất
- Gõ `/agent-copy hero-headline [audience] [pain]` để A/B test

### Tình huống 2: CTR thấp, ấn tượng cao (>1000 impressions, <0.5% CTR)
→ **Vấn đề ở ad creative**
- Headline không hook
- Image không stop-the-scroll
- Gõ `/agent-ad-creative facebook 5` để build set mới

### Tình huống 3: Impression thấp, budget không spend hết
→ **Vấn đề ở targeting**
- Audience quá narrow
- Bid quá thấp
- Expand audience hoặc switch sang Advantage+ targeting

### Tình huống 4: Có purchase event fire nhưng không có khách thật
→ **Vấn đề ở tracking**
- Có thể purchase event fire sai
- Check GA4 Debug View
- Check Meta Pixel Helper

### Tình huống 5: Hoàn toàn im lặng (no clicks, no inbox)
→ **Vấn đề ở niche/agent-offer fit**
- Niche có thể quá nhỏ hoặc sai target
- Offer không match với pain
- Quay lại ngày 1 — `/agent-research` ngách khác

---

## 💡 PRO TIPS

### Tip 1: Đừng đợi "hoàn hảo"
- Sales page xấu nhưng LIVE > sales page đẹp nhưng draft
- Sản phẩm 70% hoàn thiện + có khách > sản phẩm 100% chưa có ai dùng
- Iterate dựa trên feedback thực, không phải imagination

### Tip 2: Pricing thử nghiệm
- Đơn đầu tiên launch với "founding member price" (giảm 30-50%)
- Tăng giá khi có 5 đơn / 10 đơn / 25 đơn
- Mỗi milestone → 1 lần tăng giá

### Tip 3: Tracking là não bộ
- Không có tracking = bay mù
- 4 pixels + 5 events = đủ để biết khúc nào cần fix
- Đừng skip ngày 2 chiều dù tốn 2-3 giờ

### Tip 4: Ad budget kỷ luật
- Ngày 3: 200-500K/ngày (test)
- Ngày 4: nếu ROAS >2x → tăng 20% mỗi ngày
- Nếu ROAS <1x sau 48h → pause, rebuild creative
- **NEVER** tăng budget hơn 50% trong 1 ngày (kill learning phase)

### Tip 5: Track everything
Mở Google Sheet đơn giản:
| Ngày | Source | Impressions | Click | Inbox | Mua | Revenue | CAC | ROAS |
|------|--------|-------------|-------|-------|-----|---------|-----|------|
| 12/1 | FB Ads | 5000 | 80 | 5 | 1 | 599K | 350K | 1.7x |
| 12/1 | Organic | 200 | 15 | 3 | 1 | 599K | 0 | ∞ |

→ Sau 1 tuần biết kênh nào convert tốt nhất.

### Tip 6: Đừng burnout ngày 4
Nếu ngày 4 chưa có đơn:
- Không tự trách
- Data anh chị có giờ rất quý — đủ để biết fix ở đâu
- Đa số sản phẩm phải iterate 2-3 lần mới fit
- Tiếp tục ngày 5, 6, 7... đừng dừng

---

## 📞 NẾU STUCK — INBOX EM

Email: support@society-automation.com
Telegram: t.me/+I10YScbdfLRiNDRl (Community Group)
Bot: @AIAgentKitProBot

→ Em sẽ trả lời trong 24h.

---

## ✅ Sau 4 ngày — Next steps

Khi anh chị có 1+ đơn + data analytics:
1. **Follow-up khách**: Xin testimonial, upsell OTO
2. **Scale winning ad**: Tăng budget 20%/ngày
3. **Build retargeting**: Audience đã view_item / add_to_cart
4. **Mở rộng platforms**: Thêm TikTok organic, YouTube Shorts
5. **Xem `30-Day First-100-Customers Playbook`** — lộ trình 30 ngày tiếp theo

---

> **"Em build kit này vì em từng vật vã 6 tháng không có đơn đầu. Playbook này là rút gọn của 6 tháng đó thành 4 ngày."** — Founder
