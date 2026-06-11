# Pixel Codes Library — Ready-to-Copy Snippets

Every tracking pixel snippet you'll need. Copy, replace placeholders, paste in `<head>`.

## How to Use This Library

1. Find the snippet for your platform
2. Replace `YOUR_*_ID` placeholders with actual IDs
3. Paste in `<head>` section of every page
4. Test with platform-specific validator (Pixel Helper, GA Debugger, etc.)

## Placeholders Reference

| Placeholder | Where to find | Format |
|-------------|---------------|--------|
| `YOUR_GA4_MEASUREMENT_ID` | GA4 → Data Streams → Web | `G-XXXXXXXXXX` |
| `YOUR_CLARITY_PROJECT_ID` | Clarity → Settings → Project Settings | `xxxxxxxxxx` (10 chars) |
| `YOUR_META_PIXEL_ID` | Events Manager → Pixels | 15-16 digit number |
| `YOUR_TIKTOK_PIXEL_ID` | TikTok Ads → Assets → Events → Pixels | `CXXXXXXX...` |
| `YOUR_GTM_CONTAINER_ID` | GTM → Container Settings | `GTM-XXXXXXX` |

---

# 1️⃣ META (FACEBOOK) PIXEL

## 1.1 Base Pixel Code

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
fbq('init', 'YOUR_META_PIXEL_ID');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=YOUR_META_PIXEL_ID&ev=PageView&noscript=1"
/></noscript>
<!-- End Meta Pixel Code -->
```

## 1.2 Standard Events

### ViewContent (sales page view)
```html
<script>
fbq('track', 'ViewContent', {
  content_ids: ['aakp-001'],
  content_name: 'AI Agent Kit Pro',
  content_type: 'product',
  content_category: 'Digital Product',
  value: 699000,
  currency: 'VND'
});
</script>
```

### AddToCart (when user adds order bump)
```html
<script>
fbq('track', 'AddToCart', {
  content_ids: ['bump-1'],
  content_name: '100 Ad Creative Templates',
  content_type: 'product',
  value: 199000,
  currency: 'VND'
});
</script>
```

### InitiateCheckout (Buy button click)
```html
<button onclick="trackInitiateCheckout()">Nhận Kit Ngay</button>
<script>
function trackInitiateCheckout() {
  fbq('track', 'InitiateCheckout', {
    content_ids: ['aakp-001'],
    content_type: 'product',
    value: 699000,
    currency: 'VND',
    num_items: 1
  });
}
</script>
```

### Purchase (on thank-you page)
```html
<!-- On /thank-you?tx=TRANSACTION_ID -->
<script>
const params = new URLSearchParams(window.location.search);
const txId = params.get('tx');
const amount = parseInt(params.get('amount')) || 699000;

if (txId) {
  fbq('track', 'Purchase', {
    content_ids: ['aakp-001'],
    content_type: 'product',
    content_name: 'AI Agent Kit Pro',
    value: amount,
    currency: 'VND',
    order_id: txId
  });
}
</script>
```

### Lead (lead magnet download)
```html
<script>
function trackLead() {
  fbq('track', 'Lead', {
    content_name: '7 AI Agent Roadmap PDF',
    content_category: 'Free Resource',
    value: 0,
    currency: 'VND'
  });
}
</script>
```

### CompleteRegistration (account signup)
```html
<script>
fbq('track', 'CompleteRegistration', {
  content_name: 'Free Account',
  status: 'completed',
  value: 0,
  currency: 'VND'
});
</script>
```

## 1.3 Custom Events

For events not in standard list:

```html
<script>
fbq('trackCustom', 'WatchedFounderVideo', {
  video_title: 'AI Agent Kit Pro Walkthrough',
  watch_percentage: 75
});

fbq('trackCustom', 'ScrolledToPricing', {
  page: '/agent-sales-page'
});

fbq('trackCustom', 'ClickedTelegramSupport', {
  source: 'sales-page-footer'
});
</script>
```

## 1.4 Meta Conversions API (Server-Side, Advanced)

For more accurate tracking (bypasses ad blockers). Server-side from your backend:

```javascript
// Node.js / Vercel Function example
import bizSdk from 'facebook-nodejs-business-sdk';
const { ServerEvent, EventRequest, UserData, CustomData } = bizSdk.ServerEvent;

