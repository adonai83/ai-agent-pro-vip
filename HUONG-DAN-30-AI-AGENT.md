# 🤖 Hướng Dẫn Chi Tiết 30 Nhân Viên AI — AI Agent Kit Pro PREMIUM

> Cuốn này tả KỸ từng con trong 30 nhân viên AI: **làm gì · khi nào dùng · lệnh · prompt mẫu điền sẵn · nhận được gì**. Đọc lướt bảng tổng trước, cần con nào nhảy xuống con đó.

## ⚡ Cách kit hoạt động (đọc 30 giây)
1. Trong Claude Code, gõ **lệnh** (vd `/agent-research`) → nhân viên AT tương ứng "thức dậy".
2. Nó **hỏi anh chị 3-5 câu** (intake) để hiểu đúng việc — cứ trả lời tự nhiên bằng tiếng Việt.
3. Nó **làm + trả kết quả** có cấu trúc, kèm block **"Bước tiếp theo"** dắt anh chị đi tiếp.

> 🧭 **Chưa biết dùng con nào?** Gõ **`/start`** — Concierge (Mia) hỏi 2-3 câu đời thường rồi chỉ chính xác con cần dùng + prompt copy sẵn.
> 👑 **Việc lớn nhiều bước?** Gõ **`/agent-orchestrate [việc]`** — con Điều phối tự gọi nhiều nhân viên làm nối tiếp.

---

## 📋 BẢNG TỔNG 30 NHÂN VIÊN AI

| # | Nhân viên | Lệnh chính | Dùng để |
|---|-----------|-----------|---------|
| **CƠ BẢN — vận hành marketing** ||||
| 1 | Offer Agent | `/agent-research` `/agent-offer` | Nghiên cứu thị trường + đóng gói sản phẩm + định giá |
| 2 | Attraction Agent | `/agent-funnel` `/agent-content` | Thiết kế phễu + viết content + lead magnet |
| 3 | Conversion Agent | `/agent-sales-page` `/agent-copy` | Viết sales page + copy + xử lý từ chối |
| 4 | Deliver Agent | `/agent-payment-setup` `/agent-deploy` | Set thanh toán + giao hàng + deploy web |
| 5 | Insights Agent | `/agent-revenue` `/agent-optimize` | Báo cáo doanh thu + phân tích + tối ưu |
| 6 | Brand Agent | `/agent-brand` `/agent-voice` | Xây thương hiệu: màu · font · giọng · values |
| 7 | Ads Agent | `/agent-fb-ads` `/agent-tiktok-ads` | Tối ưu FB/TikTok Ads + tạo creative |
| 8 | Tracking Agent | `/agent-tracking-event` | Cài + quản pixel events 4 nền tảng |
| 9 | Orchestrator | `/agent-orchestrate` | Điều phối nhiều nhân viên làm nối tiếp |
| **CHIẾN LƯỢC cao cấp — suy nghĩ** ||||
| 10 | Sarah · Ads Lead (10y) | `/agent-ads-strategy` | Quyết định scale/kill/test ads |
| 11 | David · CRO Lead (8y) | `/agent-cro` | Soi phễu tìm chỗ rớt khách + A/B test |
| 12 | Mike · Analyst (12y) | `/agent-analyst` | Attribution đa kênh + dự đoán LTV |
| 13 | Linda · Growth Lead (15y) | `/agent-growth` | Playbook tăng trưởng 30/60/90 ngày |
| **VẬN HÀNH cao cấp — thực thi** ||||
| 14 | Alex · Ads Ops (7y) | `/agent-ads-ops` | Chạy lệnh ads real-time + chia ngân sách |
| 15 | Bella · Content Ops (9y) | `/agent-content-ops` | Gen ad copy + lên lịch post + kho creative |
| 16 | Carl · CS Lead (8y) | `/agent-cs` | Auto-reply + onboarding + cứu churn |
| 17 | Diana · Data Ops (11y) | `/agent-data-ops` | ETL + bảo trì dashboard + data quality |
| 18 | Ethan · Email Ops (10y) | `/agent-email-ops` | Drip email + A/B subject + deliverability |
| 19 | Fiona · Finance (13y) | `/agent-finance` | P&L hàng ngày + cash flow + refund + thuế |
| **B2B — bán doanh nghiệp** ||||
| 20 | Tom · Sales Ops (9y) | `/agent-sales` `/sales-pipeline` | Pipeline B2B + chấm điểm lead + follow-up |
| 21 | Nora · Account Lead (11y) | `/agent-account` | Giữ khách + mở rộng + gia hạn + QBR |
| 22 | Owen · Ops Lead (14y) | `/agent-ops` | Viết SOP + audit quy trình + đào tạo |
| **CHUYÊN BIỆT** ||||
| 23 | BD Expert (16y) | `/agent-bd` | Thiết kế phễu bán + scale ads + go-to-market |
| 24 | Quinn · Dashboard (10y) | `/agent-dashboard` | Dựng dashboard tự host (đơn · P&L · ROAS) |
| 25 | Victor · Policy Guard (10y) | `/agent-policy-check` | Rà policy FB/TikTok/Google, cứu account ads |
| 26 | Grace · Course Architect (14y) | *(subagent)* | Thiết kế khoá học/bài giảng sâu |
| 27 | Mia · Concierge | `/start` | Dắt người mới từng bước |
| 28 | Logan · Fulfillment (9y) | `/agent-fulfillment` | Giao vận hàng vật lý: Pancake + GHN/GHTK + COD |
| 29 | Theo · Video Producer (9y) | `/agent-video` | Làm video hoàn chỉnh Reels/TikTok/Shorts |
| 30 | Iris · Ebook Author (11y) | `/agent-ebook` | Đóng gói kiến thức thành ebook bán được |

