---
description: 📦 Set up giao hàng tự động (email + bot)
argument-hint: [method]
---
Configure automated digital product delivery.

<args>$ARGUMENTS</args>

## Methods
- `email` - Email with download link
- `redirect` - Redirect to protected page
- `telegram` - Telegram bot auto-send
- `compare` - Compare all delivery methods
- `post-purchase` - Set up post-purchase sequence

## Process
1. Activate Deliver Agent
2. Use Delivery Setup Guide skill
3. Configure chosen delivery method + post-purchase engagement
4. Output: Working auto-delivery pipeline

## Examples
- `/agent-delivery email` — Set up automated email delivery with download links
- `/agent-delivery telegram` — Configure Telegram bot to auto-send files after payment
- `/agent-delivery compare` — Side-by-side comparison of all delivery methods (speed, cost, UX)

## Tips
- Use email for documents and courses; Telegram for instant-access digital goods
- Always include a post-purchase thank-you message — it reduces refund requests
- Test the full purchase-to-delivery flow end-to-end before going live

## ✅ Next Step

After setting up delivery:
1. **`/agent-deploy`** — Deploy webhook handler lên Vercel để auto-deliver 24/7
2. **`/agent-notification`** — Verify Telegram alert fire khi delivery success/fail
3. **`/agent-analytics`** — Track delivery success rate trong dashboard

→ **Full workflow chain**: `/agent-payment-setup` → `/agent-notification` → **`/agent-delivery`** → `/agent-deploy` → `/tracking events`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-delivery` giúp anh chị **auto-deliver digital product** sau khi customer thanh toán — không cần manual gửi link/file mỗi lần có đơn.

Deliver Agent sẽ setup pipeline:
- **Email delivery** (auto-send link Drive/Dropbox)
- **Redirect** (page protected, only paid customer access)
- **Telegram bot** (auto-send file PDF/ZIP qua bot)
- **Post-purchase sequence** (onboarding email 7-14 ngày)

### ⏱️ Thời gian

**30-60 phút** cho 1 delivery method — sau đó re-use cho mọi product

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có `/agent-payment-setup` + `/agent-notification` working
- Bán digital product (course, ebook, template, tool)
- Muốn deliver tức thì sau payment (vài giây)
- Cần post-purchase sequence để retain + upsell

❌ **KHÔNG dùng khi:**
- Bán physical product (cần ship qua GHN/GHTK)
- Cần manual review trước giao (vd: tư vấn 1-1 booking)

### 🚀 Step-by-step walkthrough

**Bước 1: Compare methods**

```
/agent-delivery compare
```

→ Agent so sánh:

| Method | Speed | UX | Setup | Tốt cho |
|--------|-------|-----|-------|---------|
| Email | 30s | 7/10 | Easy | Course, ebook lớn (>50MB) |
| Redirect | Instant | 9/10 | Medium | Course platform (Teachable, Thinkific) |
| Telegram | Instant | 8/10 | Easy | Template, tool nhỏ, community access |
| Multi | Best | 10/10 | Hard | Premium product |

**Bước 2: Pick method**

```
/agent-delivery telegram
```

→ Agent ask:
> 1. Product format? (ZIP/PDF/link Drive/access code?)
> 2. File size? (<50MB Telegram OK, >50MB cần link)
> 3. Có quyền upload file lên bot không?

**Bước 3: Agent gen webhook handler**

→ Ví dụ Telegram delivery:
```js
// /api/sepay-webhook.js (extended)
if (paymentConfirmed) {
  // 1. Notify team
  await sendTelegram(TEAM_CHAT_ID, "🎉 New order!");
  
  // 2. Send product to customer
  const customerChatId = lookupCustomerByPhone(phone);
  await sendDocument(customerChatId, {
    document: 'product.zip',
    caption: 'Cảm ơn anh chị! Đây là sản phẩm...'
  });
  
  // 3. Log to Sheet
  await appendSheet(orderData);
}
```

**Bước 4: Setup post-purchase sequence**

```
/agent-delivery post-purchase
```

→ Agent gen 5-email sequence:
- Day 0: Welcome + delivery link
- Day 1: Onboarding video
- Day 3: Common questions FAQ
- Day 7: Bonus content + upsell
- Day 14: Testimonial request

**Bước 5: Test end-to-end**

→ Anh chị tự pay 10K → verify:
1. Telegram team nhận ping
2. Telegram customer nhận file
3. Email Day 0 fire
4. Log Sheet có dòng mới

### 💡 Real-world example

**Input:**
```
/agent-delivery telegram
```

**Conversation flow:**
```
Anh chị: /agent-delivery telegram

