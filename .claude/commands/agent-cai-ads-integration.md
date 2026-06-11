---
description: 🔌 Cài tracking pixels — GA4 + Meta + TikTok
argument-hint: [check / setup / status]
---
Setup tracking pixels + API tokens for Ads Agent. Without this, Ads Agent gives generic advice instead of real data analysis.

<args>$ARGUMENTS</args>

## Actions
- `check` - Run full gate check (4 stages: tracking install → validated → integration → data access)
- `setup` - Guide through full setup (tracking pixels + API tokens + Chrome extension)
- `status` - Quick status report of current configuration
- `test` - Test data pull from each configured platform
- `codes [platform]` - Output pixel code snippets ready to copy (meta / tiktok / ga4 / clarity / all)
- `event [name] [platform]` - Generate specific event tracking code (e.g., purchase, view_item)
- `rotate` - Token rotation reminders (run quarterly)

## Process
1. Activate Ads Agent
2. Use ads-integration skill
3. Run gate protocol:
   - Stage 1: Tracking installed (4 pixels in `<head>`)?
   - Stage 2: Tracking validated (E2E test confirmed)?
   - Stage 3: Integration configured (tokens + Chrome ext)?
   - Stage 4: Data access verified (can pull data)?
4. Block analysis until all 4 stages pass
5. Output: Status report + next actions

## Examples
- `/agent-integration check` — Full gate check before first analysis
- `/agent-integration setup` — Walk through complete setup (2 hours active + token wait time)
- `/agent-integration status` — Quick check what's configured
- `/agent-integration test` — Verify data pulls working
- `/agent-integration codes all` — Output all 4 pixel codes for copy/paste
- `/agent-integration codes meta` — Just Meta Pixel snippets
- `/agent-integration codes tiktok` — Just TikTok Pixel snippets
- `/agent-integration codes ga4` — Just GA4 snippets
- `/agent-integration codes clarity` — Just Clarity snippets
- `/agent-integration event purchase meta` — Generate Meta Purchase event code
- `/agent-integration event view_item all` — Generate view_item code for all 4 platforms
- `/agent-integration rotate` — Reminder to rotate tokens (every 90 days)

## Tips
- Run `/agent-integration setup` BEFORE any `/agent-fb-ads`, `/agent-tiktok-ads`, `/agent-ga4`, `/agent-clarity` command
- TikTok Marketing API approval takes 5-10 business days — start early
- Store tokens in Apps Script Properties or .env — never in chat or git
- Validate E2E with 10k VND test transaction before launching real ads
- Re-check integration weekly (some tokens expire)
- Use `/agent-integration status` anytime to see what's configured
- `/agent-integration codes [platform]` — anh paste codes ngay vào landing page khi cần
- Em sẽ hỏi anh ID cụ thể (GA4 Measurement ID, Pixel IDs, etc.) rồi customize code cho anh
- Server-side tracking (Conversions API) recommended khi spend > 30M VND/tháng — em có code sẵn cho Apps Script

## ✅ Next Step

After integration check passes:
1. **`/agent-ga4`** — Setup GA4 dashboard + mark conversions
2. **`/agent-tracking-audit`** — Quarterly audit để catch drift
3. **`/agent-clarity`** — Verify Clarity recording sessions correctly
4. **`/agent-fb-ads`** — Launch ads (CAPI sẵn sàng cho iOS 14.5+)