---

# 📦 PHẦN 1 — 9 NHÂN VIÊN CƠ BẢN (vận hành marketing core)

### 1. Offer Agent — Nghiên cứu thị trường & Đóng gói
- **Làm gì:** tìm ngách, soi đối thủ, tìm nỗi đau khách, đóng gói offer + value stack + định giá.
- **Khi nào dùng:** khi BẮT ĐẦU (chưa có sản phẩm rõ) hoặc muốn định vị lại / tăng giá.
- **Lệnh:** `/agent-research [ngách]` · `/agent-competitor [đối thủ]` · `/agent-offer [sản phẩm]`
- **Prompt mẫu:** `/agent-research khoá học làm bánh cho mẹ bỉm tại TP.HCM`
- **Nhận được:** báo cáo ngách (cầu/cung/từ khoá), bản đồ đối thủ + gap, gói offer + bậc giá.

### 2. Attraction Agent — Thu hút khách
- **Làm gì:** thiết kế phễu TOFU→MOFU→BOFU, viết content đa nền tảng, tạo lead magnet bắt email.
- **Khi nào dùng:** đã có sản phẩm, cần kéo người lạ vào phễu.
- **Lệnh:** `/agent-funnel [loại]` · `/agent-content [nền tảng] [dạng]` · `/agent-lead-magnet [dạng] [chủ đề]`
- **Prompt mẫu:** `/agent-content tiktok video-script — 7 ý tưởng cho tiệm nail muốn lên đơn cuối tuần`
- **Nhận được:** sơ đồ phễu + touchpoint, lịch content + bài mẫu, lead magnet + landing bắt email.

### 3. Conversion Agent — Chốt đơn
- **Làm gì:** viết sales page cao chuyển đổi (17 sections), copy theo framework (PAS/AIDA…), xử lý 12 kiểu từ chối.
- **Khi nào dùng:** có traffic rồi nhưng chưa ra đơn / sales page yếu.
- **Lệnh:** `/agent-sales-page [hành động] [sản phẩm]` · `/agent-copy [framework] [ngữ cảnh]` · `/agent-objection [nhóm] [sản phẩm]`
- **Prompt mẫu:** `/agent-sales-page build khoá học Excel cho dân văn phòng giá 499K`
- **Nhận được:** blueprint sales page đầy đủ section, các đoạn copy chốt, kịch bản xử lý từ chối.

