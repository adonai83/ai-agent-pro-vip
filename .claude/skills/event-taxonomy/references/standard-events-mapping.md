# Standard Events Cross-Platform Mapping

Complete mapping table: GA4 ↔ Meta Pixel ↔ TikTok Pixel ↔ Clarity.

## E-Commerce Funnel

| Funnel Stage | GA4 (snake_case) | Meta Pixel | TikTok | Clarity Tag |
|--------------|--------------------|-------------|---------|-------------|
| Page view | `page_view` | `PageView` (auto) | `PageView` (auto) | tag: `page_viewed` |
| Browse product | `view_item_list` | `ViewContent` | `ViewContent` | tag: `browsed_products` |
| View product/sales page | `view_item` | `ViewContent` | `ViewContent` | tag: `viewed_item` |
| Search | `search` | `Search` | `Search` | tag: `searched` |
| Add to wishlist | `add_to_wishlist` | `AddToWishlist` | `AddToWishlist` | tag: `wishlisted` |
| Add to cart | `add_to_cart` | `AddToCart` | `AddToCart` | tag: `added_to_cart` |
| Remove from cart | `remove_from_cart` | (custom) | (custom) | tag: `removed_from_cart` |
| View cart | `view_cart` | (custom) | (custom) | tag: `viewed_cart` |
| Begin checkout | `begin_checkout` | `InitiateCheckout` | `InitiateCheckout` | tag: `checkout_started` |
| Add shipping info | `add_shipping_info` | (custom) | (custom) | tag: `shipping_added` |
| Add payment info | `add_payment_info` | `AddPaymentInfo` | `AddPaymentInfo` | tag: `payment_info_added` |
| Place order | (varies) | (varies) | `PlaceAnOrder` | tag: `order_placed` |
| **Purchase** | **`purchase`** | **`Purchase`** | **`CompletePayment`** | tag: `purchased` |
| Refund | `refund` | (custom) | (custom) | tag: `refund_requested` |

⚠️ **CRITICAL**: TikTok uses **`CompletePayment`** not `Purchase`. Common mistake.

## Lead Generation

| Action | GA4 | Meta Pixel | TikTok | Clarity Tag |
|--------|-----|------------|--------|-------------|
| Generate lead | `generate_lead` | `Lead` | `SubmitForm` | tag: `lead_generated` |
| Contact | (custom) | `Contact` | `Contact` | tag: `contact_submitted` |
| Submit application | (custom) | `SubmitApplication` | (custom) | tag: `application_submitted` |
| Find location | (custom) | `FindLocation` | (custom) | tag: `location_searched` |
| Schedule | (custom) | `Schedule` | (custom) | tag: `scheduled` |

## Account / Subscription

| Action | GA4 | Meta Pixel | TikTok | Clarity Tag |
|--------|-----|------------|--------|-------------|
| Sign up | `sign_up` | `CompleteRegistration` | `CompleteRegistration` | tag: `signed_up` |
| Login | `login` | (custom) | (custom) | tag: `logged_in` |
| Subscribe | (custom) | `Subscribe` | `Subscribe` | tag: `subscribed` |
| Start trial | (custom) | `StartTrial` | (custom) | tag: `trial_started` |
| Customize product | (custom) | `CustomizeProduct` | (custom) | tag: `customized` |

## Engagement (Custom — no standard mappings)

These don't have native standard names — use custom + map at function level:

| Action | Canonical (snake_case) | Map to Meta as | Map to TikTok as |
|--------|--------------------------|-----------------|-------------------|
| Scroll milestones | `scroll_depth` | `ScrollDepth` (custom) | `ClickButton` + desc |
| Engaged session (2min) | `engaged_session` | `EngagedSession` (custom) | `ClickButton` + desc |
| Deep engagement (5min) | `deep_engagement` | `DeepEngagement` (custom) | `ClickButton` + desc |
| Video play | `video_play` | `VideoPlay` (custom) | `ClickButton` + desc |
| FAQ open | `faq_open` | `FAQOpen` (custom) | `ClickButton` + desc |
| CTA click | `cta_buy_click` | `CtaBuyClick` (custom) | `ClickButton` + desc |
| Form start | `form_start` | `FormStart` (custom) | `SubmitForm` |
| Form abandoned | `form_abandoned` | `FormAbandoned` (custom) | (custom) |
| Exit intent | `exit_intent_shown` | `ExitIntentShown` (custom) | `ClickButton` + desc |

## Required Parameters by Event

### View item / ViewContent
- `item_id` (required for Meta/TikTok)
- `value` + `currency` (recommended)
- `item_name`, `item_category` (recommended)

### Add to cart / AddToCart
- `item_id`, `value`, `currency` (all required)
- `quantity` (recommended)

### Begin checkout / InitiateCheckout
- `value`, `currency` (required)
- `items` (array, recommended)

### Purchase / CompletePayment
- `transaction_id` (required for dedup)
- `value`, `currency` (required)
- `items` (array, required for Meta)

### Lead / Generate Lead
- No strict requirements
- `value`, `currency` if leads have monetary value
- `content_name` to identify which lead type

## Parameter Mapping

Different platforms use different parameter names:

