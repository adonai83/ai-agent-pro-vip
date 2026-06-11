---
description: 📍 Quản lý pixel events + Custom Conversions
argument-hint: [add / update / remove] [event-name]
---
Manage tracking events safely across all 4 platforms. Always previews changes before deploy.

<args>$ARGUMENTS</args>

## Actions
- `add [event-name]` — Add new event firing on all 4 platforms
- `update [event-name]` — Modify existing event (params, trigger, frequency)
- `remove [event-name]` — Remove event safely (preserves history)
- `list` — Show all events currently tracking
- `verify [event-name]` — Test event fires correctly

## Process
1. Activate Tracking Agent
2. Run intake (see 08-tracking-agent-prompts.md)
3. Generate code using shared `trackEvent()` function pattern
4. Preview diff with user
5. Edit HTML files (after approval)
6. Hand off to Deploy Agent
7. Post-deploy verify (Pixel Helper / GA Debugger / Clarity Live)

## Examples
- `/agent-tracking-event add scroll_depth_75` — Track 75% scroll depth
- `/agent-tracking-event add cta_buy_click` — Track Buy button clicks
- `/agent-tracking-event update purchase` — Modify Purchase event params
- `/agent-tracking-event remove old_event_name` — Remove obsolete event
- `/agent-tracking-event list` — Show event catalog
- `/agent-tracking-event verify purchase` — Verify Purchase event fires

## Tips
- Event names: snake_case (e.g., `view_item`, not `viewItem`)
- Auto-maps to FB PascalCase and TikTok standard names
- NEVER include PII (email, phone, name) in event params
- Use sessionStorage to prevent duplicate firing
- Test with all 4 platform helpers before deploy
- Currency = VND for all commerce events

## ✅ Next Step

After setting up funnel events:
1. **`/agent-integration`** — Verify all events fire to all 4 pixels (dedup checked)
2. **`/agent-ga4`** — Mark events as Conversion trong GA4 Admin
3. **`/agent-tracking-audit`** — Audit events đúng standard taxonomy chưa

→ **Full workflow chain**: `/tracking codes` → **`/tracking events`** → `/agent-integration` → `/agent-ga4` → `/agent-tracking-audit`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-tracking-event` giúp anh chị **add/update/remove events** trên 4 platforms (Meta + GA4 + TikTok + Clarity) đồng bộ. Without this, anh chị chỉ track PageView — không đủ để optimize ads. Need full funnel: view_item → add_to_cart → initiate_checkout → purchase.

Tracking Agent sẽ:
- **Standardize event naming** (snake_case → auto-map FB PascalCase + TikTok)
- **Generate code shared trackEvent()** — fire 4 platforms cùng lúc
- **Prevent duplicate firing** (sessionStorage logic)
- **Strip PII** (no email/phone/name)
- **Validate VND currency** cho commerce events
- **Preview diff** trước save

### ⏱️ Thời gian

**15-30 phút** per event (1 event = update 3-5 HTML files + verify)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có 4 pixels cài rồi (chạy `/agent-tracking-codes` trước)
- Cần track new funnel step (view_item, add_to_cart, purchase, etc.)
- Update existing event params (vd: thêm `value` vô Purchase)
- Remove obsolete event (sau A/B test failed)
- Verify event fires trước launch

❌ **KHÔNG dùng khi:**
- Chưa có 4 pixels (chạy `/agent-tracking-codes` trước)
- Chưa biết funnel steps (chạy `/agent-funnel` trước)
- Không có HTML access (event cần inject vô HTML)

### 🚀 Step-by-step walkthrough

**Bước 1: Define funnel events cần track**

Standard 5-step funnel:
```
1. view_item → user xem landing page
2. add_to_cart → user click "Mua ngay" 
3. initiate_checkout → user vô checkout form
4. add_payment_info → user complete payment
5. purchase → SePay confirms payment (thank-you page)
```

**Bước 2: Add event 1 by 1**

```
/agent-tracking-event add purchase
```

Agent intake:
- Event name?
- Trigger (button click / page load / scroll / time-based)?
- Params (value, currency, content_ids)?
- Page nào fire?

**Bước 3: Agent generate code**

```
🎯 EVENT: purchase
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Trigger: Thank-you page load (URL contains /thank-you)
Params:
  - value: 1490000 (VND)
  - currency: VND
  - content_ids: [PRODUCT_ID]
  - transaction_id: [from SePay webhook]

Code generated (shared trackEvent()):

window.trackEvent('purchase', {
  value: 1490000,
  currency: 'VND',
  content_ids: ['ai-agent-kit-pro'],
  transaction_id: window.transactionId || ''
});

→ This fires on ALL 4 platforms:
  - Meta: fbq('track', 'Purchase', {...})
  - GA4: gtag('event', 'purchase', {...})
  - TikTok: ttq.track('CompletePayment', {...})
  - Clarity: clarity('event', 'purchase')

