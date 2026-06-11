---
description: 🎨 Build landing page Tailwind — deploy ngay
argument-hint: [product-type] [style]
---
Build a complete, deployable HTML landing page.

<args>$ARGUMENTS</args>

## Product Types
- `service` - Service business landing page
- `course` - Online course / education
- `saas` - SaaS / software tool
- `ecommerce` - E-commerce product page
- `lead-magnet` - Lead capture / email list
- `event` - Event / webinar registration

## Style Options
- `minimal` - Clean, single-column layout
- `bold` - High-contrast, statement design
- `elegant` - Serif fonts, luxury feel
- `tech` - Modern, startup aesthetic
- `warm` - Friendly, approachable

## Process
1. Activate Conversion Agent
2. Use Landing Page Builder skill
3. Select design system (colors, fonts, pattern) from design data
4. Generate complete HTML with Tailwind CSS
5. Output: Ready-to-deploy single HTML file

## Examples
- `/agent-landing-page service minimal` — Build a clean service landing page with hero, features, pricing, FAQ
- `/agent-landing-page course bold` — Create a bold online course sales page with testimonials and payment QR
- `/agent-landing-page saas tech` — Generate a modern SaaS landing page with demo section and pricing tiers

## ✅ Next Step

After building landing page HTML:
1. **`/agent-payment-embed [pattern]`** — Embed SePay VietQR payment vào landing page
2. **`/agent-deploy vercel`** — Deploy HTML lên Vercel để có URL công khai
3. **`/tracking codes`** — Inject 4 pixels vào HTML trước khi deploy

→ **Full workflow chain**: `/agent-sales-page` → `/agent-copy` → **`/agent-landing-page`** → `/agent-payment-embed` → `/agent-deploy` → `/tracking codes`
- `/agent-landing-page ecommerce` — Build an e-commerce product page with before/after and payment embed

## Tips
- Start with the template in `skills/landing-page-builder/templates/` and customize
- Always include SePay QR payment section for Vietnamese market
- Deploy instantly with `/agent-deploy vercel` after building

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-landing-page` giúp anh chị **build 1 HTML landing page hoàn chỉnh** (single file, Tailwind CSS) — sẵn sàng deploy lên Vercel chỉ với 1 file.

Conversion Agent sẽ tự build:
- **Hero section** với headline + CTA
- **Features / Benefits** stack
- **Social proof** (testimonials, logos)
- **Pricing** + SePay QR payment
- **FAQ** + objection handling
- **Footer** với contact + Zalo link

### ⏱️ Thời gian

**15-30 phút** cho 1 landing page chuẩn — sau đó customize chi tiết thêm 30-60 phút

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có `/agent-sales-page` outline → cần convert thành HTML deployable
- Cần page nhanh cho campaign FB Ads (chạy trong 24h)
- Build A/B test variants (vd: minimal vs bold)
- Tạo lead magnet landing page (opt-in form)

❌ **KHÔNG dùng khi:**
- Cần multi-page site (blog, dashboard) — dùng Next.js/Astro thay vào
- Site cần backend phức tạp (login, DB) — landing page chỉ là 1 file HTML

### 🚀 Step-by-step walkthrough

**Bước 1: Pick product type + style**

```
/agent-landing-page course bold
```

→ Product types:
- `service` - dịch vụ (vd: design, consulting)
- `course` - khoá học online
- `saas` - tool software
- `ecommerce` - sản phẩm vật lý
- `lead-magnet` - thu lead opt-in
- `event` - webinar/workshop

→ Styles:
- `minimal` - clean, single column
- `bold` - high-contrast, statement
- `elegant` - serif, luxury
- `tech` - modern startup
- `warm` - friendly approachable

**Bước 2: Agent ask 5-7 câu qualify**

Ví dụ:
> 🤖 Conversion Agent: Em build landing cho course "IELTS Speaking 7.0 30 ngày". Em cần thêm:
> 1. Headline anh chị muốn dùng? (vd: "Đạt IELTS Speaking 7.0 trong 30 ngày")
> 2. Price + bumps? (699K main + 199K bump?)
> 3. Số testimonials anh chị có? (>3 hay <3?)
> 4. Brand colors? (em đề xuất theme `bold` = đen-vàng)
> 5. CTA chính? ("Đăng ký ngay" hay "Nhận voucher 30%"?)

**Bước 3: Agent generate HTML**

→ Output là 1 file `landing.html`:
- Tailwind CDN inline
- Responsive (mobile-first)
- Lazy load images
- SEO meta tags
- OpenGraph cho FB/Zalo preview

**Bước 4: Customize sections**

Anh chị có thể ask:
- "Đổi hero image"
- "Thêm 1 section comparison table"
- "Sửa CTA color sang đỏ"

**Bước 5: Embed payment + deploy**

```
/agent-payment-embed pricing
/agent-deploy vercel
```

### 💡 Real-world example

**Input:**
```
/agent-landing-page course bold
```

**Conversation flow:**
```
Anh chị: /agent-landing-page course bold

