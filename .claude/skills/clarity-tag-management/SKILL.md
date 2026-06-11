---
name: clarity-tag-management
description: "Manage Microsoft Clarity custom tags for session segmentation, user identification, and behavioral filtering"
version: 1.0.0
category: tracking
tags: [clarity, custom-tags, segments, session-filter]
---

# Clarity Tag Management Skill

## When to Use

Activate when:
- Setting up custom tags for session segmentation
- Filtering recordings by user behavior or attribute
- Identifying high-value or problem user segments
- Tagging A/B test variants
- Setting up Clarity → GA4 integration

## What Are Clarity Tags?

Custom metadata attached to sessions. Let you:
- Filter recordings (e.g., "show only buyer sessions")
- Build segments (e.g., "mobile + iOS + buyers")
- Cross-reference with GA4 / FB Ads
- Identify patterns by user type

## Tag Patterns

### Pattern 1: User Type Tags

```javascript
// On thank-you page (post-purchase)
if (window.clarity) {
  clarity('set', 'user_type', 'buyer');
}

// On lead magnet thank-you page
if (window.clarity) {
  clarity('set', 'user_type', 'lead');
}

// On any page (visitor)
if (window.clarity) {
  clarity('set', 'user_type', 'visitor');
}
```

### Pattern 2: Funnel Stage Tags

```javascript
// On landing page
clarity('set', 'funnel_stage', 'awareness');

// On sales page
clarity('set', 'funnel_stage', 'consideration');

// On checkout page
clarity('set', 'funnel_stage', 'decision');

// On thank-you page
clarity('set', 'funnel_stage', 'customer');
```

### Pattern 3: Traffic Source Tags

```javascript
// On any page (capture once)
const params = new URLSearchParams(window.location.search);
const source = params.get('utm_source');
const campaign = params.get('utm_campaign');

if (source && window.clarity) {
  clarity('set', 'traffic_source', source);
  if (campaign) {
    clarity('set', 'campaign', campaign);
  }
}
```

### Pattern 4: Engagement Quality Tags

```javascript
// After 2 minutes
setTimeout(() => {
  if (window.clarity) {
    clarity('set', 'engagement_quality', 'engaged');
  }
}, 120000);

// After 5 minutes
setTimeout(() => {
  if (window.clarity) {
    clarity('set', 'engagement_quality', 'highly_engaged');
  }
}, 300000);

// After viewing pricing section
const pricingEl = document.querySelector('#pricing');
if (pricingEl) {
  const obs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      clarity('set', 'reached_pricing', 'true');
      obs.disconnect();
    }
  });
  obs.observe(pricingEl);
}
```

### Pattern 5: A/B Test Tags

```javascript
// Determine variant
const variant = determineVariant(); // 'A' or 'B'

if (window.clarity) {
  clarity('set', 'test_variant', variant);
  clarity('set', 'test_name', 'hero_headline_v2');
}
```

### Pattern 6: Product Interest Tags

```javascript
// When user clicks specific product/agent-offer
document.querySelectorAll('[data-product-id]').forEach(el => {
  el.addEventListener('click', () => {
    clarity('set', 'interested_product', el.dataset.productId);
  });
});
```

### Pattern 7: Device Quality Tags

```javascript
// Network speed
if (navigator.connection) {
  clarity('set', 'connection_type', navigator.connection.effectiveType);
}

// Memory
if (navigator.deviceMemory) {
  clarity('set', 'device_memory', `${navigator.deviceMemory}GB`);
}
```

## Filtering Recordings by Tags

### In Clarity Dashboard

1. Go to Recordings tab
2. Click "Filter"
3. Add custom filter:
   - Type: Custom Tag
   - Tag name: e.g., `user_type`
   - Value: e.g., `buyer`

### Recommended filter combinations

**"Why do buyers convert?"**
- user_type = buyer
- Watch 10 recordings → find patterns

**"Why do high-engagement users bounce?"**
- engagement_quality = highly_engaged
- + Bounce flag

**"Mobile checkout issues"**
- Device = Mobile
- funnel_stage = decision
- + Form abandoned

**"FB Ads vs TikTok behavior"**
- traffic_source = facebook
- vs
- traffic_source = tiktok

## Identifying Users (Hashed)

For logged-in users, identify with hashed ID:

```javascript
// IMPORTANT: Never pass plain PII (email, phone)
// Use SHA-256 hash

async function hashSHA256(input) {
  if (!input) return '';
  const normalized = input.toLowerCase().trim();
  const buffer = new TextEncoder().encode(normalized);
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// When user logs in
if (loggedInUser && window.clarity) {
  const userIdHashed = await hashSHA256(loggedInUser.id);
  clarity('identify', userIdHashed);
}
```

## Tag Naming Conventions

### Good tag names
- `user_type` (not `userType` or `user-type`)
- `funnel_stage`
- `traffic_source`
- `engagement_quality`
- `test_variant`

### Bad tag names
- ❌ Too generic: `type`, `stage`, `quality`
- ❌ Camel case: `userType` (inconsistent with snake_case convention)
- ❌ Contains PII: `user_email`, `customer_phone`
- ❌ Too long: `the_quality_of_user_engagement_on_this_page`

## Tag Values: Use Standardized Vocabulary

### user_type values
- `visitor` (just browsing)
- `lead` (gave email)
- `buyer` (purchased)
- `repeat_buyer` (purchased > 1)
- `churned` (was buyer, stopped)

### funnel_stage values
- `awareness`
- `interest`
- `consideration`
- `decision`
- `customer`
- `advocate`

### engagement_quality values
- `quick_bounce` (< 30s)
- `casual` (30s-2min)
- `engaged` (2-5min)
- `highly_engaged` (5min+)

## Reference Files

- `references/tag-pattern-cookbook.md` — 30+ tag patterns
- `references/segment-recipes.md` — Pre-built segment filters
- `references/clarity-ga4-integration.md` — Cross-platform analysis
- `references/recording-watch-protocol.md` — How to watch + analyze

## Best Practices

1. **Tag once, use forever** — set tags as early as possible in session
2. **Standardize vocabulary** — same values across team / time
3. **Never PII** — hash everything before tagging
4. **Limit tags per session** — too many = noise; aim 3-7 per session
5. **Document tag taxonomy** — keep canonical list updated
6. **Test in Clarity Live** — verify tags appear in real-time

## Anti-patterns to AVOID

❌ Tagging user email directly (`user_email: john@example.com`)
❌ Generic tag names (`tag1`, `value`)
❌ Inconsistent values (`buyer` and `Buyer` in same project)
❌ Too many tags (50+ per session = noise)
❌ Skipping tags (no filtering possible later)
❌ Tags with special characters (`user:type`, `user/type`)

## Output Format

```markdown
## Clarity Tag Setup: [Use Case]

### Tags to add
- `tag_name_1`: [value or condition]
- `tag_name_2`: [value or condition]

### Where to fire
- Page: [URL]
- Trigger: [event / page load / time / etc.]

### Code
```javascript
[implementation]
```

### Recommended segment filter
After 24h data collection:
- Filter: tag_name = value
- Watch 10 recordings
- Look for: [pattern hypothesis]

### Privacy check
✅ No PII (hashed IDs only)
✅ Standardized vocabulary
✅ Will work with existing segments
```