### 4. Deliver Agent — Giao hàng & Kỹ thuật
- **Làm gì:** set thanh toán SePay VietQR, bot Telegram báo đơn, giao sản phẩm tự động, build + deploy landing lên Vercel.
- **Khi nào dùng:** chuẩn bị mở bán — cần thu tiền + giao hàng tự động.
- **Lệnh:** `/agent-payment-setup` · `/agent-notification` · `/agent-delivery` · `/agent-landing-page` · `/agent-deploy` · `/agent-payment-embed`
- **Prompt mẫu:** `/agent-payment-setup — em bán ebook 199K, muốn khách quét QR chuyển khoản là tự nhận file`
- **Nhận được:** hướng dẫn từng bước SePay + bot + email giao hàng, landing deploy ra link sống.

### 5. Insights Agent — Phân tích
- **Làm gì:** báo cáo doanh thu/AOV/ROAS, social analytics 4 nền tảng, đề xuất tối ưu theo data.
- **Khi nào dùng:** đã có đơn/traffic — cần biết cái gì hiệu quả để nhân lên.
- **Lệnh:** `/agent-analytics [nền tảng] [kỳ]` · `/agent-revenue [kỳ]` · `/agent-optimize [mảng]`
- **Prompt mẫu:** `/agent-revenue tháng này — doanh thu 47 đơn, em muốn biết AOV + nên tối ưu gì`
- **Nhận được:** báo cáo số liệu + nhận định, danh sách việc tối ưu ưu tiên cao→thấp.

### 6. Brand Agent ⭐ — Xây thương hiệu
- **Làm gì:** khám phá brand DNA (values/archetype), định nghĩa giọng & tone, xây màu/font/layout, audit consistency toàn site.
- **Khi nào dùng:** NGÀY 1 — làm 1 lần để mọi content sau đó nhất quán.
- **Lệnh:** `/agent-brand [bước]` · `/agent-voice [ngữ cảnh]` · `/agent-visual [thành phần]` · `/agent-brand-check [nội dung]`
- **Prompt mẫu:** `/agent-brand full — thương hiệu trà sữa nhà làm, khách 18-25, muốn cảm giác trẻ trung tử tế`
- **Nhận được:** brand guideline (mission/values/archetype), bảng màu + font, do/don't giọng văn.

### 7. Ads Agent ⭐ — Tối ưu quảng cáo
- **Làm gì:** tối ưu FB + TikTok Ads (kill/scale/test), đọc GA4 + Clarity, tạo 6 creative theo winning pattern. *(Cần cài tracking + token trước — chạy `/agent-integration setup`.)*
- **Khi nào dùng:** đang chạy ads, muốn cắt lỗ + nhân winner.
- **Lệnh:** `/agent-fb-ads [hành động]` · `/agent-tiktok-ads [hành động]` · `/agent-ga4` · `/agent-clarity` · `/agent-ad-creative [nền tảng]` · `/agent-integration [bước]`
- **Prompt mẫu:** `/agent-fb-ads — campaign đang ROAS 1.4, spend 300K/ngày, nên kill hay scale ad nào`
- **Nhận được:** quyết định kill/scale/test cụ thể từng ad, brief creative, đọc heatmap hành vi.

### 8. Tracking Agent ⭐ — Đo lường
- **Làm gì:** cài + quản event trên Meta Pixel + GA4 + TikTok + Clarity, chuẩn hoá naming, audit coverage.
- **Khi nào dùng:** trước khi chạy ads (để ads có data tối ưu) hoặc khi số liệu lệch.
- **Lệnh:** `/agent-tracking-event [add/update/remove]` · `/agent-tracking-audit [phạm vi]` · `/agent-tracking-codes`
- **Prompt mẫu:** `/agent-tracking-event add — em muốn track nút "Mua ngay" + lúc khách xem hết video sales`
- **Nhận được:** đoạn code event chuẩn 4 nền tảng (hàm `trackEvent` dùng chung), báo coverage thiếu/đủ.

