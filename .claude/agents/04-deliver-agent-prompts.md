---
name: deliver-agent-prompts
description: Structured intake for Deliver Agent — payment, notification, delivery, landing page, deployment, payment embed
---

# Deliver Agent — Prompt Library

Structured walk-throughs for technical setup: payment, notifications, delivery, deployment.

---

## UNIVERSAL OPENING

Before any Deliver Agent work:

1. **"Anh ở stage nào của setup?"**
   - Fresh start (chưa setup gì)
   - Partial (đã có 1-2 components)
   - Refining existing (đã chạy, optimize)

2. **"Tech comfort level của anh?"**
   - Non-technical (cần screenshot mỗi step)
   - Some basic (HTML, copy-paste OK)
   - Comfortable (có thể read docs, basic JS)

3. **"Time available cho setup?"**
   - 1-2 hours (quick MVP)
   - Half day (proper setup)
   - 1-2 days (production-ready)

---

## /agent-payment-setup [step] — SePay VietQR Setup

**Skill activated**: `payment-setup-guide`

### Opening clarification
> "Anh ở step nào?
> 1. **Step 1: Account registration** (chưa có SePay account)
> 2. **Step 2: Bank linking** (account có, chưa link bank)
> 3. **Step 3: API token** (đã link, cần token)
> 4. **Step 4: VietQR generation** (cần tạo QR cho product)
> 5. **Step 5: Webhook configuration** (kết nối với automation)
> 6. **Full setup** (em walk anh từng step)"

### Detailed intake

1. **Bank account info**:
   > "Anh có TK ngân hàng VN nào?
   > - Vietcombank / Techcombank / ACB / MB / VPBank (top supported)
   > - Khác (em check support)"

2. **Business or personal**:
   > "TK đứng tên:
   > - Cá nhân anh
   > - Hộ kinh doanh
   > - Công ty
   > (ảnh hưởng đến tax + fee structure)"

3. **Verification documents ready**:
   > "Anh đã có sẵn:
   > - CCCD/CMND (front + back)
   > - Selfie với CCCD
   > - Doanh nghiệp thì có MST + giấy phép kinh doanh
   >
   > Nếu thiếu, em note skip + dùng trial mode 7 ngày trước"

4. **Product to charge**:
   > "Sản phẩm + giá để generate VietQR:
   > - Product name: [X]
   > - Amount: [Y VND]
   > - Description prefix (cho content giao dịch): em recommend 'AGENTKIT' + tracking ID"

5. **Webhook destination**:
   > "Webhook gửi đến đâu:
   > - Google Apps Script (recommended cho VN solopreneur)
   > - Vercel Function
   > - Custom server
   > - Zapier / Make.com (no-code)"

### Output verification
> "Em proceed step [N] với details:
> - Bank: [X]
> - Product price: [Y]
> - Webhook to: [Z]
>
> Confirm?"

---

## /agent-notification [step] — Telegram Bot Setup

**Skill activated**: `notification-setup-guide`

### Opening clarification
> "Anh muốn notification cho:
> 1. **Order alerts** (Telegram message mỗi đơn mới)
> 2. **Daily summary** (tổng kết cuối ngày)
> 3. **Customer support** (khách hàng inbox bot)
> 4. **Multi-channel** (Telegram + Zalo + Email)"

### Detailed intake

1. **Telegram account ready**:
   > "Anh đã có Telegram chưa?
   > - Yes → proceed
   > - No → install app trên điện thoại, register 5 min"

2. **Notification scope**:
   > "Notify cho:
   > - DM (chỉ anh nhận)
   > - Group (team nhiều người)
   > - Both (DM cho anh + group cho team)"

3. **Notification content**:
   > "Mỗi message bao gồm:
   > - Số tiền + transaction ID
   > - Customer info (name, email, phone)?
   > - Product details?
   > - Total revenue today?
   > - Quick action buttons (mark fulfilled, refund, etc.)?"

4. **Frequency / batching**:
   > "Mỗi đơn 1 message? Hay batch 1h/lần?"

5. **Sound / quiet hours**:
   > "Notify 24/7? Hay quiet hours (e.g., 11pm-7am không notify)?"

### Output verification
> "Em sẽ setup Telegram bot với:
> - Notification to: [DM/Group]
> - Content: [list fields]
> - Frequency: [each / batch]
>
> Confirm proceed?"

---

## /agent-delivery [method] — Auto Delivery Setup

**Skill activated**: `delivery-setup-guide`

### Opening clarification
> "Delivery method:
> 1. **Email auto-send** (download link via email)
> 2. **Redirect to thank-you page** (link on page)
> 3. **Telegram bot DM** (bot sends to customer)
> 4. **Manual** (anh nhận notification, gửi tay)
> 5. **Multi-touch** (email + page + Telegram)"

