---
description: 🔬 Audit event coverage toàn site
argument-hint: [scope: all / page / event]
---
Audit tracking implementation across all pages. Identifies issues + prioritized fix list.

<args>$ARGUMENTS</args>

## Actions
- `all` — Full audit (all pages, all events, all platforms)
- `page [url]` — Single page deep-dive
- `event [name]` — Verify specific event fires correctly
- `pixels` — Check all 4 pixels installed in `<head>`
- `taxonomy` — Validate event names against taxonomy

## Process
1. Activate Tracking Agent
2. Use `event-taxonomy` + `html-event-injection` skills
3. Scan HTML files for:
   - Missing pixel installations
   - Duplicate events
   - PII in event params
   - Inconsistent naming (snake_case vs PascalCase)
   - Missing required params (currency, value)
   - No try/catch wrapping
4. Generate audit report with prioritized fixes

## Examples
- `/agent-tracking-audit all` — Full project audit
- `/agent-tracking-audit page /sales` — Audit sales page only
- `/agent-tracking-audit event purchase` — Verify Purchase event
- `/agent-tracking-audit pixels` — Check 4 pixels in `<head>`
- `/agent-tracking-audit taxonomy` — Validate event names

## Tips
- Run quarterly OR after adding 10+ events
- Run BEFORE major launches (catch issues early)
- Use audit output to create migration plan
- Priority: pixel install > duplicate events > PII > consistency

## ✅ Next Step

After tracking audit:
1. **`/tracking events`** — Fix duplicate events / wrong params được identify
2. **`/agent-integration`** — Re-verify integration sau khi fix
3. **`/agent-clarity`** — Update Clarity tags nếu naming changed

→ **Full workflow chain**: `/agent-ga4` → **`/agent-tracking-audit`** → `/tracking events` → `/agent-integration` → `/agent-clarity`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-tracking-audit` giúp anh chị **scan toàn bộ HTML files để catch tracking drift** — missing pixels, duplicate events, PII leaks, inconsistent naming. Critical: tracking break dần qua thời gian (ai đó edit file, mất pixel, naming mismatch) → ads optimize bị mù.

Tracking Agent sẽ scan:
- **Missing pixel installations** (1 page nào đó mất pixel)
- **Duplicate events** (cùng event fire 2-3 lần)
- **PII leaks** (email/phone trong event params — GDPR risk)
- **Inconsistent naming** (snake_case vs PascalCase mismatch)
- **Missing required params** (currency, value cho commerce events)
- **No try/catch wrapping** (pixel error crash page)

Output: Prioritized fix list (Critical → Important → Nice-to-have).

### ⏱️ Thời gian

**30-60 phút** per audit (depending on # pages + # events)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- **Quarterly** (mandatory) — catch silent drift
- Sau add 10+ events mới
- Trước major launch (catch issues early)
- Sau team member edit code (verify không broke gì)
- Khi data nghi vấn (vd: GA4 vs Meta gap > 15%)

❌ **KHÔNG dùng khi:**
- Mới deploy code tuần này (dùng `/agent-tracking-codes preview` verify)
- Chưa có ≥ 3 events (audit chưa có gì để compare)

### 🚀 Step-by-step walkthrough

**Bước 1: Run full audit**

```
/agent-tracking-audit all
```

Agent scan all HTML files trong landing/ folder.

**Bước 2: Đọc audit report**

```
🔍 TRACKING AUDIT REPORT — 22/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Files scanned: 12
Events found: 23
Pixels checked: 4 (Meta, GA4, TikTok, Clarity)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚨 CRITICAL ISSUES (fix tuần này)

#1. MISSING PIXEL — landing/upsell-2.html
   - GA4 pixel KHÔNG có trong <head>
   - Meta, TikTok, Clarity OK
   - Impact: Upsell-2 sales không track GA4
   - Fix: Re-deploy với /agent-tracking-codes target file

#2. DUPLICATE EVENT — landing/thank-you.html
   - Purchase event fire 2 lần (load + scroll trigger)
   - Causing 2x conversion count → ROAS inflated
   - Impact: Wrong scaling decisions
   - Fix: Remove scroll trigger, keep page load only

#3. PII LEAK — landing/checkout.html
   - cta_buy_click fires với param email=user@email
   - GDPR violation risk, account ban risk
   - Fix: Strip email từ params NGAY

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️ IMPORTANT (fix trong 2 tuần)

#4. NAMING INCONSISTENCY
   - 5 events snake_case (view_item, add_to_cart, etc.)
   - 3 events PascalCase (AddPaymentInfo, ViewContent, CompletePurchase)
   - Should standardize ALL snake_case
   - Fix: /agent-tracking-event update [event] để rename

#5. MISSING CURRENCY param
   - 4 commerce events thiếu currency: 'VND'
   - GA4 displays USD by default, conversion value sai
   - Fix: Add currency: 'VND' vô all commerce events

#6. NO TRY/CATCH
   - 8 events không wrap try/catch
   - Risk: Pixel error có thể crash page
   - Fix: Wrap window.trackEvent() in try/catch

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 NICE-TO-HAVE (next quarter)

