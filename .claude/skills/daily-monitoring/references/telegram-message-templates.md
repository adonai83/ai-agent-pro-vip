# Telegram Message Templates

Format variations for daily reports + alerts via Telegram bot.

## Format Principles

1. **Mobile-readable** (Telegram primary use case)
2. **Scannable** (10-second glance gets key info)
3. **Action-oriented** (end with next step)
4. **Visual hierarchy** (emojis as visual markers)
5. **Concise** (< 500 chars when possible)

## Daily Report — Standard Format

```
📊 *Daily Report 18/05*

👁 Visitors: 47 (target 50) 🟡
💰 Revenue: 2.1M
✅ Conversions: 3 (CR 6.4%) 🟢
💸 Spend: 850K | CPA: 283K 🟢
🎯 ROAS: 2.5x 🟢

*Top finding:*
Mobile CR 3x lower than desktop today.

*Action:* Em check mobile UX với Clarity. Update tối nay.

━━━━━━━━━━
```

### Markdown formatting in Telegram

Use Telegram Markdown V2:
- `*bold*`
- `_italic_`
- `__underline__`
- `` `code` ``
- `~strikethrough~`
- `||spoiler||`
- `[link](url)`

```python
# In Apps Script / Node.js
const message = `*Daily Report*\n\nVisitors: ${count}`;

// Send with parse_mode
fetch(telegramURL, {
  method: 'POST',
  body: JSON.stringify({
    chat_id: CHAT_ID,
    text: message,
    parse_mode: 'MarkdownV2'  // or 'HTML'
  })
});
```

## Format Variations

### Format A: Standard (default)
```
📊 *Daily Report 18/05*

Traffic:
👁 47 visitors (target 50) 🟡
📱 73% mobile
🇻🇳 92% VN

Funnel:
👀 ViewContent: 47
🛒 AddToCart: 8 (17%)
💳 InitiateCheckout: 5 (62%)
✅ Purchase: 3 (60%)

Revenue:
💰 2.1M (target 2M) 🟢
🎯 ROAS: 2.5x 🟢

*Top finding:* Mobile UX issue
*Action:* Investigate today
```

### Format B: Executive (minimal)
```
📊 18/05: 3 sales, 2.1M, ROAS 2.5x 🟢

⚠️ Mobile CR 3x lower than desktop.
Action: Investigate mobile UX.
```

### Format C: Detailed (deep-dive)
```
📊 *Daily Report 18/05*

═══════════════════
*TRAFFIC*
═══════════════════
Visitors: 47 (vs 50 target = -6%) 🟡
Mobile: 34 (72%)
Desktop: 13 (28%)
VN: 92% | Other: 8%

By source:
• FB Ads: 21 (45%)
• TikTok: 9 (19%)
• Organic: 10 (21%)
• Direct: 7 (15%)

═══════════════════
*FUNNEL*
═══════════════════
LP view: 47 (100%)
Sales page: 32 (68%)
ViewContent: 32
AddToCart: 8 (25% of view)
InitiateCheckout: 5 (62% of cart)
Purchase: 3 (60% of checkout)

═══════════════════
*REVENUE*
═══════════════════
SePay: 2.1M
GA4 (attributed): 1.95M (94% reconcile ✅)

Ad spend: 850K
Net: 1.25M
ROAS (real): 2.47x

═══════════════════
*ENGAGEMENT (Clarity)*
═══════════════════
Avg time: 78s 🟢
Scroll depth: 64% 🟢
Bot rate: 8% 🟢
Rage clicks: 12 sessions (26%) ⚠️

*Top issues:*
1. Mobile pricing section has 40% rage clicks
2. FAQ section drops 35% scroll
3. Form field 'phone' high abandonment

*Action items (priority):*
🔴 1. Fix mobile pricing UX (highest impact)
🟡 2. Shorten FAQ section
🟢 3. Make phone field optional

Em deploy fix mobile pricing trong tuần. Update Day 7.
```

### Format D: Anomaly alert
```
🚨 *ALERT — 14:23*

*Sales dropped 67% in last hour*

Baseline (same hour, 7d avg): 12 sales/hr
Current: 4 sales/hr
Magnitude: -8 sales

*Investigating...*
✅ Site uptime OK
✅ Pixel firing OK
❌ FB Pixel "Limited delivery" warning
⏳ Checking ad campaigns...

Update trong 10 min.
```

