# GA4 Funnel Events Setup

Required events for proper funnel tracking in digital product / SaaS context.

## Why Events Matter

Without proper events, GA4 only tracks page views — useless for funnel analysis. You need event-level tracking to answer:
- Where do users drop off?
- What % scroll past hero?
- What % click CTA?
- What % start checkout?
- What % complete purchase?

## Required Events (Digital Product Funnel)

### 1. `page_view` (automatic)
- Fires on every page load
- No setup needed (default in GA4)

### 2. `scroll` (auto with enhanced measurement)
- Fires at 90% scroll depth
- Admin → Data streams → Web → Configure → Enhanced measurement → Scroll

### 3. `view_item` (custom)
- Fires when user views product/sales page
- Implementation:

```html
<script>
window.addEventListener('load', function() {
  gtag('event', 'view_item', {
    'item_name': 'AI Agent Kit Pro',
    'item_id': 'aakp-001',
    'value': 699000,
    'currency': 'VND'
  });
});
</script>
```

### 4. `view_promotion` (custom)
- Fires when user sees offer / promo
- Implementation:

```html
<script>
function trackOfferView() {
  gtag('event', 'view_promotion', {
    'promotion_id': 'launch-699k',
    'promotion_name': 'Launch Price 699K'
  });
}

// Trigger when user scrolls to offer section
const offerSection = document.querySelector('#offer');
const observer = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    trackOfferView();
    observer.disconnect();
  }
});
observer.observe(offerSection);
</script>
```

### 5. `begin_checkout` (custom)
- Fires when user clicks "Buy" / starts checkout
- Implementation:

```html
<button onclick="trackBeginCheckout()">Nhận Kit Ngay</button>
<script>
function trackBeginCheckout() {
  gtag('event', 'begin_checkout', {
    'value': 699000,
    'currency': 'VND',
    'items': [{
      'item_id': 'aakp-001',
      'item_name': 'AI Agent Kit Pro',
      'price': 699000,
      'quantity': 1
    }]
  });
}
</script>
```

### 6. `add_payment_info` (custom)
- Fires when user reaches QR/payment screen
- Same structure as begin_checkout

### 7. `purchase` (custom, CRITICAL)
- Fires on thank-you page after payment confirmed
- Implementation:

```html
<!-- On thank-you page -->
<script>
const urlParams = new URLSearchParams(window.location.search);
const txId = urlParams.get('tx');

if (txId) {
  gtag('event', 'purchase', {
    'transaction_id': txId,
    'value': 699000,
    'currency': 'VND',
    'items': [{
      'item_id': 'aakp-001',
      'item_name': 'AI Agent Kit Pro',
      'price': 699000,
      'quantity': 1
    }]
  });
}
</script>
```

## Optional Events (Recommended)

### `cta_click` (track CTA performance)
```javascript
function trackCTAClick(ctaName, location) {
  gtag('event', 'cta_click', {
    'cta_name': ctaName,
    'cta_location': location
  });
}

// Usage
<button onclick="trackCTAClick('hero-buy', 'above-fold')">Buy Now</button>
```

### `video_play` (track founder video engagement)
```javascript
// For YouTube embeds — use YouTube API
function onYouTubePlay() {
  gtag('event', 'video_play', {
    'video_title': 'Founder Walkthrough',
    'video_provider': 'youtube'
  });
}
```

### `lead_magnet_download` (track lead capture)
```javascript
function trackLeadMagnet() {
  gtag('event', 'generate_lead', {
    'lead_source': 'free-pdf',
    'value': 0
  });
}
```

## Mark Events as Conversions

### Step 1
Admin → Events → toggle "Mark as conversion" for:
- ✅ purchase
- ✅ begin_checkout (helps funnel optimization)
- ✅ generate_lead (if running lead magnet)

### Step 2
Wait 24 hours for GA4 to process.

### Step 3
Verify in Reports → Engagement → Conversions.

## Event Validation

### Use DebugView
- Install GA Debugger Chrome extension
- Enable debug mode
- Open your site → trigger events
- Watch real-time in Admin → DebugView

### Common issues

**"Events not appearing"**
- Cache issue → hard reload (Ctrl+Shift+R)
- GA4 takes 24-48h for some reports to populate
- Check gtag.js is loaded (Inspect → Network)

**"Wrong values"**
- Check currency setting (VND vs USD)
- Verify item price is correct number type

**"Events fire multiple times"**
- Common with single-page apps
- Use unique transaction_id for purchase
- Add condition before firing

## Implementation Checklist

Before going live:

- [ ] GA4 tracking code installed (gtag.js)
- [ ] Property ID correct
- [ ] Time zone set to Asia/Ho_Chi_Minh
- [ ] Currency set to VND
- [ ] Enhanced measurement enabled (scroll, outbound clicks)
- [ ] `view_item` fires on sales page
- [ ] `begin_checkout` fires on Buy click
- [ ] `purchase` fires on thank-you page
- [ ] Events marked as conversions
- [ ] Spam bot filter enabled
- [ ] Tested in DebugView
- [ ] Tested with real transaction (10k VND test)

## Privacy Considerations

### Compliance with VN laws (Decree 13/2023)
- Display cookie consent banner
- Allow opt-out
- Don't collect PII without consent

### GA4 default privacy
- IP anonymization (built-in)
- No PII in events
- 14-month data retention (default; extendable to 38 months)

### Cookie consent banner snippet
```html
<!-- Place before gtag.js -->
<script>
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}

// Set default consent to denied
gtag('consent', 'default', {
  'analytics_storage': 'denied'
});

// On user accept
function acceptCookies() {
  gtag('consent', 'update', {
    'analytics_storage': 'granted'
  });
}
</script>
```

## Beyond Basic Setup

For mature implementations:

### Custom dimensions
- Track customer segment (B2B vs B2C)
- Track lead source detail (specific campaign)
- Track AB test variant

### User-ID tracking
- Login system → assign user_id to GA4
- Cross-device tracking
- LTV analysis by user

### Server-side tracking
- More reliable (ad blockers don't affect)
- Required at scale
- Implementation: GA4 Measurement Protocol via server

## Reconciliation with SePay

After 30 days, compare:

| Source | Conversions | Revenue |
|--------|-------------|---------|
| GA4 | 145 | 101.5M |
| SePay | 162 | 113.4M |
| Gap | 17 (10.5%) | 11.9M (10.5%) |

Expected gap: 5-15% (ad blockers, tracking issues).
If gap > 20%, tracking is broken — investigate.
