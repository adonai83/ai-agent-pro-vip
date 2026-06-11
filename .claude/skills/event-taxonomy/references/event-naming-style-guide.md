# Event Naming Style Guide

Detailed conventions for event names across GA4, Meta Pixel, TikTok Pixel, Clarity tags.

## Universal Naming Convention

Use **snake_case** as the canonical (source) form. Map to platform-specific automatically.

### Examples

| ✅ Good | ❌ Bad |
|---------|---------|
| `view_item` | `viewItem`, `view-item`, `ViewItem` |
| `begin_checkout` | `BeginCheckout`, `beginCheckout` |
| `cta_buy_click` | `ctaBuyClick`, `cta-buy-click` |
| `scroll_depth` | `scrollDepth`, `scroll-depth` |

## Per-Platform Mapping

| Code (canonical) | GA4 | Meta Pixel | TikTok | Clarity |
|---------|-----|------------|--------|---------|
| `view_item` | `view_item` | `ViewContent` | `ViewContent` | tag: `view_item` |
| `purchase` | `purchase` | `Purchase` | **`CompletePayment`** | tag: `purchase` |
| `cta_buy_click` | `cta_buy_click` | `CtaBuyClick` (custom) | `ClickButton` + desc | tag: `cta_buy_click` |

Map at function level (see html-event-injection skill):
```javascript
function trackEvent(eventName, params) {
  // Auto-converts snake_case → PascalCase for FB/TikTok
  // Keeps snake_case for GA4 + Clarity
}
```

## Naming Rules

### Rule 1: snake_case for code

✅ `add_to_cart`
❌ `addToCart`, `add-to-cart`, `AddToCart`

### Rule 2: Verb_noun structure

✅ `view_item`, `begin_checkout`, `submit_form`
❌ `item_view`, `checkout`, `form_thing`

Pattern: `[action verb]_[object]`

### Rule 3: Specific over generic

✅ `cta_buy_click` (specific button)
❌ `click` (vague), `button_click` (which button?)

Pattern: `[modifier]_[verb]_[object]` when needed for clarity

### Rule 4: Length 10-40 chars

- Too short: `click`, `view` (vague)
- Just right: `view_item`, `cta_buy_click`, `scroll_depth_75`
- Too long: `the_user_has_clicked_the_buy_now_button`

### Rule 5: No special characters

✅ `form_complete`
❌ `form-complete`, `form.complete`, `form/complete`, `form complete`

Only `_` and alphanumeric.

### Rule 6: Lowercase only

✅ `purchase`
❌ `Purchase`, `PURCHASE`, `pUrChAsE`

### Rule 7: No PII

✅ `email_captured` (event)
❌ `email_john@example.com_captured` (PII in event name)

### Rule 8: Match standard when applicable

Standard events FB/TikTok/GA4 supports natively → use them.

✅ `purchase` (becomes `Purchase` for FB)
❌ `purchase_complete`, `order_placed`, `transaction_done` (custom, less optimized)

### Rule 9: Singular over plural

✅ `item_viewed`
❌ `items_viewed`

Exception: when truly plural (`items_purchased: 3`)

### Rule 10: No "did" or "ed" tense (for events)

✅ `purchase` (event = act of purchasing)
❌ `did_purchase`, `purchase_complete_did`

Exception: completion clarity sometimes needs it.

## Parameter Naming

### Required structure

```javascript
{
  // Snake case keys
  item_id: 'aakp-001',         // string
  item_name: 'AI Agent Kit',   // string
  value: 699000,               // NUMBER
  currency: 'VND',             // string (ISO code)
  quantity: 1,                 // integer
  transaction_id: 'TX_ABC'     // string, unique
}
```

### Parameter naming conventions

- `_id` suffix for IDs: `item_id`, `transaction_id`, `user_id`
- `_name` suffix for human-readable: `item_name`, `category_name`
- `_value` not `_amount` (consistency)
- `_count` for integers: `items_count`, `errors_count`
- `_ms` suffix for milliseconds: `duration_ms`, `load_time_ms`
- `_percent` for percentages: `scroll_percent`, `completion_percent`

### Value type rules

- Numbers as numbers: `value: 699000` (NOT `value: "699000"`)
- Booleans as booleans: `is_returning: true` (NOT `is_returning: "true"`)
- IDs as strings: `transaction_id: "TX_ABC"` (NOT `transaction_id: 12345`)
- Arrays for lists: `items: [{...}, {...}]`