#7. CUSTOM EVENT count: 12 (recommend ≤ 10)
   - Some custom events overlap với standard events
   - Consolidate to reduce complexity

#8. EVENT param `value` inconsistent type
   - Some events: value=1490000 (integer)
   - Others: value="1490000" (string)
   - Standardize integer

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 SUMMARY
- Critical: 3 (fix this week)
- Important: 3 (fix in 2 weeks)
- Nice-to-have: 2 (next quarter)

NEXT ACTIONS:
1. Fix Critical #1-3 → /agent-tracking-event update + /agent-tracking-codes
2. Schedule team meeting để align naming convention
3. Add audit reminder Q3 (1/9/2026)
```

**Bước 3: Apply fixes 1-by-1**

```
/agent-tracking-event update purchase  # fix duplicate
/agent-tracking-codes target=landing/upsell-2.html  # fix missing pixel
```

**Bước 4: Re-audit verify**

```
/agent-tracking-audit all
```

Verify Critical count = 0 trước close ticket.

**Bước 5: Schedule next audit**

Lock-in quarterly schedule (Q1, Q2, Q3, Q4) trong calendar.

### 💡 Real-world example

```
Anh chị: /agent-tracking-audit page /agent-sales-page

🤖 Tracking Agent: Em audit sales-page.html...

   📊 RESULTS:
   - 8 events found
   - 1 critical, 2 important, 1 nice-to-have
   
   🚨 CRITICAL: Purchase event fire trên sales-page
   - Sales-page KHÔNG nên fire Purchase (chỉ thank-you mới đúng)
   - Đang inflate conversion count
   - Impact: ROAS trong reports sai 2-3x
   - Fix: Remove Purchase trigger từ sales-page
   
   ⚠️ IMPORTANT #1: view_item thiếu content_ids
   - GA4 không link event với specific product
   - Fix: Add content_ids: ['ai-agent-kit-pro']
   
   ⚠️ IMPORTANT #2: cta_click fire 3 lần per session
   - User click button → no sessionStorage check
   - Fix: Add dedup logic
   
   💡 NICE-TO-HAVE: scroll_depth thiếu (recommend track 25/50/75)
   - Useful cho Clarity correlation
   - Fix: /agent-tracking-event add scroll_depth

Anh chị: Fix critical đầu — Purchase event sai

🤖 Tracking Agent: ✅ Fix Critical:
   1. Remove Purchase from sales-page (keep on thank-you only)
   2. Re-run /agent-tracking-audit để verify
   3. Reconcile 24h sau với SePay
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip quarterly audit | Drift accumulate, broken pixel không biết | Lock-in calendar Q1/Q2/Q3/Q4 |
| Fix random issues (không prioritize) | Waste time, miss critical | LUÔN follow Critical → Important → Nice-to-have |
| Audit chỉ 1 page (vd: landing) | Miss issues trên checkout/thank-you | `/agent-tracking-audit all` audit ALL pages |
| Không re-audit sau fix | Có thể fix tạo issue mới | LUÔN re-audit verify Critical = 0 |
| PII leak ignore (vô tình include email) | GDPR fine, FB/Google ban account | Fix PII NGAY, không đợi quarter |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Audit báo missing pixel nhưng visually thấy có | Check `<head>` section, không `<body>` |
| Duplicate events false positive | Verify sessionStorage logic deployed correctly |
| Audit chạy chậm > 5 phút | Folder structure quá lớn — limit scope `page` thay vì `all` |
| Naming consistency check fail | Document standard trong README, train team |

### 🎓 Pro tips

- **Lock-in quarterly cadence** — Q1 (Mar), Q2 (Jun), Q3 (Sep), Q4 (Dec) — reminder calendar
- **Run audit BEFORE major launch** — catch issue trước spend ads tiền
- **Document fixes vô CHANGELOG** — reference back khi debug
- **Team training**: Standardize snake_case naming, mandatory currency: 'VND', mandatory try/catch
- **Audit khi data nghi vấn** — GA4 vs Meta vs SePay gap > 15% = audit ngay

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-event update`** | Fix specific events từ audit |
| **`/agent-tracking-codes`** | Re-install pixels nếu missing |
| **`/agent-tracking-codes`** | Deploy fixes lên production |
| **`/agent-integration check`** | Verify post-fix integration healthy |
| **`/agent-clarity`** | Audit Clarity tags sau khi naming change |

### 📐 Workflow integration

```
Quarterly Audit Cycle:
  Calendar reminder Q1/Q2/Q3/Q4
       ↓
  /agent-tracking-audit all  ← anh chị đang ở đây
       ↓
  Sort issues: Critical → Important → Nice-to-have
       ↓
  Fix Critical (tuần 1):
    - /agent-tracking-event update [events]
    - /agent-tracking-codes (re-install missing pixels)
    - /agent-tracking-codes production
       ↓
  Fix Important (tuần 2):
    - Naming consistency
    - Missing params
    - try/catch wrap
       ↓
  Fix Nice-to-have (next quarter):
    - Custom events consolidation
    - Param type normalize
       ↓
  /agent-tracking-audit all (re-verify Critical = 0)
       ↓
  Document in CHANGELOG
       ↓
  Schedule next quarter
```
