---
name: event-taxonomy
description: "Event naming conventions, parameter standards, and anti-patterns for cross-platform tracking consistency"
version: 1.0.0
category: tracking
tags: [taxonomy, naming-conventions, standards, governance]
---

# Event Taxonomy Skill

## When to Use

Activate when:
- Establishing event naming conventions for project
- Auditing existing events for consistency
- Onboarding new team members to tracking standards
- Resolving event naming conflicts
- Migrating events across platforms

## Why Taxonomy Matters

Inconsistent event names = broken analytics. Examples of issues:
- `purchase` vs `Purchase` vs `purchase_complete` → can't aggregate
- `value` vs `amount` vs `price` → can't sum revenue
- PII in event names → compliance violations + deletion required

Bad taxonomy = re-tracking entire site = months of work.

## Naming Conventions

### Per-Platform Conventions

| Platform | Convention | Example |
|----------|------------|---------|
| **GA4** | snake_case | `view_item`, `begin_checkout`, `purchase` |
| **Meta Pixel** | PascalCase | `ViewContent`, `InitiateCheckout`, `Purchase` |
| **TikTok** | PascalCase | `ViewContent`, `CompletePayment` |
| **Clarity** | snake_case (custom tags) | `user_type`, `funnel_stage` |

### Mapping rule (use trackEvent function)

```
User triggers action
   ↓
Call trackEvent('snake_case_name', params)
   ↓
Function maps to platform-specific:
- GA4: snake_case (as-is)
- Meta: PascalCase
- TikTok: PascalCase (use standard if possible)
- Clarity: snake_case tag
```

This way you write event name ONCE, function handles all platforms.

### Naming Rules

**DO**:
- Use snake_case (in code)
- Be specific (`cta_buy_click` not `click`)
- Use verb_noun structure (`view_item`, `begin_checkout`)
- Match standard events when applicable
- Keep names under 40 chars

**DON'T**:
- Use spaces or special chars
- Use camelCase or kebab-case
- Be too generic (`event1`, `action`)
- Include PII (`email_submitted` OK, `john_submitted` NOT)
- Use platform-specific names in code (use universal, map at function level)

## Standard Event Catalog

Use these standard events when possible — better optimization by platforms:

### E-commerce Standard

| GA4 (snake_case) | Meta (PascalCase) | TikTok (PascalCase) | When to fire |
|-------------------|---------------------|----------------------|---------------|
| `page_view` | `PageView` | `PageView` | Page load (auto on all 3) |
| `view_item` | `ViewContent` | `ViewContent` | Product/sales page view |
| `add_to_cart` | `AddToCart` | `AddToCart` | Add to cart action |
| `begin_checkout` | `InitiateCheckout` | `InitiateCheckout` | Checkout start |
| `add_payment_info` | `AddPaymentInfo` | `AddPaymentInfo` | Payment info shown |
| `purchase` | `Purchase` | `CompletePayment` | Order complete (TikTok uses different name!) |
| `refund` | `Refund` | - | Refund processed |
| `generate_lead` | `Lead` | `SubmitForm` | Lead form submitted |
| `sign_up` | `CompleteRegistration` | `CompleteRegistration` | Account created |
| `login` | - | - | User login |

### Engagement Custom

| Event | When to fire | All-platform support |
|-------|---------------|------------------------|
| `scroll_depth` | 25/50/75/90% scroll | Yes |
| `engaged_session` | 2 min on page | Yes |
| `deep_engagement` | 5 min on page | Yes |
| `cta_click_buy` | Buy button click | Yes |
| `faq_open` | FAQ accordion click | Yes |
| `video_play` | Video starts | Yes |
| `video_25_percent` | Video 25% watched | Yes |
| `video_75_percent` | Video 75% watched | Yes |
| `form_start` | First form field focus | Yes |
| `form_email_captured` | Email entered + valid | Yes |
| `form_abandoned` | Form started, not submitted | Yes |
| `exit_intent_shown` | Exit popup appeared | Yes |
| `pricing_section_viewed` | Pricing section in view | Yes |
| `order_bump_select` | Order bump checkbox | Yes |

## Parameter Standards

### Required params per event

**view_item / ViewContent**:
```javascript
{
  item_id: 'aakp-001',        // String, unique product ID
  item_name: 'AI Agent Kit Pro', // String, human-readable name
  item_category: 'Digital',    // String, category
  value: 699000,               // Number, NOT string
  currency: 'VND'              // String, always 'VND'
}
```

**purchase / Purchase**:
```javascript
{
  transaction_id: 'TX_123',    // String, UNIQUE
  value: 699000,
  currency: 'VND',
  items: [{                    // Array of items
    item_id: 'aakp-001',
    item_name: 'AI Agent Kit Pro',
    price: 699000,
    quantity: 1
  }]
}
```

