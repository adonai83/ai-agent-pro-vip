# Custom Conversions Recipes — 15 Pre-Built

15 ready-to-implement Custom Conversions for digital product businesses. Each includes setup steps + use case.

## What Are Custom Conversions

Custom Conversions = use existing pixel events + rules to create "FB-trackable" conversion goals.

Use cases:
- Optimize ads for high-intent events (not just Purchase)
- Build audiences based on specific behaviors
- Track funnel beyond standard ecommerce

## Setup Process (Universal)

For each recipe:

1. Go to https://business.facebook.com/events_manager
2. Custom Conversions → Create
3. Source: your Pixel
4. Configure rule (see each recipe)
5. Category (see each recipe)
6. Save with descriptive name

After 24-48h, available in Ads Manager as conversion target.

---

## Recipe 1: High-Intent Lead

**Use case**: Optimize ads for users who deeply engage (better quality than just clicks).

**Rule**:
- Event Name = `EngagedSession` (custom event you fire at 2 min)
- URL contains `your-domain.com`

**Category**: Lead

**Name suggestion**: `CNT_EngagedSession`

**Audience**: People who spent 2+ minutes on site

---

## Recipe 2: Pricing Section Viewer

**Use case**: Build audience of users who saw pricing (warmer for retargeting).

**Rule**:
- Event Name = `PricingViewed`
- URL contains `/sales`

**Category**: Lead

**Name suggestion**: `CNT_PricingViewer`

**Audience**: Hot retargeting pool

---

## Recipe 3: Cart Abandoner

**Use case**: Retargeting users who started checkout but didn't buy.

**Rule**:
- Event Name = `InitiateCheckout`
- BUT NOT `Purchase` (in same session/URL params)
- URL = `/checkout`

**Category**: Add to Cart

**Name suggestion**: `CNT_CartAbandoner`

**Audience**: Strong retargeting candidates

⚠️ Setup nuance: FB Custom Conversions can't easily "exclude". Use audience exclusion instead:
- Audience 1: `InitiateCheckout` (last 14 days)
- Audience 2: `Purchase` (last 14 days)
- Final: Audience 1 minus Audience 2

---

## Recipe 4: Video Watcher (75%+)

**Use case**: Audience for lookalikes (people who watched founder video deeply).

**Rule**:
- Event Name = `VideoPlayed75Percent`
- URL contains `/sales`

**Category**: Custom

**Name suggestion**: `CNT_VideoWatcher`

**Audience**: Lookalike seed candidates

---

## Recipe 5: Premium Interest (Order Bump)

**Use case**: Identify higher-LTV customers.

**Rule**:
- Event Name = `OrderBumpSelected`
- Custom Data: `bump_value` > 0

**Category**: Add to Cart

**Name suggestion**: `CNT_PremiumInterest`

**Audience**: Lookalike for premium buyers

---

## Recipe 6: Lead Magnet Lead

**Use case**: Free product audience (low quality but high volume).

**Rule**:
- URL = `/thank-you-pdf` OR `/agent-lead-magnet-thank-you`

**Category**: Lead

**Name suggestion**: `CNT_LeadMagnetLead`

**Audience**: Email list growth

---

## Recipe 7: Repeat Visitor

**Use case**: People who return — warmer audience.

**Rule**:
- Event = `PageView`
- URL contains `your-domain.com`
- Custom Data: `returning_visitor` = `true`

**Category**: Custom

**Name suggestion**: `CNT_RepeatVisitor`

⚠️ Requires custom tracking: set `returning_visitor` parameter via localStorage check on PageView.

---

## Recipe 8: Mobile Premium Browser

**Use case**: Mobile users who engage deeply (typically lower CR — find best ones).

**Rule**:
- Event = `EngagedSession`
- Custom Data: `device_type` = `mobile`

**Category**: Lead

**Name suggestion**: `CNT_MobileEngaged`

---

## Recipe 9: FAQ Reader (Solution-Aware)

**Use case**: Users who opened FAQ = solution-aware, ready for retargeting with specific objection handling.

**Rule**:
- Event = `FAQOpened`
- URL contains `/sales`

**Category**: Custom

**Name suggestion**: `CNT_FAQReader`

---

## Recipe 10: Comparison Page Viewer

**Use case**: Users comparing your product to competitors.