bizSdk.FacebookAdsApi.init('YOUR_META_ACCESS_TOKEN');

const userData = (new UserData())
  .setEmails(['hashed_email_here'])  // Hash with SHA-256
  .setPhones(['hashed_phone_here'])
  .setClientIpAddress(req.ip)
  .setClientUserAgent(req.headers['user-agent']);

const customData = (new CustomData())
  .setCurrency('VND')
  .setValue(699000)
  .setContentIds(['aakp-001'])
  .setContentType('product');

const serverEvent = (new ServerEvent())
  .setEventName('Purchase')
  .setEventTime(Math.floor(Date.now() / 1000))
  .setUserData(userData)
  .setCustomData(customData)
  .setActionSource('website');

const eventRequest = (new EventRequest('YOUR_PIXEL_ID', [serverEvent]));
eventRequest.execute().then(
  response => console.log('Sent:', response),
  error => console.error('Error:', error)
);
```

### Apps Script version (simpler for VN solopreneur)

```javascript
function sendMetaConversionAPI(eventName, eventData) {
  const PIXEL_ID = PropertiesService.getScriptProperties().getProperty('META_PIXEL_ID');
  const ACCESS_TOKEN = PropertiesService.getScriptProperties().getProperty('META_CAPI_TOKEN');

  const payload = {
    data: [{
      event_name: eventName,
      event_time: Math.floor(Date.now() / 1000),
      action_source: 'website',
      user_data: {
        em: [hashSHA256(eventData.email)],
        ph: [hashSHA256(eventData.phone)]
      },
      custom_data: {
        currency: 'VND',
        value: eventData.value,
        content_ids: eventData.contentIds,
        content_type: 'product'
      }
    }]
  };

  const url = `https://graph.facebook.com/v18.0/${PIXEL_ID}/events?access_token=${ACCESS_TOKEN}`;
  UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload)
  });
}

function hashSHA256(input) {
  if (!input) return '';
  const normalized = input.toLowerCase().trim();
  const bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, normalized);
  return bytes.map(b => ('0' + (b < 0 ? b + 256 : b).toString(16)).slice(-2)).join('');
}

// Trigger from SePay webhook
function onPaymentSuccess(order) {
  sendMetaConversionAPI('Purchase', {
    email: order.customerEmail,
    phone: order.customerPhone,
    value: order.amount,
    contentIds: ['aakp-001']
  });
}
```

---

# 2️⃣ TIKTOK PIXEL

## 2.1 Base Pixel Code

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
  ttq.load('YOUR_TIKTOK_PIXEL_ID');
  ttq.page();
}(window, document, 'ttq');
</script>
<!-- End TikTok Pixel Code -->
```

## 2.2 Standard Events

### ViewContent (sales page)
```html
<script>
ttq.track('ViewContent', {
  contents: [{
    content_id: 'aakp-001',
    content_type: 'product',
    content_name: 'AI Agent Kit Pro',
    content_category: 'Digital Product',
    price: 699000,
    quantity: 1
  }],
  value: 699000,
  currency: 'VND'
});
</script>
```

### AddToCart
```html
<script>
ttq.track('AddToCart', {
  contents: [{
    content_id: 'bump-1',
    content_type: 'product',
    content_name: '100 Ad Creative Templates',
    price: 199000,
    quantity: 1
  }],
  value: 199000,
  currency: 'VND'
});
</script>
```

### InitiateCheckout
```html
<button onclick="trackTikTokCheckout()">Nhận Kit Ngay</button>
<script>
function trackTikTokCheckout() {
  ttq.track('InitiateCheckout', {
    contents: [{
      content_id: 'aakp-001',
      content_type: 'product',
      content_name: 'AI Agent Kit Pro'
    }],
    value: 699000,
    currency: 'VND'
  });
}
</script>
```

