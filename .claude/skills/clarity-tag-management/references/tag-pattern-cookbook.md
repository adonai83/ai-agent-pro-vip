# Clarity Tag Pattern Cookbook — 30+ Patterns

Copy/paste Clarity tag patterns for common segmentation scenarios.

## Universal Tag Function

```javascript
function clarityTag(name, value) {
  if (window.clarity && typeof clarity === 'function') {
    try {
      clarity('set', name, String(value).substring(0, 200));
    } catch (e) {
      console.warn('Clarity tag failed:', name, e);
    }
  }
}
```

---

## User Identification Tags

### 1. User type (visitor/lead/buyer)
```javascript
// On thank-you page
clarityTag('user_type', 'buyer');

// On lead magnet thank-you
clarityTag('user_type', 'lead');

// On any page (default)
clarityTag('user_type', 'visitor');
```

### 2. User ID (hashed)
```javascript
async function setHashedUserId(userId) {
  const buffer = new TextEncoder().encode(userId);
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashHex = Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');

  if (window.clarity) {
    clarity('identify', hashHex);
  }
}
```

### 3. Customer tier
```javascript
// After fetching customer data
clarityTag('customer_tier', 'premium');  // or 'basic', 'pro', etc.
```

### 4. New vs returning
```javascript
const isReturning = localStorage.getItem('has_visited');
clarityTag('visitor_type', isReturning ? 'returning' : 'new');
localStorage.setItem('has_visited', '1');
```

### 5. Login status
```javascript
clarityTag('logged_in', user ? 'yes' : 'no');
if (user) {
  clarityTag('account_age_days', Math.floor((Date.now() - user.createdAt) / 86400000));
}
```

---

## Funnel Stage Tags

### 6. Current funnel stage
```javascript
// On each page, set current stage
const pageStages = {
  '/': 'awareness',
  '/agent-lead-magnet': 'interest',
  '/sales': 'consideration',
  '/checkout': 'decision',
  '/thank-you': 'customer'
};

const stage = pageStages[window.location.pathname];
if (stage) clarityTag('funnel_stage', stage);
```

### 7. Pre-cart engagement level
```javascript
// On sales page, set after scroll milestones
clarityTag('engagement_level', 'casual');     // < 30s
clarityTag('engagement_level', 'engaged');    // 2 min
clarityTag('engagement_level', 'high_intent'); // 5 min + scrolled to pricing
```

### 8. Cart status
```javascript
// On checkout page
const cartItems = getCartItems();
clarityTag('cart_size', String(cartItems.length));
clarityTag('cart_value', String(cartItems.reduce((sum, i) => sum + i.price, 0)));
clarityTag('has_bump', cartItems.some(i => i.is_bump) ? 'yes' : 'no');
```

### 9. Payment intent
```javascript
// When QR code shown
clarityTag('payment_intent', 'qr_shown');

// When payment confirmed
clarityTag('payment_intent', 'completed');

// When user closes page without paying
window.addEventListener('beforeunload', () => {
  const currentIntent = sessionStorage.getItem('clarity_payment_intent');
  if (currentIntent === 'qr_shown') {
    clarityTag('payment_intent', 'abandoned_at_qr');
  }
});
```

### 10. Post-purchase status
```javascript
// On thank-you page
clarityTag('post_purchase_action', 'viewed_thank_you');

// If they click upsell
clarityTag('post_purchase_action', 'viewed_oto');

// If they accept upsell
clarityTag('post_purchase_action', 'accepted_oto');
```

---

## Traffic Source Tags

### 11. UTM source
```javascript
const params = new URLSearchParams(window.location.search);
const utmSource = params.get('utm_source');
if (utmSource) clarityTag('traffic_source', utmSource);
```

### 12. UTM campaign
```javascript
const utmCampaign = params.get('utm_campaign');
if (utmCampaign) clarityTag('campaign', utmCampaign);
```

