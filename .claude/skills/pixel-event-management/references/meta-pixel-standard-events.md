# Meta Pixel Standard Events — Full Spec

Complete reference for all 17 Meta Pixel standard events with required + optional params.

## Why Use Standard Events

FB optimizes ad delivery better for standard events than custom events. ALWAYS prefer standard when applicable.

## E-Commerce Standard Events

### PageView
- **When**: Every page load (auto via base pixel code)
- **Required params**: None
- **Code**: `fbq('track', 'PageView')`

### ViewContent
- **When**: User views product/sales page
- **Required**: `content_ids`, `content_type`
- **Recommended**: `value`, `currency`, `content_name`, `content_category`
- **Code**:
```javascript
fbq('track', 'ViewContent', {
  content_ids: ['aakp-001'],
  content_type: 'product',
  content_name: 'AI Agent Kit Pro',
  content_category: 'Digital Product',
  value: 699000,
  currency: 'VND'
});
```

### Search
- **When**: User searches your site
- **Required**: `search_string`
- **Recommended**: `content_category`, `content_ids`
- **Code**:
```javascript
fbq('track', 'Search', {
  search_string: 'AI marketing',
  content_category: 'tools',
  content_ids: []
});
```

### AddToCart
- **When**: Item added to cart
- **Required**: `content_ids`, `content_type`, `value`, `currency`
- **Code**:
```javascript
fbq('track', 'AddToCart', {
  content_ids: ['bump-1'],
  content_type: 'product',
  content_name: '100 Ad Creatives',
  value: 199000,
  currency: 'VND'
});
```

### AddToWishlist
- **When**: Item added to wishlist
- **Same params as AddToCart**

### InitiateCheckout
- **When**: Checkout starts
- **Required**: `value`, `currency`
- **Recommended**: `content_ids`, `content_type`, `num_items`
- **Code**:
```javascript
fbq('track', 'InitiateCheckout', {
  content_ids: ['aakp-001'],
  content_type: 'product',
  value: 699000,
  currency: 'VND',
  num_items: 1
});
```

### AddPaymentInfo
- **When**: Payment info screen shown (e.g., VietQR displayed)
- **Required**: `value`, `currency`
- **Code**:
```javascript
fbq('track', 'AddPaymentInfo', {
  value: 699000,
  currency: 'VND',
  content_category: 'VietQR'
});
```

### Purchase (CRITICAL)
- **When**: Order complete (thank-you page)
- **Required**: `value`, `currency`, `content_ids`, `content_type`
- **Recommended**: `order_id`, `num_items`
- **Code**:
```javascript
fbq('track', 'Purchase', {
  content_ids: ['aakp-001'],
  content_type: 'product',
  content_name: 'AI Agent Kit Pro',
  value: 699000,
  currency: 'VND',
  num_items: 1,
  order_id: 'TX_ABC123'
});
```

## Lead Generation Events

### Lead
- **When**: User indicates interest (form submit, free trial)
- **Required**: None (but `value`, `currency` recommended for valued leads)
- **Code**:
```javascript
fbq('track', 'Lead', {
  content_name: '7 AI Agent Roadmap PDF',
  content_category: 'Free Resource',
  value: 0,
  currency: 'VND'
});
```

### CompleteRegistration
- **When**: Account created
- **Required**: None
- **Recommended**: `value`, `currency`, `content_name`, `status`
- **Code**:
```javascript
fbq('track', 'CompleteRegistration', {
  content_name: 'Free Account',
  status: 'completed',
  value: 0,
  currency: 'VND'
});
```

### Contact
- **When**: Contact form submitted
- **Required**: None
- **Code**: `fbq('track', 'Contact')`

### SubmitApplication
- **When**: Application submitted (job, program, etc.)
- **Required**: None
- **Code**: `fbq('track', 'SubmitApplication')`

## Subscription Events

### Subscribe
- **When**: User subscribes to recurring service
- **Required**: `value`, `currency`, `predicted_ltv`
- **Code**:
```javascript
fbq('track', 'Subscribe', {
  value: 990000,
  currency: 'VND',
  predicted_ltv: 5940000  // 6 months value
});
```

