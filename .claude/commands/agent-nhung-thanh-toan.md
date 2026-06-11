---
description: 💸 Nhúng VietQR vào trang bán hàng
argument-hint: [pattern]
---
Embed VietQR payment into your landing page.

<args>$ARGUMENTS</args>

## Patterns
- `qr` - Simple QR code embed
- `pricing` - Pricing card with QR payment
- `modal` - Click-to-pay modal popup
- `dynamic` - JavaScript dynamic QR generation

## Process
1. Activate Deliver Agent
2. Use Payment Embed skill
3. Generate SePay QR embed code
4. Output: Copy-paste HTML/JS payment section

## Examples
- `/agent-payment-embed qr` — Generate a simple QR code payment section with bank details
- `/agent-payment-embed pricing` — Create a 3-tier pricing card layout with QR codes per plan
- `/agent-payment-embed modal` — Build a payment modal that shows QR on button click
- `/agent-payment-embed dynamic` — Generate JavaScript code for dynamic QR based on product selection

## Tips
- Replace YOUR_ACCOUNT and YOUR_BANK placeholders with your real SePay bank details
- Test the QR code with your own banking app before going live
- Always show bank details alongside QR (some customers prefer manual transfer)

## ✅ Next Step

After embedding QR payment:
1. **`/agent-deploy vercel`** — Push HTML lên production với QR đã embed
2. **`/agent-notification`** — Setup Telegram bot ping khi customer chuyển khoản qua QR
3. **`/tracking events`** — Add add_payment_info event khi customer xem QR

→ **Full workflow chain**: `/agent-landing-page` → **`/agent-payment-embed`** → `/agent-deploy` → `/agent-notification` → `/tracking events`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-payment-embed` giúp anh chị **add SePay VietQR payment** vào landing page có sẵn — copy-paste HTML/JS snippet và customize amount + memo.

Deliver Agent sẽ generate:
- **QR static** (1 sản phẩm 1 giá cố định)
- **Pricing card** với 3 tiers (basic/pro/premium)
- **Modal popup** (click button → show QR overlay)
- **Dynamic QR** (JS auto-update amount theo selection)

### ⏱️ Thời gian

**5-15 phút** mỗi embed pattern

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có landing page HTML, cần add payment section
- Cần convert sales page tĩnh → có thể nhận đơn online
- Multi-tier pricing (Basic / Pro / Premium) → mỗi tier 1 QR riêng
- Bumps + upsells → dynamic QR auto-add value khi tick checkbox

❌ **KHÔNG dùng khi:**
- Chưa có SePay account → chạy `/agent-payment-setup` trước
- Cần payment quốc tế (Stripe/PayPal) → dùng button khác

### 🚀 Step-by-step walkthrough

**Bước 1: Pick pattern**

```
/agent-payment-embed pricing
```

→ Patterns:
- `qr` - đơn giản nhất, 1 QR + bank info
- `pricing` - 3 cards với QR riêng từng tier
- `modal` - button → popup overlay
- `dynamic` - JS update amount theo checkbox

**Bước 2: Agent ask info**

Ví dụ pattern `pricing`:
> 🤖 Deliver Agent: Em embed 3-tier pricing. Cần info:
> 1. SePay account number + bank?
> 2. Tier names + prices? (vd: Basic 499K / Pro 699K / Premium 1.49M)
> 3. Tier features? (3-5 bullets/tier)
> 4. CTA text? ("Mua ngay" / "Đăng ký")

**Bước 3: Agent generate HTML snippet**

→ Output cho pattern `pricing`:
```html
<section class="pricing-section py-16 bg-gray-50">
  <div class="grid md:grid-cols-3 gap-6">
    <!-- Basic tier -->
    <div class="card">
      <h3>Basic</h3>
      <p class="price">499,000đ</p>
      <ul>...</ul>
      <img src="https://qr.sepay.vn/img?acc=XXX&bank=MB&amount=499000&des=BASIC" />
    </div>
    <!-- Pro + Premium tương tự -->
  </div>