### CompletePayment (Purchase)
```html
<script>
const params = new URLSearchParams(window.location.search);
const txId = params.get('tx');
const amount = parseInt(params.get('amount')) || 699000;

if (txId) {
  ttq.track('CompletePayment', {
    contents: [{
      content_id: 'aakp-001',
      content_type: 'product',
      content_name: 'AI Agent Kit Pro'
    }],
    value: amount,
    currency: 'VND',
    description: 'AI Agent Kit Pro Purchase'
  });
}
</script>
```

### SubmitForm (Lead)
```html
<script>
ttq.track('SubmitForm', {
  description: 'Lead magnet PDF download'
});
</script>
```

### ClickButton (custom interaction)
```html
<button onclick="ttq.track('ClickButton', {description: 'Founder Video Play'})">
  ▶️ Watch Founder Video
</button>
```

### Identify (for logged-in users)
```html
<script>
ttq.identify({
  email: 'sha256_hashed_email',
  phone_number: 'sha256_hashed_phone',
  external_id: 'sha256_hashed_user_id'
});
</script>
```

## 2.3 TikTok Events API (Server-Side)

Same as Meta Conversions API — more accurate, bypasses blockers.

```javascript
function sendTikTokEventsAPI(eventName, eventData) {
  const PIXEL_CODE = PropertiesService.getScriptProperties().getProperty('TIKTOK_PIXEL_ID');
  const ACCESS_TOKEN = PropertiesService.getScriptProperties().getProperty('TIKTOK_EVENTS_API_TOKEN');

  const payload = {
    pixel_code: PIXEL_CODE,
    event: eventName,
    event_id: 'evt_' + Date.now(),
    timestamp: new Date().toISOString(),
    context: {
      user: {
        email: hashSHA256(eventData.email),
        phone_number: hashSHA256(eventData.phone)
      },
      ip: eventData.ip,
      user_agent: eventData.userAgent
    },
    properties: {
      currency: 'VND',
      value: eventData.value,
      contents: [{
        content_id: 'aakp-001',
        content_type: 'product'
      }]
    }
  };

  UrlFetchApp.fetch('https://business-api.tiktok.com/open_api/v1.3/event/track/', {
    method: 'post',
    contentType: 'application/json',
    headers: {
      'Access-Token': ACCESS_TOKEN
    },
    payload: JSON.stringify(payload)
  });
}
```

---

# 3️⃣ GOOGLE ANALYTICS 4 (GA4)

## 3.1 Base GA4 Code (gtag.js)

Paste in `<head>`:

```html
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA4_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA4_MEASUREMENT_ID', {
    'currency': 'VND',
    'send_page_view': true,
    'page_path': window.location.pathname,
    'cookie_flags': 'SameSite=None;Secure'
  });
</script>
```

## 3.2 GA4 Standard Events

### view_item (sales page view)
```html
<script>
gtag('event', 'view_item', {
  currency: 'VND',
  value: 699000,
  items: [{
    item_id: 'aakp-001',
    item_name: 'AI Agent Kit Pro',
    item_category: 'Digital Product',
    item_brand: 'AI Agent Kit',
    price: 699000,
    quantity: 1
  }]
});
</script>
```

### add_to_cart
```html
<script>
gtag('event', 'add_to_cart', {
  currency: 'VND',
  value: 199000,
  items: [{
    item_id: 'bump-1',
    item_name: '100 Ad Creative Templates',
    price: 199000,
    quantity: 1
  }]
});
</script>
```

### begin_checkout
```html
<button onclick="trackGA4Checkout()">Nhận Kit Ngay</button>
<script>
function trackGA4Checkout() {
  gtag('event', 'begin_checkout', {
    currency: 'VND',
    value: 699000,
    items: [{
      item_id: 'aakp-001',
      item_name: 'AI Agent Kit Pro',
      price: 699000,
      quantity: 1
    }]
  });
}
</script>
```

### add_payment_info
```html
<script>
gtag('event', 'add_payment_info', {
  currency: 'VND',
  value: 699000,
  payment_type: 'VietQR',
  items: [{item_id: 'aakp-001', price: 699000, quantity: 1}]
});
</script>
```