### Currency convention

- ALWAYS `'VND'` for Vietnamese business
- Uppercase, 3 chars (ISO 4217)
- Never `'vnd'`, `'VND '`, `'đồng'`, `'dong'`

## Custom Event Naming

When event doesn't fit standard, use these patterns:

### Engagement events
- `scroll_depth` (with depth param)
- `engaged_session` (2 min)
- `deep_engagement` (5 min)
- `time_on_page` (varies)

### Interaction events
- `cta_buy_click`
- `cta_secondary_click`
- `faq_open`
- `tab_switch`
- `tooltip_show`
- `share_click`

### Video events
- `video_play`
- `video_pause`
- `video_25_percent`
- `video_75_percent`
- `video_complete`

### Form events
- `form_start`
- `form_field_complete`
- `form_field_error`
- `form_email_captured`
- `form_abandoned`
- `form_complete`

### Page behavior
- `pricing_section_viewed`
- `exit_intent_shown`
- `quick_bounce`

## Anti-Patterns

### Generic names
❌ `event1`, `action`, `interaction`, `track_thing`
✅ Specific descriptive names

### Inconsistent
❌ Mixing `_view` and `viewed` in same project
✅ Pick one pattern, use everywhere

### Platform-specific in code
❌ Using `Purchase` (PascalCase) in your JavaScript
✅ Use canonical `purchase`, map at function level

### Including details that should be params
❌ `purchase_aakp_001_699000`
✅ `purchase` event with `item_id: 'aakp-001'`, `value: 699000` params

## Enforcement

### Code review checklist
- [ ] Event names snake_case?
- [ ] Specific (not generic)?
- [ ] Standard event used when applicable?
- [ ] Params follow naming conventions?
- [ ] No PII in event/param names?
- [ ] Currency always 'VND'?
- [ ] Numbers as numbers?

### Automated checks
```javascript
function validateEventName(name) {
  // Snake case only
  if (!/^[a-z][a-z0-9_]*$/.test(name)) {
    console.warn(`Bad event name: ${name}. Use snake_case.`);
    return false;
  }

  // Length check
  if (name.length < 4 || name.length > 40) {
    console.warn(`Event name length: ${name}`);
  }

  return true;
}

// Wrap trackEvent
const originalTrack = trackEvent;
trackEvent = function(name, params) {
  if (validateEventName(name)) {
    originalTrack(name, params);
  }
};
```

## Migration: Renaming Existing Events

If you have legacy events to rename:

### Step 1: Parallel fire (30 days)
Fire both old and new event names together:
```javascript
function trackEvent(eventName, params) {
  // New name
  gtag('event', eventName, params);

  // Old name (for backward compat — temporary)
  if (legacyMapping[eventName]) {
    gtag('event', legacyMapping[eventName], params);
  }
}
```

### Step 2: Update dashboards (Day 14-30)
Switch GA4 reports, FB Custom Conversions to new names.

### Step 3: Stop old events (Day 30+)
Remove legacy mapping. Old data preserved historically.

### Step 4: Document
Add to migration log: old → new, migration date.

## Documentation Template

Save canonical event catalog:

```markdown
# Event Taxonomy — Last Updated YYYY-MM-DD

## Standard Events (FB/TikTok/GA4 alignment)

| Code Name | GA4 | Meta | TikTok | Required Params | Pages |
|-----------|-----|------|--------|------------------|-------|
| view_item | view_item | ViewContent | ViewContent | item_id, value, currency | /sales |
| ... | ... | ... | ... | ... | ... |

## Custom Events

| Code Name | Use Case | Required Params | Pages |
|-----------|----------|------------------|-------|
| engaged_session | 2 min on page | duration_seconds | All |
| cta_buy_click | Buy button click | location, value | /sales |
| ... | ... | ... | ... |

## Deprecated Events

| Old Name | New Name | Deprecated Date |
|----------|----------|------------------|
| purchase_complete | purchase | 2026-01-15 |
| ... | ... | ... |
```

Keep this updated quarterly.

## Quality Standards

### Before adding new event:
- [ ] Does standard event exist? → use that
- [ ] Is naming snake_case + verb_noun?
- [ ] Is it 10-40 chars?
- [ ] No PII in name?
- [ ] Documented in canonical catalog?
- [ ] Test fires correctly across all 4 platforms?
- [ ] No duplicate firing per session?

If all yes → ship.