</section>
```

**Bước 4: Paste vào landing page**

→ Anh chị chỉ cần copy-paste snippet vào landing.html, replace placeholders.

**Bước 5: Test QR thật**

→ Quét QR bằng app banking → check số tiền + memo có đúng không.

### 💡 Real-world example

**Input:**
```
/agent-payment-embed modal
```

**Conversation flow:**
```
Anh chị: /agent-payment-embed modal

🤖 Deliver Agent: Em build modal QR. Cần:
   1. Trigger button text? ("Đăng ký ngay")
   2. SePay account + bank?
   3. Amount + memo template?
   4. Có cần countdown timer trong modal không?

Anh chị: 
   1. "Đăng ký 699K - Còn 20 slot"
   2. 0123456789 - MB Bank
   3. 699000 - "DH-IELTS-{timestamp}"
   4. Yes, 10 phút countdown

🤖 Deliver Agent: OK em gen snippet (~120 lines):
   
   <button onclick="openPaymentModal()">Đăng ký 699K - Còn 20 slot</button>
   
   <div id="paymentModal" class="hidden fixed inset-0...">
     <img id="qrImage" src="..." />
     <p>Còn lại: <span id="countdown">10:00</span></p>
   </div>
   
   <script>
     function openPaymentModal() {
       const orderId = 'DH-IELTS-' + Date.now();
       document.getElementById('qrImage').src = 
         `https://qr.sepay.vn/img?acc=0123456789&bank=MB&amount=699000&des=${orderId}`;
       // start countdown...
     }
   </script>
   
   Paste vào landing.html → test → deploy.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Hardcode QR (không dynamic memo) | Webhook không match được order ID → manual reconcile | Dùng pattern `dynamic` với `Date.now()` làm order ID |
| Không show bank info text | Khách không quét được QR (camera tệ) → bỏ đơn | Luôn show số TK + tên ngân hàng + chủ TK dưới QR |
| Modal không có close button | Khách không thoát được, frustrated → bỏ trang | Add nút X + ESC key listener |
| Amount mismatch (encode sai) | Khách quét ra số tiền khác → confused | Test ít nhất 3 amount khác nhau trước launch |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| QR không hiện | Check URL `qr.sepay.vn` không bị block + acc/bank đúng format |
| Memo không match webhook | Verify `des` param URL-encoded đúng (`%20` cho space) |
| Modal vỡ trên mobile | Add `max-width: 90vw` + `overflow-y: auto` |
| Click outside modal không close | Add backdrop click listener: `if (e.target === backdrop) close()` |

### 🎓 Pro tips

- **Add "Bank info" text bên dưới QR** — fallback khi camera kém: `MB Bank - 0123456789 - NGUYEN VAN A`
- **Generate unique order ID** mỗi click — pattern: `DH-{product}-{YYYYMMDD}-{6 random}`
- **Track click QR** qua GA4 event `view_payment_info` — biết tỉ lệ scroll-to-pay
- **Add screenshot example** "QR sẽ trông như thế này" — giảm anxiety, +5-8% close rate
- **Test QR trên 3 banking apps** (MB, VCB, Momo) — UX khác nhau, có app scan amount khác

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-deploy`** | Push HTML có QR lên Vercel |
| **`/agent-notification`** | Setup Telegram bot ping khi customer chuyển khoản |
| **`/tracking events`** | Add `add_payment_info` event khi customer xem QR |
| **`/agent-payment-setup`** | Setup gateway trước (prerequisite) |

### 📐 Workflow integration

```
Day 3 Embed Sequence:
  /agent-landing-page (HTML xong)
       ↓
  /agent-payment-embed  ← anh chị đang ở đây
       ↓
  /agent-deploy (Vercel)
       ↓
  /agent-notification (Telegram ping)
       ↓
  /tracking events (add_payment_info)
       ↓
  [Customer click → see QR → pay]
```