### 13. Referrer
```javascript
if (document.referrer) {
  const referrerDomain = new URL(document.referrer).hostname;
  clarityTag('referrer_domain', referrerDomain);
}
```

### 14. Direct vs Channel
```javascript
const channel = utmSource ? 'paid' : (document.referrer ? 'referral' : 'direct');
clarityTag('channel', channel);
```

### 15. Specific ad campaign
```javascript
const adId = params.get('ad_id');
const placement = params.get('placement');
if (adId) clarityTag('fb_ad_id', adId);
if (placement) clarityTag('placement', placement);
```

---

## A/B Testing Tags

### 16. Variant assignment
```javascript
function getVariant(testName) {
  let variant = localStorage.getItem(`variant_${testName}`);
  if (!variant) {
    variant = Math.random() < 0.5 ? 'A' : 'B';
    localStorage.setItem(`variant_${testName}`, variant);
  }
  return variant;
}

const heroVariant = getVariant('hero_headline_v2');
clarityTag('test_hero_variant', heroVariant);
clarityTag('test_name', 'hero_headline_v2');
```

### 17. Multi-variant tests
```javascript
const pricingVariant = getVariant3way('pricing_display');
clarityTag('test_pricing_variant', pricingVariant);  // 'A', 'B', or 'C'
```

### 18. Test combination tracking
```javascript
clarityTag('test_combo', `${heroVariant}-${pricingVariant}-${ctaVariant}`);
```

---

## Behavioral Tags

### 19. Scrolled past pricing
```javascript
const pricingEl = document.querySelector('#pricing');
const obs = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    clarityTag('reached_pricing', 'true');
    obs.disconnect();
  }
});
if (pricingEl) obs.observe(pricingEl);
```

### 20. Watched founder video
```javascript
const video = document.querySelector('#founder-video');
if (video) {
  video.addEventListener('timeupdate', () => {
    const percent = (video.currentTime / video.duration) * 100;
    if (percent >= 25) clarityTag('video_25', 'true');
    if (percent >= 50) clarityTag('video_50', 'true');
    if (percent >= 75) clarityTag('video_75', 'true');
    if (percent >= 95) clarityTag('video_complete', 'true');
  });
}
```

### 21. Opened FAQ
```javascript
document.querySelectorAll('.faq-item').forEach(item => {
  item.addEventListener('click', () => {
    clarityTag('opened_faq', item.dataset.faqId);

    // Count of FAQs opened
    const count = (parseInt(sessionStorage.getItem('faq_count') || '0') + 1);
    sessionStorage.setItem('faq_count', String(count));
    clarityTag('faq_count', String(count));
  });
}, { once: true });
```

### 22. Clicked CTA but didn't buy
```javascript
document.querySelectorAll('.cta-buy').forEach(cta => {
  cta.addEventListener('click', () => {
    clarityTag('clicked_buy_cta', 'true');
    sessionStorage.setItem('clicked_buy', '1');
  });
});

// On page exit without purchase
window.addEventListener('beforeunload', () => {
  if (sessionStorage.getItem('clicked_buy') && !sessionStorage.getItem('purchased')) {
    clarityTag('exit_after_cta_click', 'true');
  }
});
```

### 23. Form behavior
```javascript
const form = document.querySelector('form');
let formStarted = false;
form.addEventListener('focusin', () => {
  if (!formStarted) {
    formStarted = true;
    clarityTag('form_started', form.id || 'unnamed');
  }
}, { once: true });

form.addEventListener('submit', () => {
  clarityTag('form_completed', form.id || 'unnamed');
});

window.addEventListener('beforeunload', () => {
  if (formStarted && !form.dataset.completed) {
    clarityTag('form_abandoned', form.id || 'unnamed');
  }
});
```

---

## Technical Tags

