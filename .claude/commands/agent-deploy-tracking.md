---
description: 🏷️ Chuẩn hóa event naming + parameters
argument-hint: [preview / production]
---
Safely deploy HTML tracking changes. Always runs pre-flight checks and post-deploy verification.

<args>$ARGUMENTS</args>

## Actions
- `preview` — Deploy to Vercel preview URL (test before prod)
- `production` — Deploy to production (after preview verified)
- `rollback` — Emergency rollback to previous deploy

## Process
1. Activate Tracking Agent (validate changes)
2. Hand off to Deploy Agent (Vercel CLI)
3. Pre-flight checks:
   - Files actually changed?
   - HTML syntax valid?
   - All 4 pixel IDs present?
   - No TODOs/FIXMEs?
4. Show diff to user
5. Deploy (after approval)
6. Post-deploy verification:
   - Site loads (200 status)?
   - Pixel Helper green on each page?
   - GA Debugger captures events?
   - Clarity Live shows session?
7. Report deploy status + URL

## Examples
- `/agent-tracking-codes preview` — Test on preview URL first
- `/agent-tracking-codes production` — Push to live site
- `/agent-tracking-codes rollback` — Emergency revert

## Tips
- ALWAYS preview before production
- Test pixel firing on preview URL with incognito browser
- Verify with all 4 helpers (Meta Pixel, TikTok Pixel, GA Debugger, Clarity Live)
- Wait 5 min for CDN propagation
- Reconcile data with SePay 24h after deploy

## ✅ Next Step

After deploying tracking codes:
1. **`/tracking events`** — Define 5-step funnel events (view_item → purchase)
2. **`/agent-integration`** — Verify 4 pixels fire đúng + setup Conversion API
3. **`/agent-ga4`** — Setup GA4 conversion events + audience

→ **Full workflow chain**: `/agent-deploy` → **`/tracking codes`** → `/tracking events` → `/agent-integration` → `/agent-ga4` → `/agent-tracking-audit`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-tracking-codes` giúp anh chị **cài 4 pixel codes** (Meta Pixel + GA4 + TikTok Pixel + Microsoft Clarity) vô HTML landing page — base layer của toàn bộ tracking infrastructure. Không có 4 pixels → tất cả ads optimization sau đó là blind.

Tracking Agent sẽ:
- **Inject 4 pixel snippets** vô `<head>` của HTML files
- **Configure ID** đúng (Pixel ID, Measurement ID, Tag ID, Project ID)
- **Validate syntax** trước khi save
- **Generate ready-to-deploy** files
- **Document IDs** trong env hoặc config file

### ⏱️ Thời gian

**20-40 phút** lần đầu setup (sau đó chỉ cần update khi thay landing page)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Landing page mới deploy lần đầu
- Anh chị đã có 4 IDs (xem `/agent-integration setup` để lấy IDs)
- Trước khi launch ads ANY platform
- Add page mới vô site existing (thank-you page, checkout)

❌ **KHÔNG dùng khi:**
- Chưa có pixel IDs (chạy `/agent-integration setup` trước)
- Landing page chưa build (chạy `/agent-landing-page` trước)
- Đã có pixel cài rồi → dùng `/agent-tracking-audit` để verify

### 🚀 Step-by-step walkthrough

**Bước 1: Có sẵn 4 IDs**

Anh chị cần collect trước:
- **Meta Pixel ID**: từ Events Manager (số 15-16 digits)
- **GA4 Measurement ID**: từ GA4 Admin → Data Streams (format G-XXXXXXX)
- **TikTok Pixel ID**: từ TikTok Ads Manager → Events
- **Clarity Project ID**: từ clarity.microsoft.com

Save vô `.env` hoặc note file.

**Bước 2: Chỉ định landing page**

```
/agent-tracking-codes
```

Agent sẽ hỏi:
- Path đến HTML files cần update (vd: `landing/index.html`)
- 4 IDs (paste từng cái)
- Cần Conversion API setup không (recommend cho spend > 30M/tháng)

**Bước 3: Agent generate code + preview diff**

Output preview:
```
PREVIEW CHANGES — landing/index.html

ADDING TO <head>:

<!-- Meta Pixel -->
<script>
  !function(f,b,e,v,n,t,s)...
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>

<!-- GA4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX', {
    'currency': 'VND'
  });
</script>

<!-- TikTok Pixel -->
<script>
  !function (w, d, t)...
  ttq.load('YOUR_PIXEL_ID');
  ttq.page();
</script>

<!-- Microsoft Clarity -->
<script type="text/javascript">
  (function(c,l,a,r,i,t,y){...})(window,document,"clarity","script","YOUR_PROJECT_ID");
</script>

