# 💬 Telegram Bot Setup Guide

> Setup bot để Premium kit gửi notifications + automation alerts.

---

## Bước 1: Tạo bot mới với BotFather (3 phút)

1. Mở Telegram → search **@BotFather**
2. Send `/newbot`
3. Name bot: "[Brand] Ops Bot" (vd: "Society Auto Bot")
4. Username: `your_brand_ops_bot` (must end `_bot`)
5. Copy **Bot Token** (format `8123456789:AAFxxxxxxxxxxxx`)

→ Save → `TELEGRAM_BOT_TOKEN` env var

---

## Bước 2: Get Chat ID (2 phút)

1. Send `/start` cho bot vừa tạo (start bot first)
2. Send 1 message bất kỳ
3. Mở browser:
```
https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
```
4. Find field `"chat":{"id":XXXXXXX}` → đây là `TELEGRAM_CHAT_ID`

Hoặc dùng bot **@userinfobot**:
1. Send `/start` cho `@userinfobot`
2. Bot trả về ID của anh chị

---

## Bước 3: (Optional) Setup Group Notifications

Nếu muốn team nhận alerts:

1. Tạo group Telegram + add bot vào
2. Make bot **admin** (cần để bot post messages)
3. Send 1 message trong group có @mention bot
4. Get group chat ID qua `/getUpdates` (số âm, vd `-123456789`)

→ Replace `TELEGRAM_CHAT_ID` với group ID.

---

## Bước 4: Add env vars vào Vercel

```bash
echo "8123456789:AAFxxxxxxxx" | vercel env add TELEGRAM_BOT_TOKEN production
echo "7881850383" | vercel env add TELEGRAM_CHAT_ID production
```

Redeploy:
```bash
vercel deploy --prod
```

---

## Bước 5: Test Bot

```bash
curl -X POST "https://api.telegram.org/bot<YOUR_BOT_TOKEN>/sendMessage" \
  -H "Content-Type: application/json" \
  -d '{"chat_id":"<YOUR_CHAT_ID>","text":"✅ Bot connected successfully!"}'
```

→ Anh chị nhận message ngay → setup OK.

---

## Bước 6: Test Premium Integration

Trigger 1 anomaly check:
```bash
curl "https://your-deployment.vercel.app/api/auto-anomaly-check?key=YOUR_KEY&test=1"
```

→ Telegram nhận sample alert format.

---

## 📨 Notification Types Premium Sẽ Gửi

| Trigger | Message Format | Throttle |
|---------|---------------|----------|
| Daily ops 7AM | Stats summary + actions | 1x/day |
| Anomaly detect | Alert + drill-down link | Max 1x/hour per pattern |
| Weekly optimize Mon 8AM | Ads Lead/CRO Lead/Analyst/Growth Lead playbook | 1x/week |
| Monthly report Day 1 | PDF link + summary | 1x/month |
| New customer | Order notification | Every order (existing) |
| Webhook miss recovered | "Đã cứu đơn X" alert | Every recovery |
| Customer stuck (90+ min) | Help offer template | Per customer |

---

## ⚠️ Common Issues

### Bot không response
- Bot chưa được `/start` lần đầu → send `/start` cho bot
- Bot chưa được add vào group → add + make admin
- Token sai → regenerate qua @BotFather

### Group chat error "Bad Request: chat not found"
- Chat ID phải có dấu `-` đầu (vd `-123456789`)
- Hoặc dùng full `-100123456789` cho supergroups
- Bot phải là member của group

### "Forbidden: bot was blocked by user"
- Anh chị accidentally blocked bot
- Mở chat → unblock → send `/start` lại

### Rate limit
- Telegram limit: 30 messages/second per bot
- 1 message/second per chat
- Premium kit throttle 1x/hour mỗi pattern → safe

---

## 🎨 Custom Commands (Advanced)

Setup bot commands để anh chị tương tác:
```
/status — show current ops status
/snooze 2h — pause alerts 2h
/report yesterday — get yesterday's stats
/help — show all commands
```

Setup qua @BotFather:
1. `/setcommands` cho bot
2. Paste:
```
status - Current operations status
snooze - Pause alerts for X hours
report - Get report (yesterday|today|week|month)
help - Show all commands
```

Premium kit có built-in handler cho commands này (xem `automation/integrations/telegram-bot-commands.md`).

---

## 📚 References

- Telegram Bot API: https://core.telegram.org/bots/api
- BotFather guide: https://core.telegram.org/bots#botfather
- @userinfobot: https://t.me/userinfobot

---

🐹 Bot setup xong → automation Premium đầy đủ chức năng.
