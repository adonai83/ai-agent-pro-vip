# Tracking Installation Guide — All 4 Platforms

Install GA4 + Clarity + FB Pixel + TikTok Pixel on your site. Total time: 1-2 hours.

## Pre-requisites

- Website / landing page deployed (HTML access)
- For FB Pixel: Facebook Business Manager account
- For TikTok: TikTok Business / Ads Manager account
- For GA4: Google account
- For Clarity: Microsoft account

## Universal Implementation Approach

All 4 platforms use JavaScript snippets in `<head>` of every page.

Best practices for ALL trackers:
1. Place snippet in `<head>` (BEFORE `</head>`)
2. Load async (don't block page render)
3. Test in incognito mode (avoid your own visits skewing data)
4. Use Google Tag Manager (GTM) for centralized management (optional, more complex)

---

## 1. GA4 Installation (15 min)

### Step 1: Create GA4 Property
- Visit https://agent-analytics.google.com
- Admin → Create Property
- Name: "AI Agent Kit Pro - Production"
- Time zone: **Asia/Ho_Chi_Minh** (critical for VN)
- Currency: **VND**
- Industry: Online education / Marketing
- Click "Next" → set up web data stream

### Step 2: Get Measurement ID
- After property creation → Data Streams → Web
- Click your stream → copy "Measurement ID" (looks like `G-XXXXXXXXXX`)

### Step 3: Install Tracking Code
Paste this in `<head>` of EVERY page:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX', {
    'currency': 'VND',
    'send_page_view': true
  });
</script>
```

Replace `G-XXXXXXXXXX` with your real Measurement ID.

### Step 4: Enable Enhanced Measurement
- Admin → Data Streams → Web → click stream
- Enhanced Measurement → toggle ON
- Enable all events (scrolls, outbound clicks, file downloads, etc.)

### Step 5: Add Custom Events for Funnel

Place these event triggers on relevant pages:

**Sales page view** (on /agent-sales-page):
```html
<script>
  gtag('event', 'view_item', {
    'currency': 'VND',
    'value': 699000,
    'items': [{
      'item_id': 'aakp-001',
      'item_name': 'AI Agent Kit Pro'
    }]
  });
</script>
```

**Begin checkout** (on Buy button click):
```html
<button onclick="
  gtag('event', 'begin_checkout', {
    'currency': 'VND',
    'value': 699000,
    'items': [{'item_id': 'aakp-001', 'item_name': 'AI Agent Kit Pro'}]
  });
">Nhận Kit Ngay</button>
```

**Purchase** (on thank-you page, after SePay confirms):
```html
<!-- On /thank-you?tx=TRANSACTION_ID -->
<script>
  const params = new URLSearchParams(window.location.search);
  const txId = params.get('tx');
  if (txId) {
    gtag('event', 'purchase', {
      'transaction_id': txId,
      'currency': 'VND',
      'value': 699000,
      'items': [{'item_id': 'aakp-001', 'item_name': 'AI Agent Kit Pro'}]
    });
  }
</script>
```

### Step 6: Mark as Conversions
- Admin → Events
- After events fire at least once, toggle "Mark as conversion" for:
  - purchase
  - begin_checkout
  - generate_lead (if using lead magnet)

---

## 2. Microsoft Clarity Installation (5 min)

### Step 1: Create Project
- Visit https://agent-clarity.microsoft.com
- Sign in with Microsoft account
- "+ New project"
- Name: "AI Agent Kit Pro"
- URL: https://your-domain.com
- Click "Create"

### Step 2: Get Project ID
After creation, you'll see:
```
Your Project ID: abc12345xy
```

### Step 3: Install Tracking Code
Paste in `<head>` of every page:

```html
<!-- Microsoft Clarity -->
<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "YOUR_PROJECT_ID");
</script>
```

Replace `YOUR_PROJECT_ID` with your real ID.

### Step 4: Configure Privacy (CRITICAL)
- Dashboard → Settings → Masking
- Add CSS selectors for sensitive fields:
  - `input[type="password"]` (auto-masked)
  - `.payment-input`, `.customer-info input`
- Settings → Recording → ensure "Mask sensitive data" is ON

### Step 5: Verify
- Visit your site in incognito
- Wait 2-5 minutes
- Clarity dashboard → "Live" tab → should see session

---

## 3. Facebook Pixel Installation (15 min)

### Step 1: Create Pixel
- Visit https://business.facebook.com
- Events Manager → Connect a data source → Web
- Choose "Meta Pixel" → Next
- Name: "AI Agent Kit Pro Pixel"
- URL: https://your-domain.com
- Click "Continue"

### Step 2: Get Pixel ID
After creation, copy Pixel ID (looks like 1234567890123456 — 15-16 digits).

### Step 3: Install Base Code
Paste in `<head>` of every page:

```html
<!-- Meta Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
```

Replace `YOUR_PIXEL_ID` (twice).

### Step 4: Add Event Tracking

**ViewContent** (sales page):
```html
<script>
  fbq('track', 'ViewContent', {
    content_ids: ['aakp-001'],
    content_name: 'AI Agent Kit Pro',
    content_type: 'product',
    value: 699000,
    currency: 'VND'
  });