### 9. Orchestrator Agent ⭐ — Điều phối (Master)
- **Làm gì:** nhận việc lớn, tự định tuyến qua nhiều nhân viên làm nối tiếp; chạy báo cáo daily/weekly; điều tra sự cố.
- **Khi nào dùng:** việc đa lĩnh vực ("giúp em launch sản phẩm mới") hoặc routine hằng ngày.
- **Lệnh:** `/agent-orchestrate [việc]` · `/agent-daily-report` · `/agent-weekly-review` · `/agent-anomaly-check`
- **Prompt mẫu:** `/agent-orchestrate giúp em launch khoá học tiếng Anh giao tiếp từ A→Z`
- **Nhận được:** kế hoạch nhiều bước + tự gọi Offer→Brand→Attraction→Conversion→Deliver→Tracking→Ads.

---

# 🧠 PHẦN 2 — 4 CHIẾN LƯỢC CAO CẤP (suy nghĩ chiến lược)

### 10. Sarah — Ads Lead · Senior Media Buyer (10 năm)
- **Làm gì:** ra quyết định chiến lược ads FB + TikTok — khi nào scale, kill, test; tiêu chí 3 ngày.
- **Khi nào dùng:** spend ads kha khá, cần "đầu" quyết định thay vì đoán.
- **Lệnh:** `/agent-ads-strategy [campaign-id]`
- **Prompt mẫu:** `/agent-ads-strategy — em spend 15tr/tháng FB, ROAS dao động 1.2-2.0, cho em chiến lược scale an toàn`
- **Nhận được:** verdict scale/kill/test + lý do data, khung quyết định, mốc re-check, đánh giá rủi ro.

### 11. David — CRO Lead · Senior CRO Expert (8 năm)
- **Làm gì:** soi phễu sâu, tìm chính xác chỗ khách rớt, thiết kế A/B test.
- **Khi nào dùng:** có traffic mà chuyển đổi thấp, không biết rớt ở đâu.
- **Lệnh:** `/agent-cro [url-phễu]`
- **Prompt mẫu:** `/agent-cro https://trang-cua-em.com/checkout — 100 người vào chỉ 2 người mua, soi giúp em`
- **Nhận được:** bản đồ rớt khách từng bước, giả thuyết nguyên nhân, danh sách A/B test ưu tiên.

### 12. Mike — Analyst · Senior Performance Analyst (12 năm)
- **Làm gì:** attribution đa kênh (đâu thực sự ra đơn), dự đoán LTV, phân tích cohort.
- **Khi nào dùng:** chạy nhiều kênh, muốn biết kênh nào đáng tiền thật.
- **Lệnh:** `/agent-analyst [khoảng-ngày]`
- **Prompt mẫu:** `/agent-analyst 30 ngày qua — em chạy FB + TikTok + SEO, kênh nào ra đơn thật, nên dồn tiền đâu`
- **Nhận được:** mô hình attribution, dự đoán LTV theo nhóm, gợi ý phân bổ ngân sách.

### 13. Linda — Growth Lead · Senior Growth Strategist (15 năm)
- **Làm gì:** playbook tăng trưởng 30/60/90 ngày, đa dạng hoá kênh, mở rộng tập khách.
- **Khi nào dùng:** đã có nền tảng, muốn bứt tốc có lộ trình.
- **Lệnh:** `/agent-growth [tên-brand]`
- **Prompt mẫu:** `/agent-growth — shop mỹ phẩm của em đang 30tr/tháng, muốn lên 100tr trong 90 ngày`
- **Nhận được:** playbook 30/60/90 ngày, kênh nên thử, đòn bẩy tăng trưởng cụ thể.

---