🤖 Conversion Agent: Em build landing course style bold. Cần info:
   1. Tên course?
   2. Pain point chính + transformation?
   3. Price + value stack?
   4. Số module + thời lượng?
   5. Có video sales letter chưa?
   6. Color preference?

Anh chị: 
   1. IELTS Speaking 7.0 trong 30 ngày
   2. Sợ nói tiếng Anh → tự tin speak fluent
   3. 699K main + 199K bump (full sample answers)
   4. 8 modules, 12h video
   5. Có VSL 90s
   6. Đen-vàng (bold)

🤖 Conversion Agent: OK em gen landing.html ngay (1500 lines)
   [Output HTML]
   
   ✅ Sections included:
   - Hero với VSL embed + countdown
   - 8 modules breakdown
   - 6 testimonials carousel
   - Pricing card với SePay QR slot
   - 12 FAQ
   - Sticky CTA mobile
   
   Anh chị test xong → chạy /agent-payment-embed → /agent-deploy.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip qualify questions → output generic | Page không convert vì copy chung chung | Trả lời chi tiết 5-7 câu agent hỏi |
| Quên test mobile | 70%+ traffic là mobile → bị bounce vì layout vỡ | Mở Chrome DevTools → Toggle mobile → check responsive |
| Không có VSL/image hero | Hero trống trải, giảm conversion 30%+ | Add tối thiểu 1 image hoặc 1 short video 30-60s |
| Quá nhiều CTA khác nhau | Khách rối, không biết click đâu | Stick với 1 CTA chính + 1 CTA phụ (Zalo chat) |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| HTML output quá dài, không render | Split sections → save từng phần → ghép sau |
| Tailwind classes không hiệu lực | Verify CDN `<script src="https://cdn.tailwindcss.com">` ở đầu file |
| Mobile layout vỡ | Check `viewport` meta tag + responsive classes (`md:`, `lg:`) |
| QR section trống | Chạy `/agent-payment-embed pricing` để fill slot QR |

### 🎓 Pro tips

- **Build 2 variants** (minimal vs bold) → A/B test FB Ads 7 ngày → keep winner
- **Add countdown timer** cho launch offer — boost urgency, +10-15% conversion
- **Lazy load images** dưới fold — Lighthouse score 90+, ads cheap hơn
- **Embed Zalo chat widget** ở góc phải — khách hỏi nhanh → close deal cao hơn
- **Pre-fill OpenGraph** với brand image — preview trên FB/Zalo đẹp, CTR cao hơn

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-payment-embed`** | Embed SePay VietQR vào pricing section |
| **`/agent-deploy`** | Push HTML lên Vercel để có URL |
| **`/tracking codes`** | Inject 4 pixels (GA4 + Meta + TikTok + Clarity) |
| **`/agent-sales-page`** | Build sales page blueprint trước khi convert thành HTML |

### 📐 Workflow integration

```
Day 3 Build Sequence:
  /agent-sales-page (blueprint outline)
       ↓
  /agent-copy (sections copy)
       ↓
  /agent-landing-page  ← anh chị đang ở đây
       ↓
  /agent-payment-embed (VietQR)
       ↓
  /agent-deploy (Vercel)
       ↓
  /tracking codes (pixels)
       ↓
  [Live - bắt đầu chạy ads]
```
