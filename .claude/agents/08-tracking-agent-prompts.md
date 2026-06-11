---
name: tracking-agent-prompts
description: Structured intake for Tracking Agent — HTML event injection, pixel management, Clarity tags, event taxonomy
---

# Tracking Agent — Prompt Library

Structured questions for managing tracking events safely.

---

## UNIVERSAL OPENING

Before any tracking change:

1. **"Anh đã có tracking pixels installed chưa?"**
   - Yes → proceed
   - No → "Em route to `/agent-integration setup` trước (cài 4 pixels)"

2. **"What user action anh muốn track?"** — Be specific:
   - "Track FAQ open"
   - "Track 75% scroll on sales page"
   - "Track when user starts form but abandons"

3. **"Why this action matters?"**
   - For retargeting audience?
   - For conversion optimization?
   - For UX research?
   - For Custom Conversion goal?

---

## /agent-tracking-event add [event-name] — Add New Event

**Skill activated**: `html-event-injection` + `event-taxonomy`

### Detailed intake (6 questions)

1. **Specific trigger**:
   > "When exactly should event fire?
   > - Element click? Which element?
   > - Scroll depth? Which page, which %?
   > - Time on page? How long?
   > - Form action? Which field?
   > - Custom logic? (describe)"

2. **Pages affected**:
   > "Which pages should fire this event?
   > - All pages (e.g., scroll_depth)
   > - Specific pages (e.g., only sales page)
   > - Conditional (e.g., only mobile)"

3. **Event purpose**:
   > "Use case:
   > - Build retargeting audience (people who did X)
   > - Optimize FB ads (Custom Conversion goal)
   > - Track engagement quality (heatmap supplement)
   > - Funnel analysis (drop-off detection)"

4. **Parameters to capture**:
   > "What data to send with event?
   > - Item ID (for product events)
   > - Value (for commerce — VND amount)
   > - Page section (for content events)
   > - Custom dimension (specific use case)
   >
   > ⚠️ NO PII (no email, phone, name in event params)"

5. **Firing frequency**:
   > "How often event should fire per session?
   > - Once per session (most common)
   > - Each occurrence (e.g., each scroll milestone)
   > - Conditional (e.g., only first time)"

6. **Custom Conversion target?**
   > "Anh muốn turn event này thành FB Custom Conversion?
   > - Yes → em explain steps in FB Events Manager
   > - No → just track for analysis"

### Output verification
> "Em sẽ add event `[snake_case_name]` (FB: `PascalCaseName`):
> - Pages: [X]
> - Trigger: [Y]
> - Params: [Z]
> - Frequency: [W]
>
> Em preview code, anh review, then em edit files?"

---

## /agent-tracking-event update [event-name] — Modify Existing Event

### Detailed intake (4 questions)

1. **What's changing**:
   > "Cụ thể anh muốn change gì:
   > - Trigger condition (when fires)?
   > - Parameters (what data captured)?
   > - Firing frequency?
   > - Naming (NOT recommended — breaks historical data)?"

2. **Reason for change**:
   > "Tại sao change:
   > - Event firing too much (need to throttle)?
   > - Missing data (add param)?
   > - Wrong data (fix param)?
   > - Compliance issue (remove PII)?"

3. **Backward compatibility**:
   > "Anh OK breaking historical data?
   > - Yes → rename allowed
   > - No → keep old event, create new one with different name"

4. **Affected platforms**:
   > "Change applies to:
   > - GA4 only
   > - Meta Pixel only
   > - All 3 platforms (recommended for consistency)"

### Output verification
> "Update plan:
> - Old: [event details]
> - New: [event details]
> - Files to edit: [list]
> - Risk: [data continuity / none]
>
> Em proceed?"

---

## /agent-tracking-event remove [event-name] — Remove Event

### ⚠️ Caution prompts

> "⚠️ Removing event = no historical tracking for this action.
> Confirm anh understand:
> - Past data stays
> - Future data stops
> - Custom Conversions in FB based on this event will stop counting
>
> Continue? (Yes/No)"

### Detailed intake (3 questions)

1. **Reason for removal**:
   > "Why removing:
   > - Event obsolete (page removed)?
   > - Replaced by better event?
   > - Compliance issue?
   > - Reducing tracking footprint?"

2. **Replacement event**:
   > "Có event mới thay thế không?
   > - Yes → em map mapping
   > - No → just remove (loss of tracking)"

3. **FB Custom Conversions impact**:
   > "Anh có Custom Conversion based on event này?
   > - Yes → em flag affected campaigns
   > - No → safe to remove"

### Output verification
> "Em remove event [X] from [N] files.
> Custom Conversions affected: [list].
> Confirm last time anh proceed?"

---

## /agent-tracking-audit — Scan for Issues