DIFF: +4 scripts in <head>, no other changes
APPROVE? [Y/N]
```

**Bước 4: Approve → agent edit files**

```
Files updated:
- landing/index.html
- landing/thank-you.html
- landing/checkout.html (nếu có)

Pre-flight checks:
- HTML syntax valid
- All 4 pixel IDs present
- No TODO/FIXME
- Scripts in correct order
```

**Bước 5: Test local trước deploy**

```bash
# Open file local
open landing/index.html
```

Verify 4 helpers trong Chrome:
- Meta Pixel Helper extension → green
- GA Debugger extension → events fire
- TikTok Pixel Helper → green
- Clarity Live tab → session recording

**Bước 6: Deploy**

```
/agent-tracking-codes preview
```

Test preview URL → verify lại 4 helpers → `/agent-tracking-codes production`.

### 💡 Real-world example

```
Anh chị: /agent-tracking-codes

Tracking Agent: Em cài 4 pixels vô landing page. Em cần:
   1. Path HTML file (vd: landing/index.html)?
   2. Meta Pixel ID?
   3. GA4 Measurement ID?
   4. TikTok Pixel ID?
   5. Clarity Project ID?
   6. Setup Conversion API server-side không? (recommend nếu spend > 30M/tháng)

Anh chị:
   1. landing/index.html
   2. 123456789012345
   3. G-ABC1234567
   4. CXY7Z890ABCDEFGH
   5. abc1d2e3f4
   6. Yes — đang spend 50M/tháng, cần CAPI

Tracking Agent: Em generate code với 4 pixels + Conversion API.
   Output:
   - 4 pixel scripts trong <head>
   - 1 server-side CAPI handler (Apps Script template)
   - 1 trackEvent() shared function
   
   PREVIEW DIFF — landing/index.html
   [show diff]
   
   APPROVE? Em sẽ save file + deploy preview.

Anh chị: Y

Tracking Agent: Saved + preview deployed.
   Preview URL: https://ai-agent-kit-preview-abc.vercel.app
   
   Test ngay 4 helpers:
   1. Meta Pixel Helper: https://preview-url → should show 1 pixel
   2. TikTok Pixel Helper: should show pixel + PageView event
   3. GA Debugger: should capture page_view
   4. Clarity Live: vào clarity.microsoft.com → live session
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Paste sai Pixel ID (thiếu digit) | Pixel fire nhưng không attribute đúng account | Copy/paste từ source, không type tay |
| Cài 2 lần GA4 trên cùng page | Double-counting events, sai data | Run `/agent-tracking-audit pixels` trước cài mới |
| Quên thank-you page tracking | Không track Purchase event | Cài 4 pixels trên ALL pages, không chỉ landing |
| Skip CAPI khi spend cao | iOS 14.5+ mất 30-40% events | Setup CAPI từ đầu nếu plan spend > 30M/tháng |
| Cài xong không test 4 helpers | Pixel có thể không fire, không biết | MANDATORY: 4 helpers green trước deploy production |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Meta Pixel Helper red (not detected) | Check script trong `<head>`, không phải `<body>` |
| GA Debugger không thấy events | Verify Measurement ID đúng format `G-XXXXXXX` |
| TikTok pixel fire nhưng không show trong Events Manager | Đợi 5-10 phút, TikTok lag |
| Clarity không record session | Verify Project ID + accept cookies trên page |

### 🎓 Pro tips

- **Save 4 IDs vô `.env`** từ ngày 1 — version control friendly
- **Setup CAPI từ đầu** nếu plan ads serious — sau add sẽ phải re-deploy + reconcile data
- **Test bằng incognito** — extension/cookies không interfere
- **Document IDs vô README** của project — onboarding team mới dễ
- **Run `/agent-tracking-audit pixels` quarterly** — catch drift (vd: ai đó remove pixel by accident)

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-event add`** | Add specific events (view_item, add_to_cart, purchase) |
| **`/agent-integration check`** | Verify 4 pixels + CAPI fire đúng |
| **`/agent-ga4`** | Configure GA4 conversion events |
| **`/agent-tracking-codes`** | Deploy changes lên Vercel preview/production |
| **`/agent-tracking-audit pixels`** | Quarterly audit catch drift |

### 📐 Workflow integration

```
Tracking Setup (lần đầu):
  /agent-landing-page (build HTML)
       ↓
  /agent-deploy (Vercel)
       ↓
  /agent-integration setup (collect 4 IDs)
       ↓
  /agent-tracking-codes  ← anh chị đang ở đây
       ↓
  /agent-tracking-codes preview
       ↓
  Verify 4 helpers green
       ↓
  /agent-tracking-event add view_item
       ↓
  /agent-tracking-event add purchase
       ↓
  /agent-integration check (final gate)
       ↓
  /agent-ga4 (conversion events)
       ↓
  Ready cho /agent-fb-ads + /agent-tiktok-ads
```