### purchase (CRITICAL — on thank-you page)
```html
<!-- /thank-you?tx=TRANSACTION_ID&amount=699000 -->
<script>
const params = new URLSearchParams(window.location.search);
const txId = params.get('tx');
const amount = parseInt(params.get('amount')) || 699000;

if (txId) {
  gtag('event', 'purchase', {
    transaction_id: txId,
    currency: 'VND',
    value: amount,
    tax: 0,
    shipping: 0,
    items: [{
      item_id: 'aakp-001',
      item_name: 'AI Agent Kit Pro',
      item_category: 'Digital Product',
      price: amount,
      quantity: 1
    }]
  });
}
</script>
```

### generate_lead
```html
<script>
gtag('event', 'generate_lead', {
  currency: 'VND',
  value: 0,
  source: 'lead_magnet_pdf'
});
</script>
```

### sign_up
```html
<script>
gtag('event', 'sign_up', {
  method: 'email'
});
</script>
```

### Custom event
```html
<script>
gtag('event', 'founder_video_played', {
  video_title: 'AI Agent Kit Pro Walkthrough',
  watch_percentage: 75
});
</script>
```

## 3.3 GA4 + Set User Properties

For logged-in users:
```html
<script>
gtag('set', 'user_properties', {
  customer_tier: 'premium',
  signup_date: '2026-05-18'
});

gtag('config', 'YOUR_GA4_MEASUREMENT_ID', {
  user_id: 'unique_user_id_here'
});
</script>
```

## 3.4 GA4 Measurement Protocol (Server-Side)

For server-side events (when client-side blocked):

```javascript
function sendGA4MeasurementProtocol(eventName, eventParams) {
  const MEASUREMENT_ID = PropertiesService.getScriptProperties().getProperty('GA4_MEASUREMENT_ID');
  const API_SECRET = PropertiesService.getScriptProperties().getProperty('GA4_API_SECRET');

  const payload = {
    client_id: eventParams.clientId || generateClientId(),
    events: [{
      name: eventName,
      params: eventParams
    }]
  };

  const url = `https://www.google-analytics.com/mp/collect?measurement_id=${MEASUREMENT_ID}&api_secret=${API_SECRET}`;

  UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload)
  });
}

// Trigger from SePay webhook
function onPaymentSuccess_GA4(order) {
  sendGA4MeasurementProtocol('purchase', {
    transaction_id: order.transactionId,
    currency: 'VND',
    value: order.amount,
    items: [{
      item_id: 'aakp-001',
      item_name: 'AI Agent Kit Pro',
      price: order.amount,
      quantity: 1
    }]
  });
}
```

Get API Secret: GA4 → Admin → Data Streams → Web → Measurement Protocol API Secrets → Create.

---

# 4️⃣ MICROSOFT CLARITY

## 4.1 Base Clarity Code

Paste in `<head>`:

```html
<!-- Microsoft Clarity -->
<script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "YOUR_CLARITY_PROJECT_ID");
</script>
```

## 4.2 Clarity Custom Tags

Tag sessions for filtering in dashboard:

```html
<script>
// Tag user type
clarity("set", "user_type", "buyer");
clarity("set", "user_type", "visitor");

// Tag page variant (A/B test)
clarity("set", "page_variant", "hero-v2");

// Tag funnel step
clarity("set", "funnel_step", "checkout");

// Tag traffic source
clarity("set", "traffic_source", "facebook-ads");
</script>
```

## 4.3 Clarity Identify (logged-in users)

```html
<script>
clarity("identify",
  "user_id_xyz123",     // unique user ID
  "session_id_abc",     // optional session ID
  "page_view_123",      // optional page ID
  "Hoang Nguyen"        // optional display name
);
</script>
```

⚠️ **Do NOT pass PII** (emails, phones) directly. Use hashed IDs.

## 4.4 Clarity Consent Management

```html
<script>
// Default: consent denied
clarity("consent", false);

// User opts in
function acceptClarityCookies() {
  clarity("consent", true);
}