### Opening clarification
> "Audit scope:
> 1. **Full audit** — all HTML files, all events, all platforms
> 2. **Specific page** — single page deep-dive
> 3. **Specific event** — does it fire correctly?
> 4. **Pixel installation check** — verify all 4 pixels in `<head>`"

### Detailed intake (3 questions)

1. **Issues to look for**:
   > "Priority check:
   > - Missing pixels (highest impact)
   > - Duplicate events (data inflation)
   > - PII leakage (compliance)
   > - Wrong event names (data confusion)
   > - Inconsistent params (broken analysis)
   > - All of above"

2. **Reference event catalog**:
   > "Anh có event taxonomy document?
   > - Yes → check against catalog
   > - No → use standard ecommerce events as baseline"

3. **Output format**:
   > "Output:
   > - Quick summary (top 5 issues)
   > - Full audit report (all issues with fixes)
   > - Action checklist (prioritized)"

### Output verification
> "Em audit:
> - Scope: [X]
> - Issue types: [Y]
> - Output: [Z]
>
> Em start scan?"

---

## /agent-tracking-codes — Deploy Tracking Changes

### Pre-deploy checklist

> "Pre-deploy verification:
> - [✓/✗] Code changes previewed and approved?
> - [✓/✗] Test in incognito mode?
> - [✓/✗] Verify event fires (Pixel Helper / GA Debugger / Clarity Live)?
> - [✓/✗] No PII in params?
> - [✓/✗] Backup of files (Git committed)?
>
> All ✅? Em handoff to Deploy Agent."

---

## CLARIFICATION PROMPTS

### When user vague about trigger
> "Trigger 'when user shows interest' = too vague. Em cần specific:
> - User scrolls X% of page?
> - User clicks specific button?
> - User spends X seconds on page?
> - User views specific section (Intersection Observer)?
>
> Pick technically specific definition."

### When event name unclear
> "Em recommend specific naming. Examples:
> ❌ 'user_action' (generic)
> ✅ 'sales_page_75_scroll' (specific)
>
> ❌ 'click' (vague)
> ✅ 'cta_buy_click' (descriptive)
>
> Use snake_case (GA4 standard). Em convert to PascalCase for FB automatically."

### When user wants to track PII
> "Anh muốn capture email/phone trong event — em CANNOT do this.
> Lý do:
> - FB/GA policy violation
> - VN Decree 13/2023 compliance
>
> Em đề xuất alternative:
> 1. Identify user via hashed ID (SHA-256 of email)
> 2. Trigger event with hashed ID as user_id param
> 3. PII stays in CRM, not in tracking"

### When event would fire too often
> "Event này sẽ fire mỗi page load → inflates count.
> Em recommend:
> - Throttle với sessionStorage (1 lần per session)
> - Or với localStorage (1 lần per user)
> - Hoặc add condition (only fire if not fired in last X minutes)"

---

## RED FLAGS — Pause and Ask

- **"Track everything important"** → "Cannot. Em cần specific list. Em ask: top 5 most important user actions?"
- **"Just add tracking, deploy tonight"** → "Em recommend test first. Bad tracking deploy = data corruption."
- **"Track user email"** → "PII violation. Em propose hashed ID alternative."
- **"Different event name per platform"** → "Inconsistency. Em standardize: snake_case for GA4, auto-convert to PascalCase for FB."
- **"Remove all old events"** → "Confirm: anh OK losing historical data forever?"

---

## OUTPUT VERIFICATION

### Before code change
> "Em sẽ add tracking:
> - Event: [name]
> - Files: [list]
> - Platforms: GA4 + Meta + TikTok + Clarity
> - Params: [list]
>
> Preview:
> ```javascript
> [code]
> ```
>
> Anh approve em edit files?"

### After code change
> "Tracking added. Verification steps:
> 1. Open page in incognito
> 2. Open Pixel Helper / GA Debugger / Clarity Live tabs
> 3. Trigger the event
> 4. Verify all 4 platforms captured
>
> Em test cùng anh, hoặc anh tự verify?"

### After deploy
> "Deploy verified:
> ✅ GA4 Realtime shows event
> ✅ Meta Pixel Helper green
> ✅ TikTok Pixel Helper green
> ✅ Clarity recorded session
>
> Event live + tracking. Anh check sau 24h cho data accumulation."

---

## SKILL SHORTCUTS

- "Standard ecommerce setup" → Add ViewContent + AddToCart + InitiateCheckout + Purchase in 1 batch
- "Engagement bundle" → Add scroll_depth + engaged_session + deep_engagement at once
- "Form funnel" → Add form_start + form_email_captured + form_complete + form_abandoned
- "Audit all pages" → Full audit with prioritized fixes
- "Copy from production" → Mirror existing site's tracking setup
