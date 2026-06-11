# TikTok Pixel Events — Full Spec

Complete reference for TikTok Pixel standard events with required + optional params.

## TikTok Standard Events

### PageView
- **When**: Every page load (auto via `ttq.page()`)
- **Code**: `ttq.page()` (called once on page load)

### ViewContent
- **When**: User views product/sales page
- **Required**: `contents` (array), `value`, `currency`
- **Code**:
```javascript
ttq.track('ViewContent', {
  contents: [{
    content_id: 'aakp-001',
    content_type: 'product',
    content_name: 'AI Agent Kit Pro',
    content_category: 'Digital Product',
    quantity: 1,
    price: 699000
  }],
  value: 699000,
  currency: 'VND'
});
```

### ClickButton
- **When**: User clicks important button
- **Required**: `description`
- **Code**:
```javascript
ttq.track('ClickButton', {
  description: 'Founder Video Play'
});
```

### Search
- **When**: User searches site
- **Required**: `query`
- **Code**:
```javascript
ttq.track('Search', {
  query: 'AI marketing tools'
});
```

### AddToCart
- **When**: Item added to cart
- **Same structure as ViewContent**:
```javascript
ttq.track('AddToCart', {
  contents: [{
    content_id: 'bump-1',
    content_type: 'product',
    content_name: '100 Ad Creatives',
    quantity: 1,
    price: 199000
  }],
  value: 199000,
  currency: 'VND'
});
```

### AddToWishlist
- Same params as AddToCart

### InitiateCheckout
- **When**: Checkout starts
- **Required**: `contents`, `value`, `currency`
- **Code**:
```javascript
ttq.track('InitiateCheckout', {
  contents: [{
    content_id: 'aakp-001',
    content_type: 'product',
    content_name: 'AI Agent Kit Pro',
    quantity: 1
  }],
  value: 699000,
  currency: 'VND'
});
```

### AddPaymentInfo
- **When**: Payment info shown (e.g., VietQR displayed)
- **Required**: `value`, `currency`
- **Code**:
```javascript
ttq.track('AddPaymentInfo', {
  value: 699000,
  currency: 'VND'
});
```

### PlaceAnOrder
- **When**: Order placed (pre-payment confirmation)
- **Required**: `value`, `currency`
- **Code**:
```javascript
ttq.track('PlaceAnOrder', {
  value: 699000,
  currency: 'VND',
  description: 'Order placed, awaiting payment'
});
```

### CompletePayment ⭐ (TikTok uses this, NOT "Purchase")
- **When**: Order paid (thank-you page)
- **Required**: `contents`, `value`, `currency`
- **Code**:
```javascript
ttq.track('CompletePayment', {
  contents: [{
    content_id: 'aakp-001',
    content_type: 'product',
    content_name: 'AI Agent Kit Pro',
    quantity: 1,
    price: 699000
  }],
  value: 699000,
  currency: 'VND',
  description: 'AI Agent Kit Pro Purchase'
});
```

### Subscribe
- **When**: User subscribes (recurring)
- **Required**: `value`, `currency`
- **Code**:
```javascript
ttq.track('Subscribe', {
  value: 990000,
  currency: 'VND',
  description: 'Premium Updates 12 months'
});
```

### Contact
- **When**: Contact form submitted
- **Code**: `ttq.track('Contact')`

### Download
- **When**: File download started
- **Code**:
```javascript
ttq.track('Download', {
  description: 'PDF Lead Magnet'
});
```

### SubmitForm
- **When**: Generic form submission
- **Required**: `description`
- **Code**:
```javascript
ttq.track('SubmitForm', {
  description: 'Lead magnet email capture'
});
```

### CompleteRegistration
- **When**: Account/registration completed
- **Code**:
```javascript
ttq.track('CompleteRegistration', {
  description: 'Free account created'
});
```

## TikTok vs Meta Differences

| Action | Meta Event | TikTok Event |
|--------|------------|----------------|
| Purchase | `Purchase` | **`CompletePayment`** |
| Lead form | `Lead` | **`SubmitForm`** |
| Contact | `Contact` | `Contact` |
| Custom | `trackCustom` | `track('ClickButton')` + description |
| Search | `Search` | `Search` |
| Add to Cart | `AddToCart` | `AddToCart` |

⚠️ **Most common mistake**: Using `Purchase` on TikTok. TikTok uses `CompletePayment`.

## Parameter Reference

### `contents` (array of objects) — required for product events

```javascript
contents: [{
  content_id: 'unique-product-id',  // string
  content_type: 'product',          // 'product' or 'product_group'
  content_name: 'Product Name',     // string
  content_category: 'Category',     // string, optional
  quantity: 1,                      // integer
  price: 699000,                    // number, in currency units
  brand: 'Brand Name'               // string, optional
}]
```

### `value` (number)
Total monetary value of event. ALWAYS NUMBER.

### `currency` (string)
ISO 4217 code: `'VND'` for Vietnamese market.

### `description` (string)
For events without product context (ClickButton, Contact, etc.).

### `query` (string)
For Search events.

## User Identification (Optional)

Hash PII before passing to Identify:

```javascript
// SHA-256 hash function
async function hashSHA256(input) {
  const buffer = new TextEncoder().encode(input.toLowerCase().trim());
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// Identify user
async function identifyUser(email, phone) {
  const emailHash = await hashSHA256(email);
  const phoneHash = await hashSHA256(phone);

  ttq.identify({
    email: emailHash,
    phone_number: phoneHash,
    external_id: emailHash  // same as email or own user ID hashed
  });
}
```

⚠️ Never pass plain text email/phone — TikTok policy.

## Spark Ads + Pixel Integration

Spark Ads inherit pixel from your account. Just need:
1. Pixel installed on landing page (already)
2. Pixel ID set in TikTok Ads Manager
3. Events firing on landing page

Spark Ads automatically attribute to viewers who go to your site.

## Best Practices

1. **Use `CompletePayment` not `Purchase`** for orders
2. **`description` field** is great for custom context
3. **Hash PII** with SHA-256 before Identify
4. **Currency = VND** always for VN market
5. **Event approval may be needed** for high-value events (TikTok policy)

## Verification

### TikTok Pixel Helper (Chrome extension)
Install → visit page → click icon → see events.

### Events Manager Test Events
- TikTok Ads Manager → Assets → Events → Test Events
- Enter URL → trigger event → see in real-time

### Console test
```javascript
// After pixel loaded
typeof ttq === 'object' && ttq.track('Search', { query: 'test' });
```

## Common Mistakes

❌ Using `Purchase` instead of `CompletePayment`
❌ Missing `contents` array on product events
❌ `value: "699000"` (string)
❌ Forgetting `currency`
❌ Not hashing email/phone in Identify
❌ Same `content_id` for different products
❌ Loading pixel after first user interaction (loses early events)

## Standard vs Custom Decision

**Use standard event when:**
- Maps to ecommerce funnel (Purchase, AddToCart, etc.)
- TikTok will optimize delivery for it

**Use ClickButton (custom) when:**
- Event doesn't fit standard (e.g., video play)
- Engagement-only tracking
- Custom audience building only

## Custom Audiences from Events

TikTok lets you build audiences:
- From specific events fired
- Time-windowed (last 7/30/90 days)
- Combine multiple events

Example: "People who viewed sales page but didn't complete payment in last 14 days" = retargeting audience.

## API Events Server-Side

For server-side tracking (more accurate, bypasses ad blockers):

See `tiktok-marketing-api-curl-library.md` in tiktok-ads-optimizer skill.

Recommended when spend > 30M VND/month.
