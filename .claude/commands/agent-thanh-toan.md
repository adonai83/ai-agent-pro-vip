---
description: 💳 Set up SePay VietQR — anh chị thu tiền tự động
argument-hint: [step]
---
Guide through SePay payment setup.

<args>$ARGUMENTS</args>

## Steps
- `start` - Begin setup from scratch
- `api` - Configure API token
- `qr` - Generate VietQR payment link
- `webhook` - Set up payment webhook
- `test` - Test payment flow

## Process
1. Activate Deliver Agent
2. Use Payment Setup Guide skill
3. Walk through step-by-step SePay configuration
4. Output: Working payment link + webhook endpoint

## Examples
- `/agent-payment-setup start` — Full guided setup from SePay account creation to first QR code
- `/agent-payment-setup webhook` — Configure webhook to receive real-time payment confirmations
- `/agent-payment-setup test` — Run a test transaction to verify the entire payment flow

## Tips
- Use SePay sandbox mode first, switch to production only after full testing
- Always verify HMAC signature on webhook callbacks to prevent spoofed payments
- Keep API keys in environment variables — never hardcode them in source files

## ✅ Next Step

After setting up SePay:
1. **`/agent-notification`** — Setup Telegram bot để nhận ping khi có đơn mới
2. **`/agent-payment-embed [pattern]`** — Embed VietQR vào landing page (HTML snippet)
3. **`/agent-delivery [method]`** — Setup auto-delivery sản phẩm sau khi thanh toán