→ **Full workflow chain**: `/tracking events` → **`/agent-integration`** → `/agent-ga4` → `/agent-tracking-audit` → `/agent-fb-ads`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-integration` là **gate command** — verify ALL tracking + API setup hoàn chỉnh trước khi Ads Agent có thể analyze real data. Without integration check pass, Ads Agent chỉ có generic advice, không phải data-driven.

4-stage gate check:
- **Stage 1: Tracking installed** — 4 pixels trong `<head>` của all pages
- **Stage 2: Tracking validated** — E2E test confirms events fire đúng
- **Stage 3: Integration configured** — API tokens + Chrome ext setup
- **Stage 4: Data access verified** — can pull data từ FB / TikTok / GA4 / Clarity

Block analysis until all 4 stages pass.

### ⏱️ Thời gian

**2 hours active** + 5-10 days wait (TikTok API approval)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- BEFORE any `/agent-fb-ads`, `/agent-tiktok-ads`, `/agent-ga4`, `/agent-clarity` lần đầu
- Quarterly check để catch drift
- Sau khi rotate tokens (every 90 days)
- Onboarding team mới — verify setup correct

❌ **KHÔNG dùng khi:**
- Đã pass tuần này rồi (chỉ chạy `/agent-integration status` để check nhanh)
- Trong middle của debug cụ thể (dùng `/agent-integration test`)

### 🚀 Step-by-step walkthrough

**Bước 1: Run full check lần đầu**

```
/agent-integration setup
```

Agent guide qua flow 2-hour:

**Stage 1: Tracking pixels (30 phút)**
```
[A] Cài Meta Pixel
- Vào Events Manager → Get Pixel ID
- Copy code → paste vô landing/<head>

[B] Cài GA4
- Admin → Data Streams → Get Measurement ID (G-XXX)
- Copy code → paste

[C] Cài TikTok Pixel
- Ads Manager → Events → Get Pixel ID
- Copy code

[D] Cài Clarity
- clarity.microsoft.com → Get Project ID
- Copy code

→ Run /agent-tracking-codes để inject auto
```

**Stage 2: Validate E2E (30 phút)**
```
Test transaction 10K VND:
1. Mở landing page incognito
2. Click "Mua ngay" → fire add_to_cart
3. Vô checkout → fire initiate_checkout
4. Pay 10K test VND
5. Verify thank-you page → fire purchase

Check 4 helpers:
- Meta Pixel Helper: 5 events fired
- GA4 DebugView: 5 events captured
- TikTok Pixel Helper: 5 events
- Clarity Live: session recorded

Verify Meta Events Manager + GA4 + TikTok Events Manager:
- All 3 show Purchase với value=10000 VND
```

**Stage 3: API tokens (60 phút active + 5-10 days TikTok wait)**
```
[A] Meta Marketing API token
- developers.facebook.com → My Apps
- Create system user → grant Marketing API
- Generate long-lived token

[B] TikTok Marketing API
- ads.tiktok.com/marketing_api/
- Create app → submit for review
- ⏳ Wait 5-10 business days

[C] GA4 Data API
- Service account in GCP
- Grant Viewer access to GA4 property

[D] Chrome extension (Clarity Live)
- Install Microsoft Clarity Chrome ext

Store tokens trong Apps Script Properties hoặc .env
```

**Stage 4: Test data pull**
```
/agent-integration test

Agent test pull từ each platform:
✅ Meta: Last 7 days spend pulled
✅ TikTok: Pending approval, retry sau
✅ GA4: Last 7 days sessions pulled
✅ Clarity: Session recordings accessible
```

**Bước 2: Check status anytime**

```
/agent-integration status
```

Quick output:
```
INTEGRATION STATUS — 22/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Stage 1: Tracking installed ✅
Stage 2: Validated E2E ✅
Stage 3: API configured ✅ (3/4 — TikTok pending)
Stage 4: Data access ⚠️ (TikTok blocked)

Ready cho:
- /agent-fb-ads ✅
- /agent-ga4 ✅
- /agent-clarity ✅
- /agent-tiktok-ads ❌ (đợi approval)

Token rotation due: 22/08/2026 (3 months)
```

**Bước 3: Output codes ready-to-paste**

```
/agent-integration codes meta
```

Agent output Meta Pixel snippets với anh chị's IDs filled in — copy paste ngay vô landing.

### 💡 Real-world example

```
Anh chị: /agent-integration setup