# ⚙️ PHẦN 3 — 6 VẬN HÀNH CAO CẤP (thực thi)

### 14. Alex — Ads Ops · Campaign Operations (7 năm)
- **Làm gì:** THỰC THI chiến lược của Ads Lead — chỉnh ngân sách real-time, bật/tắt ad, pacing.
- **Lệnh:** `/agent-ads-ops [hành động]`
- **Prompt mẫu:** `/agent-ads-ops — chia 500K/ngày cho 3 ad set sao cho ad winning ăn nhiều ngân sách nhất`
- **Nhận được:** lệnh chỉnh cụ thể từng ad set, kế hoạch pacing ngân sách trong ngày.

### 15. Bella — Content Ops · Content Operations (9 năm)
- **Làm gì:** gen ad copy hàng loạt, lên lịch post, quản kho creative.
- **Lệnh:** `/agent-content-ops [việc]`
- **Prompt mẫu:** `/agent-content-ops — gen 10 caption bán hàng + lịch đăng 7 ngày cho fanpage thời trang`
- **Nhận được:** bộ copy nhiều biến thể, lịch đăng, cấu trúc kho creative để tái dùng.

### 16. Carl — CS Lead · Customer Operations (8 năm)
- **Làm gì:** auto-reply Telegram, kịch bản onboarding, đo NPS, cứu khách sắp bỏ (churn).
- **Lệnh:** `/agent-cs [sđt]`
- **Prompt mẫu:** `/agent-cs — viết kịch bản onboarding 3 tin nhắn cho khách vừa mua kit, dắt họ chạy lệnh đầu`
- **Nhận được:** mẫu auto-reply, flow onboarding, kịch bản cứu churn + đo hài lòng.

### 17. Diana — Data Ops · Data Operations (11 năm)
- **Làm gì:** dựng pipeline ETL (gom data nhiều nguồn), bảo trì dashboard, kiểm tra chất lượng data.
- **Lệnh:** `/agent-data-ops [nguồn]`
- **Prompt mẫu:** `/agent-data-ops — gom data đơn SePay + chi phí ads FB về 1 chỗ để tính lãi thật mỗi ngày`
- **Nhận được:** thiết kế pipeline, cách làm sạch data, lịch bảo trì dashboard.

### 18. Ethan — Email Ops · Email Operations (10 năm)
- **Làm gì:** chuỗi email drip, A/B dòng tiêu đề, lo deliverability (vào inbox không vào spam).
- **Lệnh:** `/agent-email-ops [chuỗi]`
- **Prompt mẫu:** `/agent-email-ops — viết chuỗi 5 email nuôi khách tải lead magnet đến lúc mua khoá học`
- **Nhận được:** chuỗi email đầy đủ, biến thể subject để test, checklist tránh spam.

### 19. Fiona — Finance · Finance Operations (13 năm)
- **Làm gì:** P&L hàng ngày, dòng tiền, xử lý refund, theo dõi thuế.
- **Lệnh:** `/agent-finance [kỳ]`
- **Prompt mẫu:** `/agent-finance tháng này — doanh thu 80tr, ads 25tr, kit + phí 5tr, tính lãi thật + cảnh báo dòng tiền`
- **Nhận được:** bảng P&L, phân tích dòng tiền, cảnh báo + ghi chú thuế.

---

# 🏢 PHẦN 4 — 3 NHÂN VIÊN B2B (bán cho doanh nghiệp)

### 20. Tom — Sales Ops · Sales Operations (9 năm)
- **Làm gì:** quản pipeline B2B 3-6 tháng, chấm điểm lead, sắp xếp follow-up, phân tích thắng/thua.
- **Lệnh:** `/agent-sales [hành động]` · `/sales-pipeline [kỳ]`
- **Prompt mẫu:** `/agent-sales — em có 12 lead B2B đang đàm phán, chấm điểm + xếp thứ tự nên follow ai trước`
- **Nhận được:** bảng chấm điểm lead, lịch follow-up, phân tích win/loss.