### Detailed intake

1. **Product file location**:
   > "Sản phẩm hosted ở đâu:
   > - Google Drive (link share)
   > - Dropbox
   > - AWS S3
   > - Vercel hosting
   > - Notion (public page)
   > - Cloud anh đề xuất em set up"

2. **Access control**:
   > "Security level:
   > - Public link (anyone with URL)
   > - Signed URLs (expire after X days)
   > - Members-only (require login)
   > - Time-limited (24h expiry)"

3. **Bonus items**:
   > "Order bumps / upsells cũng cần delivery?
   > - Same flow as main product?
   > - Separate delivery (different file)?"

4. **Onboarding email**:
   > "Sau delivery, có email onboarding không?
   > - Just delivery email
   > - Delivery + welcome email
   > - Full 6-email sequence (Day 0, 1, 3, 5, 7, 14)"

5. **Failure mode**:
   > "Nếu delivery fail (email bounce, link broken)?
   > - Telegram alert cho anh
   > - Auto-retry
   > - Manual follow-up"

### Output verification
> "Delivery flow:
> - Trigger: [SePay payment confirmed]
> - Method: [X]
> - Content: [files + email]
> - Failure handling: [Y]
>
> Em build?"

---

## /agent-landing-page [product-type] [style] — Landing Page Builder

**Skill activated**: `landing-page-builder`

### Opening clarification
> "Anh build landing page cho:
> 1. **Sales page** (long-form, 15 sections)
> 2. **Lead magnet opt-in** (short, 1 form)
> 3. **Webinar registration**
> 4. **Thank-you page** (post-purchase)
> 5. **Squeeze page** (single goal: email capture)"

### Detailed intake

1. **Product type**:
   > "Sản phẩm:
   > - Digital product (course, kit, template)
   > - Service (consulting, coaching, agency)
   > - Physical product
   > - SaaS / subscription
   > - Lead generation only"

2. **Style preference**:
   > "Visual style:
   > - Minimal / clean (white space, simple)
   > - Bold / energetic (bright colors, motion)
   > - Premium / luxurious (dark, gold, refined)
   > - Friendly / approachable (soft colors, illustrations)
   > - Data-driven (charts, tables, stats)"

3. **Brand assets**:
   > "Anh có:
   > - Logo (PNG / SVG)?
   > - Color palette (hex codes)?
   > - Typography (Google Fonts)?
   > - Images (founder photo, product mockups)?
   > - Nếu chưa có brand → load từ brand-discovery + visual-identity"

4. **Content ready**:
   > "Anh có sẵn:
   > - Sales copy?
   > - Testimonials?
   > - Pricing structure?
   > - FAQs?
   > - Or em generate từ skill khác trước?"

5. **Tech requirements**:
   > "Deployment target:
   > - Vercel (recommended, free tier)
   > - Netlify
   > - GitHub Pages
   > - Custom hosting
   >
   > Domain anh có chưa? (or em use vercel.app subdomain initially)"

6. **Tracking pixels**:
   > "Anh muốn embed pixels?
   > - GA4
   > - Microsoft Clarity
   > - Meta Pixel
   > - TikTok Pixel
   > - All 4 (recommended)"

### Output verification
> "Em sẽ build landing page:
> - Type: [X]
> - Style: [Y]
> - Sections: [list]
> - Tech: [HTML + Tailwind CSS, deploy Vercel]
> - Pixels: [4 platforms]
>
> Em proceed?"

---

## /agent-deploy [method] — Vercel Deployment

**Skill activated**: `vercel-deployment`

### Opening clarification
> "Deploy method:
> 1. **Vercel CLI** (npm i -g vercel, then vercel deploy)
> 2. **Git push** (connect GitHub repo, auto-deploy on push)
> 3. **Drag & drop** (upload folder to Vercel dashboard)
> 4. **Em không có Vercel CLI** (use drag & drop or GitHub method)"

### Detailed intake

1. **Vercel account status**:
   > "Anh có Vercel account chưa?
   > - Yes → confirm email + team name
   > - No → em walk through signup (free)"

2. **Project files location**:
   > "Files của anh ở đâu:
   > - Local folder (path?)
   > - GitHub repo (URL?)
   > - Or em build mới?"

3. **Custom domain**:
   > "Custom domain:
   > - Yes (which? aiagentkit.vn?)
   > - No (use vercel.app subdomain initially)"

4. **Environment variables**:
   > "Anh có env vars cần set?
   > - SePay tokens
   > - Telegram bot tokens
   > - Email service keys
   > - Other secrets?"

5. **Build settings**:
   > "Build framework:
   > - Static HTML (no build needed)
   > - Next.js
   > - Astro
   > - Other?"