// User opts out later
function revokeClarityCookies() {
  clarity("consent", false);
}
</script>
```

---

# 5️⃣ COMBINED ALL-IN-ONE BLOCK

Best practice: paste this ENTIRE block in `<head>` of all pages.

```html
<head>
  <!-- ===========================================================
       TRACKING PIXELS — AI Agent Kit Pro
       Last updated: 2026-05-18
       =========================================================== -->

  <!-- COOKIE CONSENT (loaded first to gate other trackers) -->
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}

    // Default consent state
    gtag('consent', 'default', {
      'ad_storage': 'denied',
      'analytics_storage': 'denied',
      'ad_user_data': 'denied',
      'ad_personalization': 'denied'
    });
  </script>

  <!-- 1. Google Analytics 4 -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA4_MEASUREMENT_ID"></script>
  <script>
    gtag('js', new Date());
    gtag('config', 'YOUR_GA4_MEASUREMENT_ID', {
      'currency': 'VND',
      'send_page_view': true
    });
  </script>

  <!-- 2. Microsoft Clarity -->
  <script type="text/javascript">
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "YOUR_CLARITY_PROJECT_ID");
  </script>

  <!-- 3. Meta (Facebook) Pixel -->
  <script>
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', 'YOUR_META_PIXEL_ID');
    fbq('track', 'PageView');
  </script>
  <noscript><img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=YOUR_META_PIXEL_ID&ev=PageView&noscript=1"/></noscript>

  <!-- 4. TikTok Pixel -->
  <script>
    !function (w, d, t) {
      w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"];ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e};ttq.load=function(e,n){var r="https://agent-analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};var i=document.createElement("script");i.type="text/javascript",i.async=!0,i.src=r+"?sdkid="+e+"&lib="+t;var a=document.getElementsByTagName("script")[0];a.parentNode.insertBefore(i,a)};
      ttq.load('YOUR_TIKTOK_PIXEL_ID');
      ttq.page();
    }(window, document, 'ttq');
  </script>

  <!-- COOKIE CONSENT BANNER -->
  <script>
    function acceptAllCookies() {
      gtag('consent', 'update', {
        'ad_storage': 'granted',
        'analytics_storage': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'granted'
      });
      if (window.clarity) clarity("consent", true);
      document.getElementById('cookie-banner').style.display = 'none';
      localStorage.setItem('cookies_accepted', 'true');
    }

    function declineCookies() {
      if (window.clarity) clarity("consent", false);
      document.getElementById('cookie-banner').style.display = 'none';
      localStorage.setItem('cookies_accepted', 'false');
    }

    document.addEventListener('DOMContentLoaded', function() {
      if (!localStorage.getItem('cookies_accepted')) {
        document.getElementById('cookie-banner').style.display = 'block';
      } else if (localStorage.getItem('cookies_accepted') === 'true') {
        acceptAllCookies();
      }
    });
  </script>
</head>

<body>
  <!-- Cookie banner UI -->
  <div id="cookie-banner" style="display:none; position:fixed; bottom:0; left:0; right:0; background:#1F2937; color:white; padding:20px; z-index:9999; text-align:center;">
    <p>Website này dùng cookies để cải thiện trải nghiệm. <a href="/privacy" style="color:#FBBF24;">Xem chính sách</a></p>
    <button onclick="acceptAllCookies()" style="background:#10B981; color:white; padding:8px 24px; border:none; border-radius:4px; margin:0 8px; cursor:pointer;">Đồng ý</button>
    <button onclick="declineCookies()" style="background:transparent; color:white; padding:8px 24px; border:1px solid white; border-radius:4px; cursor:pointer;">Từ chối</button>
  </div>

  <!-- Your content here -->
</body>
```

---

# 6️⃣ EVENT-BY-PAGE MAPPING

Insert event tracking on each page based on user journey:

## Homepage (/)
Just base pixel (already fires PageView automatically on all 4).

## Lead magnet landing page (/agent-lead-magnet)
```html
<!-- On form submit -->
<form onsubmit="trackLeadCapture(); return true;">
  <input name="email" required>
  <button type="submit">Get Free PDF</button>
</form>