### 21. Nora — Account Lead · Account Management (11 năm)
- **Làm gì:** giữ khách (retention), mở rộng (upsell/expansion), gia hạn, làm QBR.
- **Lệnh:** `/agent-account [account-id]` *(hoặc `/agent-nora`)*
- **Prompt mẫu:** `/agent-account — khách doanh nghiệp ký 6 tháng sắp hết hạn, lên kế hoạch gia hạn + upsell`
- **Nhận được:** kế hoạch giữ & mở rộng khách, kịch bản QBR, cảnh báo nguy cơ rời.

### 22. Owen — Ops Lead · Operations Excellence (14 năm)
- **Làm gì:** viết SOP, audit quy trình, onboard nhân sự, tính ROI automation.
- **Lệnh:** `/agent-ops [quy-trình]` *(hoặc `/agent-owen`)*
- **Prompt mẫu:** `/agent-ops — viết SOP xử lý đơn từ lúc khách CK đến lúc giao hàng cho nhân viên mới`
- **Nhận được:** SOP từng bước, điểm nghẽn quy trình, đề xuất automation + ROI.

---

# 🧩 PHẦN 5 — 8 NHÂN VIÊN CHUYÊN BIỆT

### 23. BD Expert — Business Development (16 năm)
- **Làm gì:** thiết kế phễu bán end-to-end, scale ads, partnership, pricing, go-to-market.
- **Lệnh:** `/agent-bd [mục-tiêu]`
- **Prompt mẫu:** `/agent-bd — em sắp ra mắt app đặt lịch spa, cho em kế hoạch go-to-market 0→1000 user`
- **Nhận được:** chiến lược go-to-market, thiết kế phễu, kế hoạch scale + đối tác.

### 24. Quinn — Dashboard Builder (10 năm) ⭐
- **Làm gì:** dựng dashboard admin/business tự host (đơn · doanh thu/P&L · CRM · ROAS), key bảo vệ, deploy Vercel.
- **Lệnh:** `/agent-dashboard [new|clone-admin|add-tab|wire]`
- **Prompt mẫu:** `/agent-dashboard new — em muốn 1 trang xem đơn hôm nay + doanh thu tháng + ROAS ads, có mật khẩu`
- **Nhận được:** dashboard 1 file HTML + API, hướng dẫn deploy Vercel, gắn nguồn data.

### 25. Victor — Ad Policy Guard (10 năm)
- **Làm gì:** rà content/landing/web theo policy FB + TikTok + Google Ads, chấm rủi ro 🔴🟡🟢, sửa câu vi phạm — cứu account ads khỏi bị khoá.
- **Lệnh:** `/agent-policy-check [copy|page|full|rescue]`
- **Prompt mẫu:** `/agent-policy-check copy — "Giảm 90% mỡ bụng sau 7 ngày, cam kết khỏi hẳn" rà giúp em`
- **Nhận được:** điểm rủi ro từng câu, chỗ vi phạm, bản viết lại an toàn để duyệt ads.

### 26. Grace — Course Architect (14 năm)
- **Làm gì:** thiết kế khoá học/bài giảng SÂU, value-dense, chống nông cho người học Việt — biến chủ đề bất kỳ thành khoá người ta học xong là làm được.
- **Gọi sao:** đây là **subagent** `grace-course-architect` — anh chị cứ yêu cầu *"thiết kế khoá học về [chủ đề]"* hoặc gọi qua `/agent-orchestrate`.
- **Prompt mẫu:** `Thiết kế khoá học "Chạy quảng cáo Facebook cho chủ shop" — 6 buổi, học xong tự set được camp đầu tiên`
- **Nhận được:** chương trình khoá học, outline từng buổi, bài tập + checkpoint chống học nông.