→ **Full workflow chain**: `/agent-sales-page` → **`/agent-payment-setup`** → `/agent-notification` → `/agent-payment-embed` → `/agent-delivery` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-payment-setup` giúp anh chị **setup SePay payment gateway** với VietQR — cho phép khách hàng quét QR chuyển khoản và webhook tự động confirm payment trong vài giây.

Deliver Agent sẽ hướng dẫn:
- Tạo SePay account (sandbox + production)
- Generate **API token** + HMAC secret để verify payment
- Build **VietQR link** với amount + memo customize
- Setup **webhook endpoint** nhận callback từ SePay
- Test end-to-end với transaction thật

### ⏱️ Thời gian

**30-60 phút** cho full setup (lần đầu) — sau đó re-use cho mọi product

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Anh chị mới bắt đầu, chưa có gateway payment
- Đang dùng manual transfer (khách chuyển khoản, anh chị check tay) → muốn tự động
- Cần webhook real-time để trigger delivery + notification
- Multi-product, mỗi product cần memo riêng để track

❌ **KHÔNG dùng khi:**
- Đã có Stripe/PayPal cho khách quốc tế (SePay chỉ cho VN)
- Chỉ bán physical goods cần COD (dùng GHN/GHTK thay vào)

### 🚀 Step-by-step walkthrough

**Bước 1: Đăng ký SePay account**

```
/agent-payment-setup start
```

Agent hướng dẫn:
- Vào `sepay.vn` → đăng ký bằng email + số ĐT
- Verify identity (CMND/CCCD + bank account)
- Chọn plan: Free (5 tx/ngày) hoặc Pro (149K/tháng, unlimited)

**Bước 2: Configure API token**

```
/agent-payment-setup api
```

→ Agent guide:
- Vào Dashboard → Settings → API Keys
- Tạo new API token, copy + lưu vào `.env`:
```
SEPAY_API_TOKEN=sk_live_xxx
SEPAY_WEBHOOK_SECRET=whsec_xxx
```

**Bước 3: Generate VietQR link**

```
/agent-payment-setup qr
```

Agent build link format:
```
https://qr.sepay.vn/img?acc=YOUR_ACC&bank=YOUR_BANK&amount=699000&des=DH001
```

→ Params:
- `acc` = số tài khoản
- `bank` = code ngân hàng (vd: `MB`, `VCB`, `TCB`)
- `amount` = số tiền
- `des` = memo (sẽ là order ID để match webhook)

**Bước 4: Setup webhook endpoint**

```
/agent-payment-setup webhook
```

→ Agent gen Vercel serverless function `/api/sepay-webhook`:
```js
export default async function handler(req, res) {
  const signature = req.headers['x-sepay-signature'];
  // verify HMAC
  if (!verifySignature(req.body, signature, process.env.SEPAY_WEBHOOK_SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  // process payment...
}
```

**Bước 5: Test transaction**

```
/agent-payment-setup test
```

→ Anh chị tự chuyển khoản 10K vào QR → check Telegram có ping không.

### 💡 Real-world example

**Input:**
```
/agent-payment-setup start
```

**Conversation flow:**
```
Anh chị: /agent-payment-setup start

🤖 Deliver Agent: Em hướng dẫn anh chị setup SePay từ A-Z. Trước tiên:
   1. Anh chị đã có SePay account chưa? (Yes/No)
   2. Bank chính của anh chị là gì? (MB/VCB/TCB/TPB/...)
   3. Anh chị muốn dùng cho 1 product hay multi-product?

Anh chị: No, dùng MB Bank, multi-product

🤖 Deliver Agent: OK em guide step-by-step:
   
   STEP 1: Đăng ký sepay.vn → confirm identity (10 phút)
   STEP 2: Link MB Bank vào account (5 phút)
   STEP 3: Generate API token → save vào .env (3 phút)
   STEP 4: Build VietQR template với memo dynamic (10 phút)
   STEP 5: Deploy webhook handler lên Vercel (15 phút)
   STEP 6: Test với 10K transaction thật (5 phút)
   
   → Total: ~48 phút. Anh chị bắt đầu STEP 1 chưa? Báo em khi xong.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Hardcode API token trong HTML | Token leak khi customer view source → bị abuse | Luôn dùng env var + serverless function |
| Skip HMAC signature verification | Hacker fake webhook → mark đơn paid mà không có tiền | Verify signature mọi request webhook |
| Test bằng sandbox xong deploy luôn | Production có thể khác sandbox → fail | Test ít nhất 3 transaction thật với 10K trước launch |
| Memo trùng giữa các order | Webhook match sai → giao nhầm sản phẩm | Memo = unique order ID (vd: `DH-20260522-001`) |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Webhook không fire khi có tx | Check Dashboard → Webhook logs → verify URL đúng + status 200 |
| Signature verification fail | Re-copy `SEPAY_WEBHOOK_SECRET` từ Dashboard, restart Vercel function |
| QR scan ra số tiền sai | Encode amount đúng format (không có dấu phẩy/chấm) |
| Khách báo "không nhận được QR" | Test lại link trên iPhone/Android — đảm bảo CDN của SePay không bị block |

### 🎓 Pro tips

- **Bật 2FA** cho SePay account ngay sau khi đăng ký — gateway payment là target hacker
- **Setup dual webhook**: 1 cho Telegram (notify) + 1 cho Apps Script (log Sheet) để có audit trail
- **Test mỗi tuần 1 lần** — SePay có thể đổi API → mình biết sớm trước khi mất đơn
- **Whitelist IP** của SePay trong Vercel firewall nếu có Pro plan
- **Backup memo format** vào Notion — nếu lỡ mất database, vẫn parse được từ bank statement

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-notification`** | Setup Telegram bot nhận ping khi payment success |
| **`/agent-payment-embed`** | Embed QR vào landing page (HTML snippet) |
| **`/agent-delivery`** | Auto-deliver sản phẩm sau khi webhook confirm |
| **`/agent-deploy`** | Deploy webhook handler lên Vercel |

### 📐 Workflow integration

```
Sales Funnel Build (Day 2-3):
  /agent-sales-page → /agent-landing-page → /agent-payment-embed
       ↓
  /agent-payment-setup  ← anh chị đang ở đây
       ↓
  /agent-notification (Telegram bot)
       ↓
  /agent-delivery (auto-send file/link)
       ↓
  /agent-deploy (Vercel production)
       ↓
  [Live - bắt đầu nhận đơn 24/7]
```
