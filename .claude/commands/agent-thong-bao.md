---
description: 📬 Set up Telegram bot — báo đơn realtime
argument-hint: [step]
---
Configure Telegram bot for order notifications.

<args>$ARGUMENTS</args>

## Steps
- `start` - Begin bot setup from scratch
- `bot` - Create Telegram bot via @BotFather
- `webhook` - Connect SePay webhook to Telegram
- `test` - Send test notification
- `templates` - Get notification message templates

## Process
1. Activate Deliver Agent
2. Use Notification Setup Guide skill
3. Walk through Telegram bot + webhook pipeline setup
4. Output: Working notification pipeline

## Examples
- `/agent-notification start` — Full setup from creating Telegram bot to receiving first alert
- `/agent-notification templates` — Get ready-to-use message templates for payment, delivery, errors
- `/agent-notification webhook` — Connect SePay payment events to your Telegram bot

## Tips
- Create your Telegram bot via @BotFather first — you'll need the bot token for everything else
- Test webhook with ngrok locally before deploying to production
- Group notifications by type (payment, delivery, error) so you can mute non-critical channels

## ✅ Next Step

After setting up notification bot:
1. **`/agent-delivery telegram`** — Setup auto-delivery file/link qua bot khi có đơn
2. **`/agent-deploy`** — Deploy toàn bộ webhook lên Vercel để bot hoạt động 24/7
3. **`/tracking events`** — Add Purchase event để tracking sync với pixel + CAPI

→ **Full workflow chain**: `/agent-payment-setup` → **`/agent-notification`** → `/agent-delivery` → `/agent-deploy` → `/tracking events`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-notification` giúp anh chị **setup Telegram bot** để nhận thông báo real-time khi:
- Khách hàng đặt đơn (payment success)
- Delivery success/fail
- Lead mới opt-in vào funnel
- Error trong webhook (để fix nhanh)

Deliver Agent sẽ hướng dẫn:
- Tạo bot qua **@BotFather** (lấy token)
- Setup bot pipeline kết nối với SePay webhook
- Configure message templates (markdown format)
- Group bot theo loại notification (payment, delivery, error)

### ⏱️ Thời gian

**20-45 phút** cho full setup

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã setup `/agent-payment-setup` xong, cần nhận ping khi có đơn
- Muốn realtime alert thay vì check email mỗi tiếng
- Cần audit trail mọi transaction (Telegram lưu lịch sử)
- Multi-team: invite cofounder/VA vào cùng group để cùng monitor

❌ **KHÔNG dùng khi:**
- Anh chị không dùng Telegram (dùng Zalo OA hoặc email thay vào)
- Đơn quá nhiều (>500/day) → Telegram bị rate limit, dùng Slack hoặc Discord

### 🚀 Step-by-step walkthrough

**Bước 1: Tạo bot qua @BotFather**

```
/agent-notification bot
```

→ Agent hướng dẫn:
1. Mở Telegram → tìm `@BotFather` → start
2. Gõ `/newbot` → đặt tên (vd: `MyShop Order Bot`)
3. Đặt username kết thúc bằng `bot` (vd: `myshop_order_bot`)
4. BotFather trả về **token** dạng `1234567:ABC-xyz...` → copy vào `.env`:
```
TELEGRAM_BOT_TOKEN=1234567:ABC-xyz...
TELEGRAM_CHAT_ID=-1001234567890
```

**Bước 2: Lấy Chat ID của group nhận thông báo**

→ Tạo Telegram group → add bot vào → gõ message bất kỳ → curl:
```
https://api.telegram.org/bot<TOKEN>/getUpdates
```
→ copy `chat.id` (số âm cho group)

**Bước 3: Connect SePay webhook → Telegram**

```
/agent-notification webhook
```

→ Agent gen serverless function:
```js
// /api/sepay-webhook.js
const message = `
🎉 *NEW ORDER*
Order: ${orderId}
Amount: ${amount.toLocaleString()}đ
Product: ${product}
Customer: ${customer}
Time: ${timestamp}
`;
await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
  method: 'POST',
  body: JSON.stringify({
    chat_id: CHAT_ID,
    text: message,
    parse_mode: 'Markdown'
  })
});
```

**Bước 4: Test với fake order**

```
/agent-notification test
```

→ Agent send test message → check group có nhận được không.

**Bước 5: Get notification templates**

```
/agent-notification templates
```

→ Templates cho: New Order, Delivery Success, Delivery Fail, Refund Request, Daily Summary.

### 💡 Real-world example

**Input:**
```
/agent-notification start
```

**Conversation flow:**
```
Anh chị: /agent-notification start

🤖 Deliver Agent: Em setup Telegram bot cho anh chị. Trước hết:
   1. Anh chị đã có Telegram account chưa? (Yes/No)
   2. Muốn dùng cá nhân hay tạo group cho team?
   3. Đã setup SePay webhook chưa hay làm song song?

Anh chị: Yes, group cho team 3 người, SePay đã setup xong

🤖 Deliver Agent: Perfect. Em guide 5 bước:
   
   STEP 1: Tạo bot qua @BotFather (5 phút)
   STEP 2: Tạo group "MyShop Orders" → add bot + 3 members
   STEP 3: Lấy chat_id qua getUpdates API
   STEP 4: Connect SePay webhook → Telegram (em gen code)
   STEP 5: Test với 1 tx 10K → verify ping
   
   Anh chị bắt đầu STEP 1 → báo em token khi xong.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Quên add bot vào group | Bot không gửi được message | Add bot → grant "Send messages" permission |
| Dùng chat_id sai (positive thay vì negative) | Message gửi vào DM cá nhân thay vì group | Group ID luôn bắt đầu bằng `-100...` |
| Hardcode bot token trong HTML | Token leak → spam bot/abuse | Luôn dùng env var, gọi qua serverless function |
| Send markdown không escape ký tự đặc biệt | Message lỗi format hoặc fail send | Escape `_`, `*`, `[`, `]` trong text dynamic |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Bot không phản hồi `/start` | Check token đúng + bot chưa bị blocked |
| `chat not found` error | Re-fetch chat_id qua `getUpdates`, đảm bảo bot trong group |
| Rate limit 429 | Add delay 1s giữa mỗi send, hoặc batch summary mỗi 5 phút |
| Markdown parse error | Switch sang `parse_mode: HTML` thay vì Markdown |

### 🎓 Pro tips

- **Tạo 3 bots riêng**: orders bot, delivery bot, error bot — mute từng bot riêng để không bị noise
- **Pin "Daily Summary" message** mỗi sáng — review nhanh không cần scroll lịch sử
- **Add inline buttons** (Approve/Refund) cho cao cấp — VA xử lý đơn ngay trong Telegram
- **Backup bot token** vào password manager — mất token = mất quyền control bot
- **Log mọi message vào Google Sheet** qua Apps Script — Telegram chỉ giữ 1 năm, Sheet vĩnh viễn

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-delivery telegram`** | Setup bot auto-send file/link khi có đơn |
| **`/agent-deploy`** | Deploy webhook handler lên Vercel để bot 24/7 |
| **`/tracking events`** | Add Purchase event sync với Meta CAPI |
| **`/agent-payment-setup`** | Setup gateway trước (prerequisite) |

### 📐 Workflow integration

```
Day 2 Setup Sequence:
  /agent-payment-setup (SePay gateway)
       ↓
  /agent-notification  ← anh chị đang ở đây
       ↓
  /agent-delivery (auto-send sản phẩm)
       ↓
  /agent-deploy (push webhook lên Vercel)
       ↓
  /tracking events (sync Meta CAPI)
       ↓
  [End-to-end automated funnel]
```