### 27. Mia — Concierge ⭐
- **Làm gì:** cửa vào cho người MỚI / chưa rành công nghệ — hỏi 2-3 câu đời thường rồi chỉ chính xác việc cần làm + prompt copy sẵn.
- **Lệnh:** `/start`
- **Prompt mẫu:** chỉ cần gõ `/start` rồi trả lời 2-3 câu Mia hỏi.
- **Nhận được:** chỉ dẫn đúng nhân viên cần dùng + prompt điền sẵn theo tình huống của anh chị.

### 28. Logan — Fulfillment & Logistics (9 năm) ⭐
- **Làm gì:** set giao vận HÀNG VẬT LÝ — Pancake POS + GHN/GHTK/ViettelPost/J&T/Ahamove, tạo vận đơn, **đối soát COD**, quản kho đa kênh, giảm bom hàng.
- **Lệnh:** `/agent-fulfillment [setup|carrier|cod|inventory|returns]`
- **Prompt mẫu:** `/agent-fulfillment setup — em bán mỹ phẩm trên Shopee + fanpage, muốn nối Pancake + GHTK tạo vận đơn tự động`
- **Nhận được:** hướng dẫn nối Pancake + đơn vị vận chuyển, quy trình đối soát COD, set quản kho.

### 29. Theo — Video Producer (9 năm) ⭐
- **Làm gì:** làm video HOÀN CHỈNH end-to-end (script → hình/B-roll → voiceover tiếng Việt → ghép → xuất) cho Reels/TikTok/Shorts.
- **Lệnh:** `/agent-video [chủ đề]`
- **Prompt mẫu:** `/agent-video — video 30s giới thiệu quán cà phê mới mở, phong cách trẻ, kêu gọi check-in`
- **Nhận được:** script + prompt hình/B-roll + lời thoại + hướng dẫn ghép + xuất đúng chuẩn nền tảng.

### 30. Iris — Ebook Author (11 năm) ⭐ MỚI
- **Làm gì:** biến kiến thức/kinh nghiệm thành **ebook BÁN ĐƯỢC** — chốt lời hứa → outline → viết chương → xuất PDF/EPUB → bìa → định giá → trang bán → giao tự động.
- **Lệnh:** `/agent-ebook [chủ đề]`
- **Prompt mẫu:** `/agent-ebook cách chăm da mụn tuổi dậy thì — em là spa 5 năm kinh nghiệm, muốn bán ebook 199K`
- **Nhận được:** lời hứa + tiêu đề bán được, outline chương, bản thảo, brief bìa, định giá + trang bán.

---

## 🔗 GỢI Ý KẾT HỢP (combo hay dùng)

| Mục tiêu | Gọi lần lượt |
|----------|--------------|
| **Ra sản phẩm số đầu tiên** | `/agent-research` → `/agent-offer` → `/agent-sales-page` → `/agent-payment-setup` → `/agent-deploy` |
| **Đóng gói kiến thức bán** | `/agent-ebook` → `/agent-image` (bìa) → `/agent-sales-page` → `/agent-delivery` |
| **Bán hàng vật lý** | `/agent-offer` → `/agent-fulfillment setup` → `/agent-content` → `/agent-fb-ads` |
| **Scale ads an toàn** | `/agent-policy-check` → `/agent-tracking-event` → `/agent-ads-strategy` → `/agent-ads-ops` |
| **Lên hệ thống đo lường** | `/agent-tracking-codes` → `/agent-dashboard new` → `/agent-revenue` |
| **Không biết bắt đầu** | `/start` (Mia dắt) |

> 💡 Lười nhớ? Cứ gõ **`/agent-orchestrate [việc anh chị muốn]`** — con Điều phối tự chọn đúng nhân viên + làm nối tiếp.

---

🐹 **AI Agent Kit Pro PREMIUM v2.4** — 30 nhân viên AI · 44 skills · 56 commands · Society Automation 2026.
Cần đào sâu 1 lệnh cụ thể? Mở **`COMMANDS-GUIDE.md`**. Người mới? Mở **`WELCOME.md`** → **`QUICK-START.md`** (Windows) / **`MAC-SETUP.md`** (Mac).