### 24. Device characteristics
```javascript
// Network speed
if (navigator.connection) {
  clarityTag('connection_type', navigator.connection.effectiveType);
}

// Device memory
if (navigator.deviceMemory) {
  clarityTag('device_memory_gb', String(navigator.deviceMemory));
}

// Touch capability
clarityTag('has_touch', 'ontouchstart' in window ? 'yes' : 'no');

// Screen size category
const width = window.innerWidth;
const sizeCategory = width < 640 ? 'mobile' : width < 1024 ? 'tablet' : 'desktop';
clarityTag('screen_size', sizeCategory);
```

### 25. Browser features
```javascript
// Cookie support
clarityTag('cookies_enabled', navigator.cookieEnabled ? 'yes' : 'no');

// Language
clarityTag('user_language', navigator.language);

// Timezone
clarityTag('user_timezone', Intl.DateTimeFormat().resolvedOptions().timeZone);
```

### 26. Performance signals
```javascript
window.addEventListener('load', () => {
  const perfData = window.performance.timing;
  const loadTime = perfData.loadEventEnd - perfData.navigationStart;

  clarityTag('page_load_time_ms', String(loadTime));
  clarityTag('slow_load', loadTime > 3000 ? 'yes' : 'no');
});
```

---

## Geographic Tags

### 27. Country (from IP — server-side)
```javascript
// Pull from your server's geo IP detection
fetch('/api/geo')
  .then(r => r.json())
  .then(data => {
    clarityTag('user_country', data.country);
    clarityTag('user_region', data.region);
  });
```

### 28. VN-specific city tag
```javascript
const cityFromUrl = params.get('city');
if (cityFromUrl) clarityTag('target_city', cityFromUrl);
```

---

## Product Interest Tags

### 29. Products viewed
```javascript
document.querySelectorAll('[data-product-id]').forEach(el => {
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const products = JSON.parse(sessionStorage.getItem('products_viewed') || '[]');
      const productId = el.dataset.productId;
      if (!products.includes(productId)) {
        products.push(productId);
        sessionStorage.setItem('products_viewed', JSON.stringify(products));
        clarityTag('products_viewed_count', String(products.length));
        clarityTag('last_product_viewed', productId);
      }
      obs.disconnect();
    }
  });
  obs.observe(el);
});
```

### 30. Pricing tier hover
```javascript
document.querySelectorAll('[data-pricing-tier]').forEach(tier => {
  tier.addEventListener('mouseenter', () => {
    clarityTag('hovered_tier', tier.dataset.pricingTier);
  });
});
```

---

## Tag Best Practices

### Naming
- `snake_case` (not `camelCase` or `kebab-case`)
- Specific, not generic (`user_type` not `type`)
- Avoid PII (`user_email` BAD)

### Values
- Strings only (Clarity converts)
- Standardize vocabulary (e.g., always `'yes'/'no'` not `'true'/'false'` AND `'1'/'0'`)
- Max 200 chars

### Frequency
- Set once per session typically
- Don't update same tag rapidly (creates noise)
- Some tags update on state change (e.g., funnel_stage)

### Quantity
- Aim 3-7 active tags per session
- Too many = noise
- Document canonical tag list

## Filtering Recordings by Tags

In Clarity dashboard:
1. Recordings tab
2. Filter → Custom Tag
3. Pick tag name + value
4. Watch filtered sessions

### Power filter combinations

**"High intent abandoners"**:
- `funnel_stage = decision`
- `clicked_buy_cta = true`
- NOT `purchase_intent = completed`

**"Mobile premium interest"**:
- `screen_size = mobile`
- `interested_product = premium`
- `engagement_level = high_intent`

**"Test variant comparison"**:
- `test_hero_variant = A` vs `= B`
- Filter both → compare behaviors

## Common Mistakes

❌ PII in tags (`user_email: john@example.com`)
❌ Too many tags (50+ per session = noise)
❌ Inconsistent values (`buyer` and `Buyer` and `customer`)
❌ Updating same tag rapidly (e.g., on scroll)
❌ Not documenting tag taxonomy (forgets what tags mean)
❌ Forgetting Vietnamese characters (some encoding issues — test)