🤖 Ads Agent: Em guide setup full integration. Em chia 4 stages, 
   tổng 2 hours active work + 5-10 days TikTok approval wait.
   
   Anh chị có đủ thời gian dedicated 2 hours không? Em recommend
   ngồi 1 lần làm hết, không break.

Anh chị: Có — em ngồi 2 tiếng giờ

🤖 Ads Agent: Perfect. Stage 1: Install 4 pixels.
   
   Anh chị mở Chrome → vào Events Manager (FB Business)...
   [step-by-step guide]
   
   Khi xong, paste 4 IDs cho em:
   - Meta Pixel ID:
   - GA4 Measurement ID:
   - TikTok Pixel ID:
   - Clarity Project ID:

Anh chị: [paste 4 IDs]

🤖 Ads Agent: ✅ Stage 1 done. Em chạy /agent-tracking-codes auto inject.
   
   Bây giờ Stage 2: E2E test với 10K VND transaction.
   Anh chị có SePay setup chưa? Tạo invoice 10K, anh chị scan QR pay 10K,
   verify thank-you page → fire Purchase event với value=10000.
   ...
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip `/agent-integration check` trước /agent-fb-ads | Ads Agent give generic advice, không actionable | LUÔN run `/agent-integration check` trước first /agent-fb-ads |
| Không validate E2E (skip Stage 2) | Pixel cài nhưng không fire — không biết | E2E test 10K transaction mandatory |
| Store API tokens trong chat hoặc git | Token leak, account hijack risk | Apps Script Properties hoặc `.env`, never plaintext |
| Skip token rotation | Token expire → ads optimize bị block | Schedule reminder mỗi 90 ngày |
| TikTok pending approval → skip TikTok entirely | Miss platform có 30-50% Gen Z audience | Submit API request EARLY (week 1) — không đợi cần mới apply |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Stage 1 fail (pixel không cài) | Re-run `/agent-tracking-codes` |
| Stage 2 fail (E2E broken) | Debug từng platform — check 4 helpers riêng |
| Meta token expire | Generate new long-lived token, update vô properties |
| TikTok API pending > 14 days | Email TikTok support, provide use case |
| GA4 Data API permission denied | Re-grant Service Account access trong GA4 Admin |

### 🎓 Pro tips

- **Submit TikTok API early** — week 1 of project, không đợi cần mới apply (lose 1-2 weeks)
- **Setup CAPI server-side** khi spend > 30M VND/tháng — iOS 14.5+ mất 30-40% events without
- **Run `/agent-integration check` weekly** — quick health check, catch silent failures
- **Tokens rotate quarterly** — schedule trong calendar, không skip
- **`/agent-integration codes [platform]`** output ready-to-paste codes — save time copy/paste

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-codes`** | Cài 4 pixels (Stage 1) |
| **`/agent-tracking-event`** | Add specific events sau pixels ready |
| **`/agent-ga4`** | Configure GA4 conversions sau Stage 4 pass |
| **`/agent-tracking-audit`** | Quarterly audit catch drift |
| **`/agent-fb-ads`** | LAUNCH ads sau /agent-integration check ✅ green |

### 📐 Workflow integration

```
Project Setup Phase (Week 1-2):
  /agent-landing-page (build HTML)
       ↓
  /agent-deploy (Vercel)
       ↓
  /agent-integration setup  ← anh chị đang ở đây (2 hours active)
       ↓
  /agent-tracking-codes (Stage 1)
       ↓
  E2E test 10K VND (Stage 2)
       ↓
  Apply API tokens — ⏳ TikTok approval 5-10 days
       ↓
  /agent-integration test (Stage 4)
       ↓
  /agent-integration check (final gate)
       ↓
  GREEN LIGHT cho:
  - /agent-fb-ads
  - /agent-tiktok-ads
  - /agent-ga4
  - /agent-clarity
```