| Concept | GA4 | Meta Pixel | TikTok |
|---------|-----|------------|--------|
| Money value | `value` | `value` | `value` |
| Currency | `currency` | `currency` | `currency` |
| Items list | `items` (array of objects) | `contents` or `content_ids` | `contents` (array) |
| Single item ID | inside `items` | `content_ids` (array) | inside `contents` |
| Product name | `item_name` | `content_name` | `content_name` |
| Category | `item_category` | `content_category` | `content_category` |
| Quantity | inside `items` | `num_items` | inside `contents` |
| Transaction ID | `transaction_id` | `order_id` | (in description) |

## Universal Track Function (Maps All)

Use this to fire ONE event name across all platforms:

```javascript
function trackEvent(eventName, params = {}) {
  // GA4 — keep as-is (snake_case)
  if (window.gtag) {
    gtag('event', eventName, params);
  }

  // Meta Pixel — convert snake_case to PascalCase
  if (window.fbq) {
    const fbName = snakeToPascal(eventName);
    const standardFB = [
      'PageView', 'ViewContent', 'Search', 'AddToCart', 'AddToWishlist',
      'InitiateCheckout', 'AddPaymentInfo', 'Purchase', 'Lead',
      'CompleteRegistration', 'Subscribe', 'StartTrial', 'Contact',
      'FindLocation', 'Schedule', 'SubmitApplication', 'CustomizeProduct', 'Donate'
    ];

    if (standardFB.includes(fbName)) {
      fbq('track', fbName, mapToFBParams(params));
    } else {
      fbq('trackCustom', fbName, params);
    }
  }

  // TikTok Pixel — special handling for Purchase → CompletePayment
  if (window.ttq) {
    const ttName = eventName === 'purchase' ? 'CompletePayment' : snakeToPascal(eventName);
    const standardTikTok = [
      'PageView', 'ViewContent', 'AddToCart', 'AddToWishlist',
      'InitiateCheckout', 'AddPaymentInfo', 'PlaceAnOrder', 'CompletePayment',
      'Search', 'Subscribe', 'CompleteRegistration', 'Contact',
      'Download', 'SubmitForm', 'ClickButton'
    ];

    if (standardTikTok.includes(ttName)) {
      ttq.track(ttName, mapToTikTokParams(params));
    } else {
      ttq.track('ClickButton', { description: eventName });
    }
  }

  // Clarity — tag with same name
  if (window.clarity) {
    clarity('set', eventName, JSON.stringify(params).substring(0, 200));
  }
}

function snakeToPascal(str) {
  return str.split('_')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join('');
}

function mapToFBParams(params) {
  // Convert GA4 params to FB format
  const fbParams = { ...params };

  // items → content_ids
  if (params.items && Array.isArray(params.items)) {
    fbParams.content_ids = params.items.map(i => i.item_id);
    fbParams.content_type = 'product';
    fbParams.num_items = params.items.length;
    delete fbParams.items;
  }

  if (params.transaction_id) {
    fbParams.order_id = params.transaction_id;
    delete fbParams.transaction_id;
  }

  return fbParams;
}

function mapToTikTokParams(params) {
  // Convert to TikTok contents structure
  const ttParams = {
    value: params.value,
    currency: params.currency
  };

  if (params.items && Array.isArray(params.items)) {
    ttParams.contents = params.items.map(i => ({
      content_id: i.item_id,
      content_type: 'product',
      content_name: i.item_name,
      quantity: i.quantity || 1,
      price: i.price
    }));
  }

  if (params.transaction_id) {
    ttParams.description = `Transaction: ${params.transaction_id}`;
  }

  return ttParams;
}
```

## Decision Tree: Which Event Name?

```
Is action a standard ecommerce step?
├── YES → Use standard event (purchase, add_to_cart, etc.)
│   └── Better optimization, broader support
└── NO ↓
    Is it engagement (scroll, time, hover)?
    ├── YES → Custom event with descriptive snake_case name
    └── NO ↓
        Is it form-related?
        ├── YES → form_start / form_field_complete / form_complete / form_abandoned
        └── NO ↓
            Custom event — use specific verb_noun naming
```

## Common Mistakes (Cross-Platform)

❌ Using `Purchase` for TikTok (use `CompletePayment`)
❌ Using `Lead` event for non-monetary leads (no impact, just FYI)
❌ Different event names per platform (use universal function)
❌ Missing `transaction_id` on Purchase (dedup issues)
❌ Wrong currency code (`vnd`, `VND ' (trailing space)`)
❌ String values where number expected (`value: "699000"`)
❌ Empty items array (causes validation issues)

## Cross-Platform Validation

After implementation, verify:

### Meta Pixel Helper
- Each event fires with correct PascalCase name
- All required params present

### TikTok Pixel Helper
- Events fire with TikTok-specific names (especially CompletePayment)
- contents array properly structured

### GA4 Realtime
- Events appear with snake_case names
- Currency = VND
- Values are numbers

### Clarity Live
- Tags visible per session
- No PII in tag values

If all 4 platforms confirm → cross-platform tracking working.

## Migration: Adding New Standard Event Support

When FB/TikTok add new standard event, update:

1. Add to standard event list in `trackEvent` function
2. Map parameters if needed
3. Document in canonical catalog
4. Test with platform helpers
5. Update FB Aggregated Event Measurement priority if needed (iOS 14+)