<script>
function trackLeadCapture() {
  // Meta
  fbq('track', 'Lead', {
    content_name: '7 AI Agent Roadmap PDF',
    value: 0,
    currency: 'VND'
  });

  // TikTok
  ttq.track('SubmitForm', {
    description: 'Lead magnet email capture'
  });

  // GA4
  gtag('event', 'generate_lead', {
    currency: 'VND',
    value: 0,
    source: 'lead_magnet'
  });
}
</script>
```

## Sales page (/agent-sales-page-ai-agent-kit-pro)
```html
<!-- Fires on page load -->
<script>
// All 4 platforms at once
window.addEventListener('load', function() {
  // Meta
  fbq('track', 'ViewContent', {
    content_ids: ['aakp-001'],
    content_name: 'AI Agent Kit Pro',
    content_type: 'product',
    value: 699000,
    currency: 'VND'
  });

  // TikTok
  ttq.track('ViewContent', {
    contents: [{
      content_id: 'aakp-001',
      content_type: 'product',
      content_name: 'AI Agent Kit Pro'
    }],
    value: 699000,
    currency: 'VND'
  });

  // GA4
  gtag('event', 'view_item', {
    currency: 'VND',
    value: 699000,
    items: [{
      item_id: 'aakp-001',
      item_name: 'AI Agent Kit Pro',
      price: 699000,
      quantity: 1
    }]
  });

  // Clarity tag
  clarity("set", "page_section", "sales-page-main");
});
</script>
```

## Checkout button click
```html
<button id="buy-button">Nhận Kit Ngay — 699K</button>

<script>
document.getElementById('buy-button').addEventListener('click', function() {
  // Meta
  fbq('track', 'InitiateCheckout', {
    content_ids: ['aakp-001'],
    value: 699000,
    currency: 'VND'
  });

  // TikTok
  ttq.track('InitiateCheckout', {
    contents: [{content_id: 'aakp-001', content_type: 'product'}],
    value: 699000,
    currency: 'VND'
  });

  // GA4
  gtag('event', 'begin_checkout', {
    currency: 'VND',
    value: 699000,
    items: [{item_id: 'aakp-001', price: 699000, quantity: 1}]
  });

  // Redirect to checkout
  window.location.href = '/checkout';
});
</script>
```

## Thank-you page (/thank-you)
```html
<!-- URL: /thank-you?tx=ABC123&amount=699000 -->
<script>
window.addEventListener('load', function() {
  const params = new URLSearchParams(window.location.search);
  const txId = params.get('tx');
  const amount = parseInt(params.get('amount')) || 699000;
  const email = params.get('email');

  if (!txId) return; // Prevent double-fire

  // Meta
  fbq('track', 'Purchase', {
    content_ids: ['aakp-001'],
    content_type: 'product',
    value: amount,
    currency: 'VND',
    order_id: txId
  });

  // TikTok
  ttq.track('CompletePayment', {
    contents: [{content_id: 'aakp-001', content_type: 'product'}],
    value: amount,
    currency: 'VND'
  });

  // GA4
  gtag('event', 'purchase', {
    transaction_id: txId,
    currency: 'VND',
    value: amount,
    items: [{
      item_id: 'aakp-001',
      item_name: 'AI Agent Kit Pro',
      price: amount,
      quantity: 1
    }]
  });

  // Clarity tag
  clarity("set", "user_type", "buyer");
  clarity("set", "purchase_value", amount.toString());
});
</script>
```

---

# 7️⃣ GOOGLE TAG MANAGER (GTM) — All Pixels in One

Alternative: use GTM as single container for all pixels.

## 7.1 GTM Container Code

Paste this in `<head>`:
```html
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','YOUR_GTM_CONTAINER_ID');</script>
<!-- End Google Tag Manager -->
```

Paste this RIGHT AFTER `<body>` opening tag:
```html
<!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=YOUR_GTM_CONTAINER_ID"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->
```

## 7.2 Push Events to GTM dataLayer

Instead of calling fbq, ttq, gtag directly, push to dataLayer:

```html
<script>
// Replace direct platform calls with dataLayer push
function trackPurchase(txId, amount) {
  window.dataLayer.push({
    event: 'purchase',
    transaction_id: txId,
    currency: 'VND',
    value: amount,
    items: [{
      item_id: 'aakp-001',
      item_name: 'AI Agent Kit Pro',
      price: amount,
      quantity: 1
    }]
  });
}
</script>
```

Configure tags in GTM dashboard to fire on dataLayer events.

### Pros of GTM
- Centralized tag management
- A/B test trackers without code changes
- Version control
- Debug mode

### Cons of GTM
- Extra setup complexity
- Slower load (GTM script + tag scripts)
- Learning curve

**Recommendation**: For simple solopreneur setups, direct pixel installation is fine. Use GTM if managing 10+ tags or have team.

---

# 8️⃣ TESTING COMMANDS (Console Validation)

After install, open browser console (F12) on your site:

### Test GA4
```javascript
// Type in console:
typeof gtag === 'function' && gtag('event', 'test_event', {test: true});
// Then check GA4 DebugView
```

### Test Meta Pixel
```javascript
typeof fbq === 'function' && fbq('track', 'PageView');
// Then check Pixel Helper extension
```

### Test TikTok Pixel
```javascript
typeof ttq === 'object' && ttq.track('PageView');
// Then check TikTok Pixel Helper
```

### Test Clarity
```javascript
typeof clarity === 'function' && clarity("set", "test_tag", "validated");
// Then check Clarity dashboard
```

If all 4 return without errors → all pixels loaded correctly.

---

# 9️⃣ TROUBLESHOOTING SNIPPETS

### Debug mode for all platforms
```html
<script>
// Enable debug logging
window.dataLayer = window.dataLayer || [];
window.dataLayer.push({'event': 'gtm.debug'});