🤖 Deliver Agent: Em setup auto-delivery qua Telegram bot. Cần:
   1. Product là gì? (ZIP/PDF/link external?)
   2. File size?
   3. Customer chat với bot trước khi mua không? (để bot có chat_id)
   4. Có Apps Script để log Sheet không?

Anh chị: 
   1. ZIP 45MB chứa course materials
   2. 45MB - vừa fit Telegram
   3. Yes, opt-in qua bot @MyShopBot trước mua
   4. Có Apps Script + Sheet "Orders"

🤖 Deliver Agent: Perfect. Pipeline:
   
   1. Customer chat /start với @MyShopBot → bot lưu chat_id + phone
   2. Customer mua qua landing page → SePay webhook fire
   3. Webhook handler:
      - Match phone với chat_id (lookup Sheet)
      - sendDocument(chat_id, 'course.zip')
      - Log Sheet "Orders" 
      - Ping team chat
   4. Day 1: Email onboarding fire qua Apps Script trigger
   
   Em gen 3 files:
   - /api/telegram-bot.js (handle /start)
   - /api/sepay-webhook.js (handle payment + delivery)
   - apps-script.gs (Sheet logger + email sequence)
   
   Anh chị paste 3 files này lên Vercel + Apps Script → done.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| File >50MB qua Telegram | Bot fail send → customer không nhận được | Upload lên Drive → send link thay vì file trực tiếp |
| Không có fallback nếu Telegram fail | Customer mất tiền không nhận sản phẩm → refund | Multi-channel: Telegram + email backup tự động |
| Quên Day 0 welcome email | Customer impatient → mở dispute | Send confirmation email ngay khi webhook fire |
| Skip post-purchase sequence | Mất cơ hội upsell + retain | Setup tối thiểu 3 emails: Day 0, Day 3, Day 7 |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Customer báo "chưa nhận được file" | Check Telegram logs → re-send manual + fix lookup bug |
| File quá lớn, bot crash | Chuyển sang link Drive + signed URL expire 7 ngày |
| Email Day 0 không fire | Verify Apps Script trigger "On form submit" hoặc cron 5 phút |
| Duplicate delivery (gửi 2 lần) | Add idempotency check: lookup order_id trong Sheet trước khi send |

### 🎓 Pro tips

- **Multi-channel delivery** (Telegram + email + redirect) — backup nếu 1 channel fail
- **Watermark PDF** với customer name + email — chống share file lậu
- **Auto-tag customer** trong Telegram bot (PAID/VIP/REFUNDED) — segment khi push marketing sau
- **Add "Thank you video"** trong Day 0 — personal touch, giảm refund 20-30%
- **Track delivery success rate** — nếu <95%, có bug trong pipeline cần fix gấp

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-deploy`** | Push webhook handler lên Vercel 24/7 |
| **`/agent-notification`** | Verify Telegram alert team + customer |
| **`/agent-analytics`** | Track delivery success rate trong dashboard |
| **`/agent-payment-setup`** | Setup gateway trước (prerequisite) |

### 📐 Workflow integration

```
Day 2-3 Automation Setup:
  /agent-payment-setup (SePay)
       ↓
  /agent-notification (Telegram team)
       ↓
  /agent-delivery  ← anh chị đang ở đây
       ↓
  /agent-deploy (push pipeline)
       ↓
  /tracking events (Purchase event)
       ↓
  [Customer pay → file delivered → email sequence → upsell]
```