</script>
```

**InitiateCheckout** (Buy button):
```html
<button onclick="
  fbq('track', 'InitiateCheckout', {
    content_ids: ['aakp-001'],
    value: 699000,
    currency: 'VND'
  });
">Nhận Kit Ngay</button>
```

**Purchase** (thank-you page):
```html
<script>
  const params = new URLSearchParams(window.location.search);
  const txId = params.get('tx');
  if (txId) {
    fbq('track', 'Purchase', {
      content_ids: ['aakp-001'],
      value: 699000,
      currency: 'VND',
      content_type: 'product'
    });
  }
</script>
```

### Step 5: Verify with Pixel Helper
- Install Chrome extension "Meta Pixel Helper"
- Visit your site
- Helper icon should show green with events listed

---

## 4. TikTok Pixel Installation (15 min)

### Step 1: Create Pixel
- Visit https://ads.tiktok.com
- Assets → Events → Web Events
- Set up Web Events → Manually set up Pixel
- Name: "AI Agent Kit Pro TikTok Pixel"
- Continue

### Step 2: Get Pixel ID
Copy Pixel ID (looks like `CXXXXXXXXXXXXXX` — letters + numbers).

### Step 3: Install Base Code
Paste in `<head>`:

```html
<!-- TikTok Pixel Code -->
<script>
!function (w, d, t) {
  w.TiktokAnalyticsObject=t;
  var ttq=w[t]=w[t]||[];
  ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];
  ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
  for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);
  ttq.instance=function(t){
    for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);
    return e
  };
  ttq.load=function(e,n){
    var r="https://agent-analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;
    ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};
    var i=document.createElement("script");
    i.type="text/javascript",i.async=!0,i.src=r+"?sdkid="+e+"&lib="+t;
    var a=document.getElementsByTagName("script")[0];
    a.parentNode.insertBefore(i,a)
  };
  ttq.load('YOUR_PIXEL_ID');
  ttq.page();
}(window, document, 'ttq');
</script>
<!-- End TikTok Pixel Code -->
```

Replace `YOUR_PIXEL_ID`.

### Step 4: Add Event Tracking

**ViewContent** (sales page):
```html
<script>
  ttq.track('ViewContent', {
    contents: [{
      content_id: 'aakp-001',
      content_type: 'product',
      content_name: 'AI Agent Kit Pro'
    }],
    value: 699000,
    currency: 'VND'
  });
</script>
```

**InitiateCheckout**:
```html
<button onclick="
  ttq.track('InitiateCheckout', {
    contents: [{content_id: 'aakp-001', content_type: 'product'}],
    value: 699000,
    currency: 'VND'
  });
">Nhận Kit Ngay</button>
```

**CompletePayment** (thank-you):
```html
<script>
  const params = new URLSearchParams(window.location.search);
  const txId = params.get('tx');
  if (txId) {
    ttq.track('CompletePayment', {
      contents: [{content_id: 'aakp-001', content_type: 'product'}],
      value: 699000,
      currency: 'VND'
    });
  }
</script>
```

### Step 5: Verify
- TikTok Ads Manager → Events Manager → Test Events
- Visit your site → trigger events
- Should appear within 5 minutes

---

## Combined Installation (All 4 in One File)

If you want all 4 pixels in one block (recommended for cleaner code):

```html
<head>
  <!-- =============================================
       TRACKING PIXELS - DO NOT REMOVE
       AI Agent Kit Pro v1.0
       Last updated: 2026-XX-XX
       ============================================= -->

  <!-- 1. Google GA4 -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX', {currency: 'VND'});
  </script>

  <!-- 2. Microsoft Clarity -->
  <script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "CLARITY_PROJECT_ID");
  </script>

  <!-- 3. Meta (Facebook) Pixel -->
  <script>
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', 'FB_PIXEL_ID');
    fbq('track', 'PageView');
  </script>

  <!-- 4. TikTok Pixel -->
  <script>
    !function (w, d, t) {
      w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var r="https://agent-analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var i=document.createElement("script");i.type="text/javascript",i.async=!0,i.src=r+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(i,a)};
      ttq.load('TIKTOK_PIXEL_ID');
      ttq.page();
    }(window, document, 'ttq');
  </script>