### Parameter Naming Rules

- Use snake_case (same as event names)
- Standard params: `value`, `currency`, `item_id`, `item_name`, `transaction_id`
- Custom params: descriptive snake_case (`watch_percentage`, `form_id`)
- Numbers as numbers, not strings
- Booleans as booleans

### Parameter values

- **Currency**: ALWAYS 'VND' (uppercase, 3 chars)
- **Values**: Numbers in VND (no decimals — `699000` not `699,000`)
- **IDs**: Strings, slugs (`aakp-001` not `AAKP001` or `123`)
- **Categories**: Title Case ('Digital Product' not 'digital_product')

## Anti-patterns to AVOID

### Naming anti-patterns

❌ Spaces in names: `view item` → use `view_item`
❌ Special chars: `view-item` → use `view_item`
❌ Too generic: `click`, `action`, `event1`
❌ Platform mismatch: using `Purchase` in GA4 code
❌ Too long: `the_user_has_just_completed_the_purchase_flow`
❌ Containing PII: `email_john@example.com_captured`

### Parameter anti-patterns

❌ String values that should be numbers: `value: "699000"`
❌ Inconsistent currency codes: `vnd`, `VND ', 'đồng'
❌ Missing required params: `purchase` without `value` or `currency`
❌ PII in params: `customer_email: 'john@example.com'`
❌ Inconsistent param names across events: `value` vs `amount` vs `price`

### Implementation anti-patterns

❌ Firing same event multiple times per session (inflates count)
❌ Different event names per platform (breaks aggregation)
❌ Forgetting to gate with sessionStorage (duplicate firing)
❌ Synchronous tracking calls (blocks page render)
❌ No try/catch (broken tracking breaks page)

## Taxonomy Audit Checklist

Run quarterly OR after adding 10+ new events:

- [ ] All events use snake_case in code (consistent)
- [ ] Function maps to platform-specific naming (universal pattern)
- [ ] All commerce events have value + currency
- [ ] No PII in any event params
- [ ] Currency always 'VND'
- [ ] Values are numbers, not strings
- [ ] Transaction IDs unique (no duplicates per session)
- [ ] Custom events documented (canonical list)
- [ ] Standard events used where applicable (better optimization)
- [ ] Naming reflects user intent (not technical detail)

## Reference Files

- `references/event-naming-style-guide.md` — Detailed style guide
- `references/standard-events-mapping.md` — Cross-platform mapping table
- `references/parameter-schema.md` — JSON schema for params
- `references/migration-guide.md` — Renaming existing events

## Migration Strategy (Renaming Events)

If you need to rename an event:

### Don't break history
1. Keep old event firing for 30+ days
2. Add new event firing in parallel
3. Document mapping (old → new)
4. After 30 days of data on new event → deprecate old
5. Update FB Custom Conversions to use new event

### Migration timeline
- Week 1: Plan + document mapping
- Week 2: Deploy parallel firing (old + new)
- Weeks 3-6: Collect data on new event
- Week 7: Deprecate old event (stop firing)
- Week 8: Remove old event references in dashboards

### Communication
- Notify team in advance
- Update internal documentation
- Send Slack/Telegram heads-up

## Sample Canonical Catalog (Save as project docs)

```markdown
# EVENT TAXONOMY — [Project Name]

Last updated: YYYY-MM-DD

## Standard E-commerce
| Event (snake_case) | FB Name | TikTok Name | Pages | Owner |
|---------------------|---------|---------------|-------|-------|
| page_view | PageView | PageView | All | Tracking Agent |
| view_item | ViewContent | ViewContent | /sales | Tracking Agent |
| begin_checkout | InitiateCheckout | InitiateCheckout | /checkout | Tracking Agent |
| purchase | Purchase | CompletePayment | /thank-you | Tracking Agent |
| ... | ... | ... | ... | ... |

## Custom Engagement
[List custom events]

## Custom Tags (Clarity)
[List tag names + values]

## Deprecated
| Event | Replaced by | Deprecated date |
|-------|--------------|------------------|
| old_event | new_event | 2026-01-15 |
```

## Output Format

```markdown
## Event Taxonomy Review

### Issues Found
1. [Event] uses [bad pattern] — should use [correct pattern]
2. [Event] missing required param [name]
3. ...

### Recommended Changes
| Current | Recommended | Priority |
|---------|--------------|----------|
| ... | ... | High/Med/Low |

### Migration Plan
[If renaming required]

### Documentation Update
[New canonical catalog entries to add]
```