### Format E: Weekly summary (Sunday)
```
📊 *Weekly Review 11-17/05*

vs Last Week:
- Visitors: 324 (+18%) 🟢
- Conversions: 21 (+27%) 🟢
- Revenue: 14.7M (+24%) 🟢
- CPA: 270K (-12%) 🟢
- ROAS: 3.1x (+15%) 🟢

*Top winner:*
Ad "Pain Hook v3" — ROAS 4.2x, scale candidate (+30% budget)

*Top loser:*
Ad "Stock Photo Generic" — ROAS 0.6x, pause

*Decisions needed (5):*
1. SCALE Ad #1 +30% → impact +1.5M/week
2. KILL Ad #5
3. REFRESH Ad #7 (frequency 4.2)
4. TEST new LAL audience
5. FIX pricing section UX

Em propose batch approve. Reply 'yes' để execute all.
```

### Format F: Monthly snapshot
```
📊 *May 2026 Summary*

🎯 *Headline:* 87 sales, 60.9M revenue (+18% MoM)

By channel:
- FB Ads: 36M (59%)
- TikTok Ads: 14M (23%)
- Organic: 6M (10%)
- Email: 4.5M (8%)

Top win:
- Brand voice consistency 80% → 92% (post brand-check sweep)
- Mobile CR improved 1.2% → 2.1% (mobile UX fix)

Areas to focus next month:
1. Test premium tier (3M ticket)
2. Launch TikTok Spark Ads
3. Build email automation (Day 1-14 sequence)

Full report: [link]
```

## Emoji Color Convention

Use consistently:

| Status | Emoji | Meaning |
|--------|-------|---------|
| Healthy | 🟢 | At or above target |
| Watch | 🟡 | Slightly off target |
| Action needed | 🔴 | Significantly off |
| Critical alert | 🚨 | Immediate action |
| Info only | 📊 | No action |
| Improving trend | 📈 | Positive direction |
| Declining trend | 📉 | Negative direction |
| Investigation | 🔍 | Looking into it |
| Fixed | ✅ | Resolved |
| Blocked | ⏸️ | Awaiting input |
| Question | ❓ | Need user decision |

## Message Length Guide

| Format | Target chars | Read time |
|--------|---------------|-----------|
| Anomaly alert | 100-200 | 5 sec |
| Quick daily | 200-400 | 10 sec |
| Standard daily | 400-800 | 20 sec |
| Detailed daily | 800-1500 | 1 min |
| Weekly | 1000-2000 | 1-2 min |
| Monthly | 1500-3000 | 2-3 min |

## Sending Strategy

### Schedule
- Daily: 8:30 AM Vietnam time
- Weekly: Sunday 8 PM
- Monthly: 1st of month, 9 AM
- Anomaly: Real-time

### Avoid notification fatigue
- Don't send "all clear" daily (boring)
- Send daily ONLY if anomaly OR significant change
- Send weekly always (planning value)
- Send monthly always (strategic value)

### Apps Script implementation
```javascript
function sendTelegramReport(message, parseMode = 'MarkdownV2') {
  const token = PropertiesService.getScriptProperties().getProperty('TELEGRAM_BOT_TOKEN');
  const chatId = PropertiesService.getScriptProperties().getProperty('TELEGRAM_CHAT_ID');

  // Escape special chars for MarkdownV2
  const escaped = message.replace(/([_*\[\]()~`>#+\-=|{}.!])/g, '\\$1');

  UrlFetchApp.fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'post',
    payload: {
      chat_id: chatId,
      text: escaped,
      parse_mode: parseMode
    },
    muteHttpExceptions: true
  });
}
```

## Action Buttons (Advanced)

Telegram supports inline keyboards for quick actions:

```javascript
function sendReportWithButtons(message) {
  UrlFetchApp.fetch(telegramURL, {
    method: 'post',
    payload: JSON.stringify({
      chat_id: CHAT_ID,
      text: message,
      reply_markup: {
        inline_keyboard: [
          [
            { text: '✅ Approve', callback_data: 'approve_action_1' },
            { text: '❌ Reject', callback_data: 'reject_action_1' }
          ],
          [
            { text: '📋 View details', url: 'https://dashboard.com/report' }
          ]
        ]
      }
    })
  });
}
```

Then handle callback in webhook.

## Common Mistakes

❌ Sending raw data dumps (no interpretation)
❌ Walls of text (mobile unfriendly)
❌ No action item (leaves user hanging)
❌ Inconsistent emojis (confusing)
❌ Sending every minor change (notification fatigue)
❌ Telegram message > 4096 chars (auto-truncated)
❌ Missing time zone (assume VN)

## Template Customization

Save preferred format for each user/team:

```yaml
# user-preferences.yml
user_id: anh_hoang
preferred_format:
  daily: 'standard'  # vs 'executive' / 'detailed'
  weekly: 'detailed'
  monthly: 'executive'

notification_hours:
  daily_send_time: '08:30'
  no_disturb: '23:00-07:00'

emoji_density: 'medium'  # high/medium/low
```

Adjust templates based on preferences.
