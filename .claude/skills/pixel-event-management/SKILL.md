---
name: pixel-event-management
description: "Manage Meta Pixel + TikTok Pixel event catalog, Custom Conversions, event configuration in platform UI"
version: 1.0.0
category: tracking
tags: [meta-pixel, tiktok-pixel, custom-conversions, events-manager]
---

# Pixel Event Management Skill

## When to Use

Activate when:
- Auditing Meta Pixel / TikTok Pixel event catalog
- Setting up Custom Conversions in FB Events Manager
- Configuring event priority (Aggregated Event Measurement)
- Diagnosing pixel firing issues
- Optimizing events for FB / TikTok ad delivery

## Pixel Event Catalog

### Meta Pixel Standard Events (use exact names)

| Event | Use Case | Required Params |
|-------|----------|-----------------|
| **PageView** | Page load | (auto) |
| **ViewContent** | Product/sales page view | content_ids, value, currency |
| **AddToCart** | Add to cart | content_ids, value, currency |
| **InitiateCheckout** | Start checkout | value, currency |
| **AddPaymentInfo** | Payment info shown | value, currency |
| **Purchase** | Order complete | content_ids, value, currency, order_id |
| **Lead** | Lead form submitted | (value optional) |
| **CompleteRegistration** | Account created | (value optional) |
| **Subscribe** | Subscription | value, currency, predicted_ltv |
| **StartTrial** | Trial started | value, currency |
| **Contact** | Contact form | - |

### Meta Pixel Custom Events (your own naming)

Use `fbq('trackCustom', 'EventName', params)` for events not in standard list.

Examples:
- `EngagedSession` (2+ min on site)
- `ScrolledToPricing` (saw offer)
- `FAQOpened` (specific objection)
- `VideoPlayed` (founder video)
- `OrderBumpSelected` (upsell signal)

### TikTok Pixel Standard Events

| Event | Use Case |
|-------|----------|
| **PageView** | Page load (auto) |
| **ViewContent** | Product view |
| **AddToCart** | Add to cart |
| **InitiateCheckout** | Start checkout |
| **AddPaymentInfo** | Payment shown |
| **CompletePayment** | Purchase (TikTok uses this, not "Purchase") |
| **SubmitForm** | Form submission |
| **Search** | Search action |
| **AddToWishlist** | Wishlist add |
| **Contact** | Contact action |
| **Subscribe** | Subscribe |
| **Download** | Download action |
| **CompleteRegistration** | Account created |
| **Click** | Custom click |

## Setting Up Custom Conversions (FB)

### Why use Custom Conversions
- Optimize ads for specific high-intent events (not just Purchase)
- Build audience based on event triggers
- Track funnel beyond standard ecommerce

### Setup steps

1. **Verify event fires** (use Test Events in Events Manager)
2. Go to https://business.facebook.com/events_manager
3. Click "Custom Conversions" → "Create"
4. Configure:
   - **Source**: Your Pixel
   - **Conversion event**: pick standard event OR rule
   - **Rule** (if custom):
     - Event Name = `EngagedSession`
     - OR URL contains `/agent-sales-page`
     - AND other filters
   - **Category**: e.g., "Lead" or "Custom"
   - **Conversion value** (optional)
5. Save with descriptive name (e.g., "CNT_EngagedSession_HighIntent")

### Recommended Custom Conversions for Digital Product

| Custom Conversion | Rule | Use Case |
|-------------------|------|----------|
| **High Intent Lead** | EngagedSession event | Optimize for engaged users |
| **Pricing Viewer** | ScrolledToPricing event | Audience for retargeting |
| **Cart Abandoner** | InitiateCheckout but NOT Purchase | Retargeting |
| **Video Watcher** | VideoPlayed 75%+ | Lookalike seed |
| **Premium Interest** | OrderBumpSelected | High-LTV audience |
| **Lead Magnet Lead** | URL = /thank-you-lead | Free product audience |

## Aggregated Event Measurement (iOS 14+ Era)

### Why it matters
- iOS 14+ users opt out of tracking by default
- FB limits to 8 events per domain
- You MUST prioritize events