// Meta Pixel debug
window.fbq && fbq.debug = true;

// TikTok Pixel debug
window.ttq && ttq.debug();

// GA4 debug
gtag('config', 'YOUR_GA4_MEASUREMENT_ID', { debug_mode: true });
</script>
```

### Conditional loading (only on production)
```html
<script>
const isProduction = window.location.hostname === 'aiagentkit.vn';

if (isProduction) {
  // Load all pixels
  // ... (paste pixel code here, wrapped in this if)
} else {
  console.log('Tracking pixels disabled on non-production environment');
}
</script>
```

### Check if pixel blocked by ad blocker
```javascript
// In console
fetch('https://connect.facebook.net/en_US/fbevents.js')
  .then(() => console.log('FB Pixel: not blocked'))
  .catch(() => console.log('FB Pixel: BLOCKED by ad blocker'));

fetch('https://www.clarity.ms/tag/test')
  .then(() => console.log('Clarity: not blocked'))
  .catch(() => console.log('Clarity: BLOCKED'));
```

---

# 🔟 PRIORITY ORDER FOR IMPLEMENTATION

If you can't install all 4 at once, prioritize:

1. **GA4 first** (10 min) — base analytics + funnel
2. **Meta Pixel** (15 min) — if running FB ads
3. **TikTok Pixel** (15 min) — if running TikTok ads
4. **Clarity** (5 min) — UX insights, lowest dependency

Total: 45 min to install all 4 with basic events.
Add custom events: +30 min per platform.

---

## QUICK REFERENCE — Where each ID lives

| ID | Get from | Format example |
|----|----------|-----------------|
| GA4 Measurement ID | analytics.google.com → Admin → Data Streams | `G-XYZ123ABC4` |
| Clarity Project ID | clarity.microsoft.com → Settings → Project Settings | `abc123xy56` |
| Meta Pixel ID | business.facebook.com → Events Manager → Data Sources | `1234567890123456` |
| TikTok Pixel ID | ads.tiktok.com → Assets → Events → Web Events | `CXXXXXXXX...` |
| GTM Container ID | tagmanager.google.com → Container Settings | `GTM-ABC1234` |

---

## RELATED REFERENCES

- For step-by-step installation walk-through: `tracking-installation-guide.md`
- For testing after install: `tracking-validation-checklist.md`
- For getting API tokens (Layer 2): `api-token-setup-guide.md`
- For GA4 Chrome extension setup: `ga4-via-claude-chrome.md`