### StartTrial
- **When**: Free trial started
- **Required**: `value`, `currency`, `predicted_ltv`
- **Code**:
```javascript
fbq('track', 'StartTrial', {
  value: 0,
  currency: 'VND',
  predicted_ltv: 990000
});
```

## Engagement Events

### Donate
- **When**: Donation completed
- **Required**: `value`, `currency`
- **Code**:
```javascript
fbq('track', 'Donate', {
  value: 500000,
  currency: 'VND'
});
```

### FindLocation
- **When**: User searches for physical location
- **Required**: None
- **Code**: `fbq('track', 'FindLocation')`

### Schedule
- **When**: Appointment scheduled
- **Required**: None
- **Code**: `fbq('track', 'Schedule')`

### CustomizeProduct
- **When**: User customizes product (color, size, etc.)
- **Required**: None
- **Code**: `fbq('track', 'CustomizeProduct')`

## Custom Events (when standard doesn't fit)

Use `fbq('trackCustom', ...)` for events not in standard list:

```javascript
fbq('trackCustom', 'EngagedSession', {
  duration: 120,
  page: '/sales'
});

fbq('trackCustom', 'VideoPlayed', {
  video_id: 'founder-walkthrough',
  watch_percent: 75
});

fbq('trackCustom', 'OrderBumpSelected', {
  bump_id: 'bump-1',
  bump_value: 199000
});
```

## Parameter Reference

### `content_ids` (array of strings)
Product IDs. For single product: `['aakp-001']`. For multiple: `['aakp-001', 'bump-1']`.

### `content_type` (string)
- `'product'` — single product
- `'product_group'` — product variation set

### `content_name` (string)
Human-readable name. Used in reports.

### `content_category` (string)
Category for grouping. Examples: 'Digital Product', 'Course', 'Tool'.

### `value` (number)
Monetary value in `currency` units. ALWAYS NUMBER, not string.

### `currency` (string)
ISO 4217 code. For Vietnamese market: `'VND'`.

### `num_items` (integer)
Number of items in event.

### `order_id` (string)
Unique transaction ID. CRITICAL for purchase deduplication.

### `predicted_ltv` (number)
For subscription/trial events. Estimated lifetime value.

### `search_string` (string)
What user searched for.

### `status` (boolean or string)
For CompleteRegistration: 'completed' or 'pending'.

## Best Practices

1. **Always include value + currency** for commerce events
2. **Use VND** (not USD) for Vietnamese market
3. **Generate unique order_id** for Purchase (prevent dedup)
4. **content_ids must match** product catalog (if you have one)
5. **Test in Events Manager Test Events** before deploying ads

## Common Mistakes

❌ `value: "699000"` (string instead of number)
❌ `currency: 'vnd'` (lowercase, should be 'VND')
❌ Missing `value` on Purchase
❌ Same `order_id` for multiple events (double-counting)
❌ Using Custom Event when Standard fits
❌ `content_ids: 'aakp-001'` (should be array `['aakp-001']`)

## Verification

### Pixel Helper extension
After install, click extension icon → see events firing with all params.

### Events Manager Test Events
- Events Manager → your Pixel → Test Events
- Enter your URL
- Trigger event
- See it appear within 30 seconds

### Console verification
```javascript
// In browser console after pixel loaded
fbq && console.log('Pixel loaded');
fbq && fbq('track', 'Test');
```

## Custom Conversions From Events

For events not directly optimizable, create Custom Conversion:

1. Events Manager → Custom Conversions → Create
2. Source: your Pixel
3. Rule:
   - Event Name = 'EngagedSession'
   - URL contains 'cuoinhetenh.com'
4. Save as 'CNT_EngagedSession'

Now FB ads can optimize for this custom conversion.

## Aggregated Event Measurement (iOS 14+)

Limit: 8 events per domain. Priority order matters.

Recommended priority:
1. Purchase
2. InitiateCheckout
3. AddToCart
4. AddPaymentInfo
5. ViewContent
6. EngagedSession (custom)
7. Lead
8. PageView

Configure: Events Manager → Aggregated Event Measurement