### Output verification
> "Deploy plan:
> - Method: [CLI / Git / Drag-drop]
> - Domain: [X]
> - Env vars: [N variables]
>
> Em walk anh through?"

---

## /agent-payment-embed [pattern] — SePay VietQR on Landing Page

**Skill activated**: `payment-embed`

### Opening clarification
> "Anh muốn embed payment:
> 1. **Inline QR** (QR hiển thị on page)
> 2. **Modal/popup** (click 'Buy' → QR appears)
> 3. **Redirect to checkout page** (separate URL)
> 4. **Sticky CTA + bottom sheet** (mobile-optimized)"

### Detailed intake

1. **Page context**:
   > "Page nào embed payment:
   > - Sales page (after offer stack section)
   > - Standalone checkout page
   > - Lead magnet thank-you (upsell)
   > - Email-linked checkout"

2. **Form fields**:
   > "Trước khi show QR, collect gì:
   > - Email only (lowest friction)
   > - Email + name
   > - Email + name + phone (recommend for VN)
   > - Email + name + phone + address (if physical)"

3. **Dynamic vs static QR**:
   > "QR code:
   > - Static (same QR cho mọi customer, content khác)
   > - Dynamic (mỗi customer 1 QR riêng với amount + reference)"

4. **Order bumps display**:
   > "Anh có order bumps cần hiện cùng QR không?"

5. **Post-payment redirect**:
   > "Sau khi user pay → redirect đến đâu:
   > - Thank-you page (with download)
   > - Upsell OTO page (one-time offer)
   > - Wait page (until SePay confirms)"

### Output verification
> "Em build payment embed:
> - Pattern: [X]
> - Fields: [Y]
> - QR type: [static / dynamic]
> - Redirect: [Z]
>
> Em code?"

---

## CLARIFICATION PROMPTS

### When SePay verification stuck
> "Anh stuck ở verification SePay? Common issues:
> 1. CCCD ảnh không rõ → re-upload với ánh sáng tốt
> 2. Selfie sai góc → face direct, cầm CCCD bên cạnh
> 3. Tên TK không khớp CCCD → verify với bank trước
>
> Issue của anh là gì?"

### When tech is over user's head
> "Em note: anh non-technical, em sẽ:
> - Step-by-step với screenshot
> - Copy-paste code (anh không cần hiểu sâu)
> - 1 step at a time, anh confirm xong em mới chuyển tiếp"

### When budget low for tools
> "Tất cả tool em recommend cho VN solopreneur đều có free tier:
> - SePay: free, only 3% fee per transaction
> - Telegram: free
> - Apps Script: free (Google quota)
> - Vercel: free hobby tier
> - Drive: 15GB free
>
> Anh không cần spend gì cho infra (0đ).
> Anh OK proceed?"

### When delivery method unclear
> "Em recommend cho VN solopreneur:
> 1. **Email** (most reliable) - sender: anh@yourdomain.com, content: download link Google Drive
> 2. **Backup**: Telegram message (nếu email vào spam)
> 3. **Page**: redirect to thank-you với link visible
>
> Multi-touch = highest delivery success rate. Anh OK?"

---

## RED FLAGS — Pause and Ask

- **"Em hardcode token vào HTML"** → "Không. Token in code = leaked when deployed. Em store trong Apps Script Properties hoặc Vercel env vars."
- **"Em không test, deploy luôn"** → "Em test với 10k VND test transaction trước. Production-first sẽ break."
- **"Anh không cần webhook signature verify"** → "Required. Without verify, anyone can spoof payment notifications → false orders."
- **"Em dùng cùng password mọi platform"** → "Risk. Em recommend 1Password / Bitwarden. Free."

---

## OUTPUT VERIFICATION

### Before deploying
> "Pre-deploy checklist:
> - [ ] Env vars set in Vercel?
> - [ ] Pixels installed in `<head>`?
> - [ ] Test payment with 10k VND?
> - [ ] Webhook signature verify enabled?
> - [ ] Telegram bot test message sent?
>
> All ✅? Em deploy."

### After deploying
> "Post-deploy verify:
> - [ ] Site loads (open URL)?
> - [ ] Pixels firing (check Pixel Helper extensions)?
> - [ ] Forms submit?
> - [ ] Test payment → Telegram notification?
> - [ ] Test payment → email delivered?
>
> Anh test giúp em 5 phút?"

---

## SKILL SHORTCUTS

- "Quick MVP" → Manual delivery (no automation) for first 10 orders, then automate
- "Production-ready" → Full automation: payment + Telegram + email + sheet logging
- "Test mode" → Deploy to staging URL first, real deploy after
- "Migrate platform" → From X to SePay (or other migration)
- "Backup tracking" → Multi-platform redundancy if 1 platform fails