### Configuration

1. Events Manager → Aggregated Event Measurement → Domain Settings
2. Verify domain
3. Configure 8 events per domain (priority 1 = highest)

### Recommended priority order

| Priority | Event | Why |
|----------|-------|-----|
| 1 (highest) | Purchase | Most important — actual revenue |
| 2 | InitiateCheckout | Strong intent |
| 3 | AddToCart | Mid-funnel intent |
| 4 | AddPaymentInfo | Pre-conversion |
| 5 | ViewContent | Audience building |
| 6 | EngagedSession (custom) | High-intent users |
| 7 | Lead | Lead capture |
| 8 (lowest) | PageView | Lowest weight |

Why this order: FB attributes higher-priority events first. iOS users limited to top 8.

## Testing Pixel Events

### Method 1: Meta Pixel Helper (browser extension)
- Install Chrome extension
- Visit page
- Click icon → see all events firing

### Method 2: Events Manager Test Events
- Events Manager → your Pixel → Test Events
- Enter test URL
- Visit URL → trigger events
- Events appear in real-time table

### Method 3: Console testing
```javascript
// In browser console
fbq && fbq('track', 'PageView');  // Should fire
typeof fbq === 'function';        // Should be true
```

### TikTok testing
- TikTok Pixel Helper (Chrome extension)
- TikTok Ads Manager → Events Manager → Test Events

## Common Issues & Fixes

### "Pixel Helper shows red error"

Check:
- Pixel ID correct
- Script in `<head>` not `<body>`
- No JavaScript errors blocking script load
- No ad blocker active

### "Events fire but don't appear in dashboard"

- Wait 24-48h (reports update slowly)
- Check date range filter
- Verify event marked as conversion (if applicable)
- Test in Events Manager Test Events first

### "Purchase event fires twice"

- Page refresh triggers re-fire
- Solution: use sessionStorage to gate

### "Wrong values in events"

- Check currency = "VND"
- Check value is number, not string
- Check item_id matches FB product catalog (if applicable)

### "iOS 14+ users not tracked"

- Expected — 20-50% of users opted out
- Use Conversions API (server-side) to recover
- Aggregated Event Measurement helps

## Reference Files

- `references/meta-pixel-standard-events.md` — Full standard event spec
- `references/tiktok-pixel-events.md` — TikTok event spec
- `references/custom-conversions-recipes.md` — 15 Custom Conversions for digital products
- `references/aggregated-event-measurement-guide.md` — iOS 14+ optimization

## Best Practices

1. **Use standard events when possible** (FB optimizes better)
2. **Custom events for non-standard actions** (engagement, scroll, etc.)
3. **Always include value + currency** for commerce events
4. **Test in Events Manager Test Events** before deploying ads
5. **Set up Aggregated Event Measurement** for iOS users
6. **Configure Custom Conversions** for high-intent events
7. **Verify event firing** weekly during ad campaigns

## Anti-patterns to AVOID

❌ Using "Purchase" for non-purchase events
❌ Skipping currency on commerce events
❌ Generic custom event names ("Event1", "Click")
❌ Firing events from server without server-side pixel
❌ Not setting up Aggregated Event Measurement (loses iOS data)
❌ Tracking too many events (use 8 priority limit wisely)

## Output Format

```markdown
## Pixel Event Setup: [Event Name]

### Meta Pixel
- Event type: [Standard / Custom]
- Event name: [exact spelling]
- Required params: [list]
- Where it fires: [pages + trigger]

### TikTok Pixel
- Event type: [Standard / Custom]
- Event name: [TikTok equivalent]
- Adaptation notes: [if different from Meta]

### Custom Conversion (if applicable)
- Rule: [URL + event filter]
- Suggested name: [CNT_EventName]
- Optimization target: [Yes/No for ads]

### Testing
1. Pixel Helper verification
2. Test Events submission
3. Production verification 24h after deploy

### Aggregated Event Measurement
- Priority slot: [1-8]
- Justification: [why this priority]
```
