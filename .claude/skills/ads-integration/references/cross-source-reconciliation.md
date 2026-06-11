# Cross-Source Reconciliation

When FB Ads ≠ Clarity ≠ GA4 ≠ SePay — which to trust, and how to handle discrepancies.

## The Reconciliation Problem

Each platform counts differently:
- **FB Ads**: counts ad-attributed conversions (with 7-day click attribution)
- **GA4**: counts events fired on your site
- **Clarity**: filters bots more aggressively
- **SePay**: actual money received (source of truth for revenue)

Discrepancies are NORMAL. The question is: how much is OK?

---

## 1. TRUST PRIORITY HIERARCHY

For each metric, which source to trust:

### Revenue / Purchases
1. **SePay** (source of truth — actual money received)
2. **GA4** purchase events (most accurate ecommerce tracking)
3. **FB Ads** conversions (may inflate 10-20% via view-through)
4. **TikTok** conversions (similar to FB)

### Traffic volume
1. **GA4 sessions** (most accurate)
2. **Clarity sessions** (filters bots, may show lower)
3. **FB landing page views** (link clicks ≠ actual landings due to bouncers)

### Spend
1. **FB Ads Manager** (source of truth — what you paid)
2. **TikTok Ads Manager** (same)

### User behavior (engagement, friction)
1. **Clarity** (best for real user behavior)
2. **GA4** (good for events, mixes bots if not filtered)

### Conversion rate
1. **GA4** funnel events (most reliable)
2. **FB Ads** Pixel events (inflated by view-through)
3. **Clarity** (no purchase tracking, just behavior)

---

## 2. ACCEPTABLE DISCREPANCIES

| Comparison | Acceptable variance | Investigate threshold |
|------------|---------------------|------------------------|
| GA4 vs SePay (revenue) | within 15% | > 20% |
| FB vs SePay (revenue) | within 25% | > 35% |
| TikTok vs SePay (revenue) | within 30% | > 40% |
| GA4 sessions vs Clarity sessions | within 10% | > 20% |
| FB clicks vs GA4 sessions | within 25% | > 35% |
| GA4 vs FB purchase count | within 15% | > 25% |

If variance exceeds threshold → tracking issue, investigate.

---

## 3. WHY DISCREPANCIES HAPPEN

### Ad Blockers
- 10-20% of users have ad blockers
- Block FB Pixel + GA4 + TikTok Pixel
- Clarity may still capture (different domain)
- **Effect**: Lower numbers in tracked platforms, true count higher

### View-through Attribution (FB)
- FB credits conversions to users who saw (not clicked) ad
- 1-day view-through enabled by default
- **Effect**: FB shows MORE conversions than actually clicked

### Cross-device Tracking Loss
- User clicks ad on mobile, buys on desktop
- FB may not credit (no cross-device tracking without login)
- **Effect**: FB undercounts cross-device buyers

### Cookie Expiration
- Default 7-day click attribution
- User clicks Day 1, buys Day 10 → not attributed
- **Effect**: Long-consideration purchases lost

### Bot Filtering
- GA4 filters some bots
- Clarity filters MORE bots
- Raw FB Pixel may not filter
- **Effect**: Bot-heavy sources show inflated FB numbers

### Banking App Redirects (VN-specific)
- Customer scans VietQR
- Redirects to bank app
- Returns to thank-you page (or not)
- **Effect**: GA4 may miss purchase event

### Zalo In-App Browser
- Strips UTM parameters sometimes
- Limited JS execution
- **Effect**: Zalo traffic underattributed

---

## 4. RECONCILIATION RULES

### Rule 1: Real visitors = max(Clarity real sessions, GA4 sessions × 0.85)
```
If Clarity = 1,200 real sessions (after bot filter)
And GA4 = 1,500 sessions
Then Real visitors = max(1200, 1500 × 0.85) = max(1200, 1275) = 1275
```