**Rule**:
- URL contains `/compare` OR `/vs-`

**Category**: Custom

**Name suggestion**: `CNT_Comparing`

**Audience**: High-intent, mid-funnel

---

## Recipe 11: Post-Email Click

**Use case**: Users who clicked from email campaigns — engaged subscribers.

**Rule**:
- URL contains `utm_source=email`
- Event = `PageView`

**Category**: Custom

**Name suggestion**: `CNT_EmailClicker`

---

## Recipe 12: Pre-Cart Engagement

**Use case**: Users who viewed offer but haven't clicked Buy yet.

**Rule**:
- Event = `ViewContent`
- BUT NOT `InitiateCheckout` in same session

**Category**: Custom

**Name suggestion**: `CNT_PreCart`

⚠️ Use audience subtraction (same as Recipe 3).

---

## Recipe 13: Thank-You Page Without Purchase (Tracking Verification)

**Use case**: Detect when thank-you page loads but Purchase event missing — tracking issue!

**Rule**:
- URL contains `/thank-you`
- BUT NOT `Purchase` event in same session

**Category**: Other

**Name suggestion**: `CNT_ThankYouNoTracking`

**Use**: Alerts you to tracking issues. Should be 0 when working correctly.

---

## Recipe 14: Refund Page View

**Use case**: Track refund requests for cohort analysis.

**Rule**:
- URL contains `/refund`

**Category**: Other

**Name suggestion**: `CNT_RefundRequest`

**Audience**: Exclude from acquisition campaigns

---

## Recipe 15: Premium Upsell Acceptance (OTO)

**Use case**: People who upgraded to Premium after main purchase.

**Rule**:
- Event = `Purchase`
- Custom Data: `value` >= 990000 (Premium price)

**Category**: Purchase

**Name suggestion**: `CNT_PremiumUpsell`

**Audience**: Lookalike seed for high-LTV customers

---

## Custom Conversion Naming Convention

```
[Brand]_[Category]_[Specificity]

Examples:
- CNT_Lead_EngagedSession
- CNT_Cart_Abandoner_14d
- CNT_Purchase_Premium
- CNT_Audience_FAQReader
```

Consistent naming = easier in Ads Manager.

## When to Use Standard Event vs Custom Conversion

### Use Standard Event (Purchase, InitiateCheckout, etc.) when:
- Direct ecommerce event
- FB will optimize delivery for it natively

### Use Custom Conversion when:
- Combine multiple criteria (URL + event + custom data)
- Standard event too broad (e.g., all Purchases vs Premium only)
- Track engagement-based conversions (not just transactions)
- Need URL-based filtering

## Custom Conversion Limits

- **Max per account**: 100 Custom Conversions
- **Active conversions**: 50 can be active at once
- **24-48h to populate**: New conversions need data flowing first

## Best Practices

1. **Document each Custom Conversion** — note purpose + audience source
2. **Test rule before saving** — use Test Events to verify
3. **Don't over-create** — focus on 10-15 high-impact ones
4. **Review quarterly** — retire unused
5. **Use in Audience Insights** — build lookalikes from Custom Conversions
6. **Optimize ads against high-intent ones** — Lead/EngagedSession often better than just Purchase

## How to Use in Ads Manager

1. Create campaign
2. Objective: Conversions (or Sales)
3. Ad Set → Conversion Event → select Custom Conversion
4. FB will optimize delivery for that specific conversion

## Audience Building from Custom Conversions

### Create audience from Custom Conversion
1. Audiences → Create → Custom Audience → Website
2. Source: your Pixel
3. Event: select Custom Conversion
4. Retention: 7/14/30/90 days
5. Save audience

### Then create Lookalike
1. Audiences → Create → Lookalike
2. Source: Custom Audience (above)
3. Lookalike size: 1% (most similar)
4. Country: Vietnam
5. Save

Now you have audience similar to your high-intent users.

## Common Mistakes

❌ Creating too many Custom Conversions (clutters Ads Manager)
❌ Not testing rule before saving
❌ Using vague names (`CNT_Test1` instead of descriptive)
❌ Forgetting URL filter (event fires on every page → broad audience)
❌ Not waiting 48h for data before judging
❌ Optimizing for low-volume Custom Conversions (need 50+ events/week for FB to optimize)