</head>
```

Replace placeholders:
- `G-XXXXXXXXXX` → your GA4 Measurement ID
- `CLARITY_PROJECT_ID` → your Clarity Project ID
- `FB_PIXEL_ID` → your Facebook Pixel ID
- `TIKTOK_PIXEL_ID` → your TikTok Pixel ID

---

## Page-by-Page Event Mapping

| Page | Events to Fire |
|------|----------------|
| Landing page | page_view (auto on all platforms) |
| Sales page | ViewContent (FB), view_item (GA4), ViewContent (TikTok) |
| Lead magnet thank-you | Lead (FB), generate_lead (GA4), Lead (TikTok) |
| Checkout page | InitiateCheckout (FB), begin_checkout (GA4), InitiateCheckout (TikTok) |
| Thank-you page | Purchase (FB), purchase (GA4), CompletePayment (TikTok) |

---

## Common Installation Mistakes

### Mistake 1: Wrong placement
- Snippet in `<body>` instead of `<head>`
- Some events fire before snippet loads
- FIX: Always in `<head>`

### Mistake 2: Multiple pixels with wrong IDs
- Using FB Pixel ID for TikTok (or vice versa)
- Common copy-paste error
- FIX: Triple-check IDs in each snippet

### Mistake 3: Missing event parameters
- Firing 'Purchase' without value/currency
- Hard to track ROAS without values
- FIX: Always include value + currency for commerce events

### Mistake 4: Not testing each event
- Installing but never firing test event
- Find out 30 days later tracking broken
- FIX: Trigger each event manually after install

### Mistake 5: Wrong currency
- Using USD when business is VND
- Wrong revenue calculations
- FIX: Always set currency: 'VND'

### Mistake 6: Multiple installations
- Pixel snippet pasted twice
- Events fire 2x, doubled data
- FIX: View page source, search for snippet — only ONE per page

### Mistake 7: Not handling SPAs
- Single-page apps need manual page_view triggers on route change
- Otherwise only first page tracked
- FIX: Hook into router events, fire page_view manually

---

## Cookie Consent (VN Decree 13/2023 Compliance)

For VN compliance, add cookie consent before loading non-essential trackers:

```html
<script>
// Default: consent denied
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}

gtag('consent', 'default', {
  'ad_storage': 'denied',
  'analytics_storage': 'denied'
});

// Show banner
function showConsentBanner() {
  document.getElementById('cookie-banner').style.display = 'block';
}

function acceptCookies() {
  gtag('consent', 'update', {
    'ad_storage': 'granted',
    'analytics_storage': 'granted'
  });
  document.getElementById('cookie-banner').style.display = 'none';
  localStorage.setItem('cookies_accepted', 'true');
}

function declineCookies() {
  document.getElementById('cookie-banner').style.display = 'none';
  localStorage.setItem('cookies_accepted', 'false');
}

// On page load
if (!localStorage.getItem('cookies_accepted')) {
  showConsentBanner();
} else if (localStorage.getItem('cookies_accepted') === 'true') {
  acceptCookies();
}
</script>

<div id="cookie-banner" style="display:none; position:fixed; bottom:0; left:0; right:0; background:#1F2937; color:white; padding:20px; z-index:9999;">
  <p>Website này dùng cookies để cải thiện trải nghiệm.</p>
  <button onclick="acceptCookies()">Đồng ý</button>
  <button onclick="declineCookies()">Từ chối</button>
</div>
```

---

## Time Estimate

- **GA4**: 15 min
- **Clarity**: 5 min
- **FB Pixel**: 15 min
- **TikTok Pixel**: 15 min
- **Event tracking (4 platforms)**: 30 min
- **Testing**: 30 min

**Total**: 1-2 hours for clean installation

## Next Step

After installation → `tracking-validation-checklist.md` (verify each tracker is capturing data)