PREVIEW DIFF — landing/thank-you.html
[show diff]

APPROVE? [Y/N]
```

**Bước 4: Approve → agent edit + handoff Deploy Agent**

```
✅ Edited: landing/thank-you.html
🚀 Handoff to /agent-tracking-codes preview
```

**Bước 5: Verify event fires**

```
/agent-tracking-event verify purchase
```

Agent guide qua test flow:
1. Mở preview URL
2. Trigger event (vd: completion)
3. Check 4 helpers:
   - Pixel Helper: Purchase + value=1490000 VND
   - TikTok: CompletePayment + value
   - GA4: purchase event
   - Clarity: tag captured

**Bước 6: Production deploy**

`/agent-tracking-codes production`

### 💡 Real-world example

```
Anh chị: /agent-tracking-event add cta_buy_click

🤖 Tracking Agent: Em add event cta_buy_click. Em hỏi 3 câu:
   1. Trigger element? (button ID hoặc CSS selector)
   2. Page nào fire? (landing / sales / both)
   3. Params nào cần (button_text, position, value)?

Anh chị:
   1. Button #cta-buy-now
   2. landing/agent-sales-page.html
   3. value=1490000, position=hero

🤖 Tracking Agent: Em generate code:

   document.getElementById('cta-buy-now').addEventListener('click', function() {
     window.trackEvent('cta_buy_click', {
       value: 1490000,
       currency: 'VND',
       position: 'hero',
       page: 'sales-page'
     });
   });

   📋 Mapping cho 4 platforms:
   - Meta: fbq('trackCustom', 'cta_buy_click', {...})
   - TikTok: ttq.track('ClickButton', {...})
   - GA4: gtag('event', 'cta_buy_click', {...})
   - Clarity: clarity('event', 'cta_buy_click')

   ⚠️ Prevention duplicate:
   sessionStorage check — fire max 1 lần per session

   PREVIEW DIFF — sales-page.html
   [diff shown]

   APPROVE?

Anh chị: Y

🤖 Tracking Agent: ✅ Saved. Handoff Deploy Agent...
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Event name PascalCase (CtaClick) | TikTok không recognize, GA4 inconsistent | LUÔN snake_case (cta_click), agent map sang PascalCase cho FB |
| Include email/phone trong params | Violate GDPR/CCPA, account ban risk | NEVER PII trong params — strip trước fire |
| Quên sessionStorage check | Event fire 5-10 lần per session, sai data | Use shared trackEvent() — đã built-in dedup |
| Currency = "USD" (default) | Reports sai, conversion value wrong | LUÔN currency: 'VND' cho commerce events |
| Verify chỉ 1 platform | 3 platform khác có thể không fire | Test 4 helpers ALL green |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Event không fire | Check trigger selector đúng (DevTools console error?) |
| Fire duplicate | Add sessionStorage check (`if (!sessionStorage.getItem('event_fired'))`)  |
| Value wrong trong GA4 | Currency must = 'VND', không 'vnd' lowercase |
| FB Events Manager không thấy event | Đợi 5-10 phút lag, test với Test Events tool |
| Clarity không có tag | Verify `clarity('event', name)` syntax đúng |

### 🎓 Pro tips

- **Lock-in 5 standard events** từ ngày 1: view_item, add_to_cart, initiate_checkout, add_payment_info, purchase
- **Custom events ≤ 10** — quá nhiều custom làm overhead + khó analyze
- **Always use `window.trackEvent()`** shared function — không inline pixel.track() — abstraction giúp update 4 platforms 1 lần
- **Test với Meta Test Events tool** trước verify production — debug nhanh
- **Document events trong README** — onboarding team mới biết event nào tracking

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-codes`** | Setup 4 pixels trước (prerequisite) |
| **`/agent-integration check`** | Verify events fire correctly all 4 |
| **`/agent-ga4`** | Mark events as Conversion trong GA4 Admin |
| **`/agent-tracking-audit`** | Audit naming/taxonomy compliance |
| **`/agent-tracking-codes`** | Deploy events lên production |

### 📐 Workflow integration

```
Event Setup Sequence:
  /agent-tracking-codes (4 pixels)
       ↓
  /agent-tracking-event add view_item
       ↓
  /agent-tracking-event add add_to_cart
       ↓
  /agent-tracking-event add initiate_checkout
       ↓
  /agent-tracking-event add purchase  ← critical for ROAS
       ↓
  /agent-tracking-codes preview
       ↓
  /agent-tracking-event verify purchase
       ↓
  /agent-tracking-codes production
       ↓
  /agent-ga4 (mark conversion events)
       ↓
  /agent-integration check (final gate)
       ↓
  Ready cho /agent-fb-ads + /agent-tiktok-ads
```