### Rule 2: Real CTR = FB link clicks / FB impressions
(Don't use GA4 for CTR — different counting methodology)

### Rule 3: Real conversion count = GA4 purchase events
(Most reliable for ecommerce; verify against SePay)

### Rule 4: Real revenue = SePay actual deposits
(Only SePay is source of truth for money received)

### Rule 5: Real ROAS = SePay revenue / FB Ads spend (matched UTM source)
```
SePay revenue from utm_source=facebook this week: 45M VND
FB Ads spend this week: 15M VND
Real ROAS = 45M / 15M = 3.0x
```

(Don't trust FB-reported ROAS — likely inflated 20-30%)

---

## 5. INVESTIGATION CHECKLIST (When Discrepancies > Threshold)

### Step 1: Check tracking install
- View page source — all 4 pixels present in `<head>`?
- Test events firing (Pixel Helper, GA Debugger, Clarity Live)

### Step 2: Check ad blocker rate
- Run incognito test transaction
- Check if events fire normally
- If blocked frequently → switch to Conversions API (server-side)

### Step 3: Check attribution windows
- FB default: 7-day click + 1-day view
- GA4 default: 7-day click
- Match windows for fair comparison

### Step 4: Check date alignment
- FB uses Pacific Time by default
- GA4 set to property timezone
- Set both to Asia/Ho_Chi_Minh for consistency

### Step 5: Check currency
- FB Ads in VND
- GA4 in VND (verify Admin → Property settings)
- SePay in VND
- All must match

### Step 6: Check duplicate events
- Pixel firing twice on same page → inflated counts
- View source, search for tracker — should appear once

### Step 7: Check UTM parameters
- FB ads sending utm_source=facebook?
- GA4 capturing utm_source correctly?
- Without UTMs, attribution breaks

---

## 6. RECONCILIATION REPORT TEMPLATE

When agent runs daily report, include reconciliation section:

```markdown
## Data Reconciliation — [Date]

### Revenue check
- SePay (truth): X VND
- GA4 reported: Y VND
- Discrepancy: Z% (acceptable < 15%)

### Conversion count check
- SePay: X orders
- GA4 purchase events: Y events
- FB Ads conversions: Z (inflated by view-through)

### Traffic check
- GA4 sessions: X
- Clarity real sessions: Y (after bot filter)
- Bot-to-total ratio: Z%

### Status
[✅ All within tolerance / 🟡 Watch / 🔴 Investigate]

### Action needed (if any)
- [Specific investigation step]
```

---

## 7. PER-CHANNEL ATTRIBUTION

### True ROAS by channel
Don't trust FB-reported numbers. Calculate:

```
FB Ads
  FB spend: 15M VND (FB Ads Manager)
  GA4 revenue from utm_source=facebook: 45M VND
  Real ROAS = 45M / 15M = 3.0x

TikTok Ads
  TikTok spend: 8M VND
  GA4 revenue from utm_source=tiktok: 18M VND
  Real ROAS = 18M / 8M = 2.25x

Google Organic
  Spend: 0
  GA4 revenue from google/organic: 12M VND
  Free attribution
```

### Compare to platform-reported
| Channel | Platform-reported ROAS | Real ROAS | Inflation |
|---------|-------------------------|-----------|-----------|
| FB Ads | 4.2x | 3.0x | 40% inflated |
| TikTok | 2.8x | 2.25x | 24% inflated |

This tells you platforms inflate. Adjust your scaling decisions accordingly.

---

## 8. CACHING STRATEGY (TO AVOID API ABUSE)

### Cache TTL by source
- **Clarity**: 6 hours (10 calls/day limit)
- **GA4**: 1 hour (generous quota)
- **FB Ads**: 30 minutes (rate-limited)
- **TikTok**: 1 hour
- **SePay**: real-time (webhook events)

### Cache structure
```
~/.cnt/data/
├── 2026-05-18/
│   ├── ga4-acquisition.json
│   ├── ga4-funnel.json
│   ├── clarity-yesterday.json
│   ├── fb-ads-yesterday.json
│   ├── tiktok-ads-yesterday.json
│   ├── sepay-orders.json
│   └── reconciliation-report.md
├── 2026-05-17/
│   └── ...
```

### Cache invalidation
- If reconciliation shows > 30% discrepancy → invalidate + refetch
- If user explicitly says "fresh data" → invalidate

---

## 9. WHEN TO USE SERVER-SIDE TRACKING

If client-side tracking discrepancy is consistently > 20%, consider server-side:

### Meta Conversions API
- Server-side purchase events
- Bypasses ad blockers
- More accurate attribution
- See `pixel-codes-library.md` for code

### TikTok Events API
- Same concept
- Recommended when scaling spend > 30M VND/month

### GA4 Measurement Protocol
- Server-side GA4 events
- For high-volume sites where 10-20% loss is significant

### Cost vs benefit
- Setup time: 4-8 hours per platform
- Maintenance: ongoing
- Benefit: 10-30% more accurate attribution
- **Worth it when**: spending > 30M VND/month on ads

For smaller VN solopreneur: client-side fine. Just account for discrepancy.

---

## 10. EXAMPLE: SOLVING A DISCREPANCY

### Scenario
- SePay: 20 orders yesterday
- GA4 purchase events: 14 events (30% discrepancy)
- FB Ads conversions: 18 (close to GA4)

### Investigation

**Hypothesis 1**: GA4 missing some purchases
- Check thank-you page tracking → is purchase event firing on every conversion?
- View source thank-you page → script present?
- Test with own purchase → fires?

**Hypothesis 2**: Some buyers came from non-tracked sources
- Direct typing URL
- Zalo browser (strips UTM)
- WhatsApp share

**Hypothesis 3**: Banking app redirect issue
- Customer pays via VietQR
- Redirects to bank app
- Doesn't return to thank-you page
- GA4 misses purchase event

### Resolution

If Hypothesis 3 confirmed:
1. Use server-side GA4 (Measurement Protocol)
2. Trigger purchase event from Apps Script webhook (when SePay confirms)
3. Result: GA4 = SePay (1:1 attribution)

---

## 11. SETTING USER EXPECTATIONS

When showing reports to user, always note:

> "Tracking variance 5-15% là bình thường (ad blockers + cookie consent).
> Real revenue = SePay only.
> ROAS reported bởi FB inflates 15-30% so với thực tế.
> Em adjust scaling decisions theo Real ROAS."

This prevents misunderstanding and builds trust.

---

## 12. KEY TAKEAWAYS

1. **Discrepancies are normal** — 5-15% variance acceptable
2. **SePay is truth** for revenue/orders
3. **GA4 is best** for funnel + attribution
4. **Clarity is best** for behavior + friction
5. **FB/TikTok ads numbers inflate** 15-30% — discount accordingly
6. **Always reconcile** before making big scaling decisions
7. **Server-side tracking** when scale demands (> 30M VND/mo ads)
