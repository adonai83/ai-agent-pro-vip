# Tracking Validation Checklist

After installation, verify each tracker actually captures data. Don't skip this — broken tracking = wasted ad spend.

## Universal Validation Approach

### Step 1: Use incognito mode
Always test in incognito/private browsing window. Why:
- Your normal browser may have ad blockers
- Your IP may be excluded from analytics
- Cached versions may interfere

### Step 2: Test full user journey
Don't just check page load — fire ALL events:
1. Land on homepage
2. Navigate to sales page
3. Click Buy button (or test button)
4. Complete checkout with small amount
5. Land on thank-you page

### Step 3: Verify in each platform
Each platform has real-time validator. Use them.

---

## Platform 1: GA4 Validation

### Real-time check
1. Go to GA4 → Reports → Realtime
2. Visit your site in incognito (different device if possible)
3. Within 30 seconds, you should see "1 user in last 30 minutes"
4. Events section: should see "page_view"

### DebugView check (most thorough)
1. Install Chrome extension: "GA Debugger"
2. Activate extension on your site
3. GA4 → Admin → DebugView
4. Trigger events on your site
5. Watch them appear in real-time with all parameters

### Conversion event validation
- Trigger purchase event with test data
- GA4 → Reports → Engagement → Events
- Within 24 hours, should see event with `event_count: 1`
- Reports → Engagement → Conversions
- After marking as conversion: should see conversion count

### Common GA4 issues

**"Realtime shows 0 users"**
- Wait 60 seconds (slight delay)
- Check ad blocker not blocking analytics.google.com
- Verify Measurement ID matches exactly

**"Events not showing in reports"**
- Reports take 24-48h to populate (only Realtime is instant)
- Event must fire at least once with all required parameters
- Currency must be set (or revenue won't track)

**"Wrong values"**
- Check Property Settings → Currency = VND
- Check event params include value as NUMBER not string

### Validation checklist
- [ ] Realtime shows visitor within 30s
- [ ] page_view fires on every page load
- [ ] view_item fires on sales page
- [ ] begin_checkout fires on Buy click
- [ ] purchase fires on thank-you page
- [ ] Currency = VND
- [ ] Conversions marked
- [ ] Time zone = Asia/Ho_Chi_Minh

---

## Platform 2: Microsoft Clarity Validation

### Live view check
1. Clarity dashboard → "Live" tab (top right)
2. Visit your site in incognito
3. Should see "1 active session" within 1 minute

### Recording check
- Click "Recordings" tab
- Wait 10-15 minutes after your test session
- Find your session
- Click → watch playback
- Verify: scroll, clicks, time on page accurate

### Heatmap check
- Click "Heatmaps" tab
- Pick a page → wait for heatmap to render
- May take 24-48 hours for meaningful heatmap (needs traffic volume)

### Common Clarity issues

**"No sessions appearing"**
- Project ID typo (10 lowercase letters/numbers)
- Script not loading (View Source → search for "clarity")
- Ad blocker blocking www.clarity.ms

**"All my own visits showing"**
- Use Settings → Filters → IP exclusion
- Or use Clarity Chrome extension to mark sessions

**"Sensitive data captured"**
- Settings → Masking → add CSS selectors
- Verify password inputs masked

### Validation checklist
- [ ] Live tab shows visitor
- [ ] Recordings playable
- [ ] Mobile sessions captured separately
- [ ] Privacy masking working (no sensitive data in recordings)
- [ ] Heatmap building (give it 48h)

---

## Platform 3: Facebook Pixel Validation

### Pixel Helper extension
1. Install Chrome extension: "Meta Pixel Helper"
2. Visit your site
3. Click extension icon
4. Should show green with Pixel ID and events listed

### Events Manager check
1. FB Business → Events Manager → Pixels
2. Select your pixel
3. Test Events tab → enter your test URL
4. Visit URL → trigger events
5. Events should appear in Test Events table within 30 seconds

### Domain verification (recommended)
- Events Manager → Settings → Domains
- Add your domain
- Verify via meta tag, DNS, or file upload
- Why: prevents ad spending on hijacked domains

### Common FB Pixel issues

**"Pixel Helper shows no events"**
- Script not in `<head>`
- Pixel ID typo
- Ad blocker

**"Events fire but show 'No Pixel ID'"**
- fbq('init', ...) not called before fbq('track', ...)
- Order matters

**"Test event works but purchase doesn't"**
- Thank-you page may not have script
- Check Network tab for tr?id= requests

### Validation checklist
- [ ] Pixel Helper green on every page
- [ ] PageView fires on landing
- [ ] ViewContent fires on sales page
- [ ] InitiateCheckout fires on Buy click
- [ ] Purchase fires on thank-you with VND value
- [ ] Domain verified
- [ ] Custom Conversions configured (for ad campaigns)

---

## Platform 4: TikTok Pixel Validation

### TikTok Pixel Helper
1. Install Chrome extension: "TikTok Pixel Helper"
2. Visit your site
3. Should show your Pixel ID and events firing

### Events Manager check
1. TikTok Ads Manager → Assets → Events
2. Click your pixel
3. Test Events tab
4. Trigger events on your site
5. Should appear within 30-60 seconds

### Common TikTok Pixel issues

**"Pixel Helper shows yellow/red"**
- Script issue, check console errors
- Verify Pixel ID format (CXXX... letters + numbers)

**"Events not in Test Events"**
- Wait longer (TikTok slower than FB sometimes)
- Use "ttq.track('TestEvent')" to verify connection

**"Currency wrong"**
- Always include `currency: 'VND'` in events
- TikTok defaults to USD if not specified

### Validation checklist
- [ ] TikTok Pixel Helper green
- [ ] PageView on every page
- [ ] ViewContent on sales page
- [ ] InitiateCheckout on Buy click
- [ ] CompletePayment on thank-you
- [ ] Currency = VND
- [ ] Standard events match TikTok's expected names

---

## End-to-End Validation Test

### Test Purchase Flow (recommended weekly)

1. **Setup**: Have small amount ready (10k-50k VND for test transaction)

2. **Open all 4 validators**:
   - GA4 Realtime tab
   - Clarity Live tab
   - FB Events Manager Test Events
   - TikTok Events Manager Test Events

3. **Open site in incognito**

4. **Walk through full funnel**:
   - Visit homepage → check page_view fires in all 4
   - Navigate to sales page → check ViewContent/view_item fires
   - Click Buy → check InitiateCheckout/begin_checkout fires
   - Make real small payment → check Purchase/purchase/CompletePayment fires

5. **Verify within 5 minutes**:
   - GA4: 4 events visible in Realtime
   - Clarity: session recording playable
   - FB: 4 events in Test Events
   - TikTok: 4 events in Test Events

6. **Reconcile values**:
   - All platforms should show same value (10k or test amount)
   - Same currency (VND)
   - Same transaction_id (helps debugging)

### If anything fails

**1 of 4 fails**:
- Check that specific platform's pixel installation
- Re-check Pixel ID
- View page source for tracker script

**2+ fail**:
- Likely common script error
- Check JavaScript console for errors (F12)
- Test in different browser

**All 4 fail**:
- Ad blocker on test browser
- Or site offline / wrong URL
- Test in different network

---

## Validation Cadence

### After install
- Full E2E test (30 min)
- Document results
- Fix any issues

### Weekly (5 min)
- Check Realtime for each platform
- Verify yesterday's purchase count matches across platforms (within 10-15%)

### Monthly (30 min)
- Full E2E test
- Cookie consent compliance check
- Privacy masking review (Clarity)
- Token expiry check (will need rotation)

### Quarterly (1 hour)
- Audit event firing across all platforms
- Compare data sources for discrepancies
- Update privacy policy if needed

---

## Discrepancy Tolerances

Different platforms count slightly differently. Acceptable variance:

| Comparison | Acceptable | Investigation needed |
|------------|------------|----------------------|
| GA4 vs SePay (revenue) | within 15% | > 20% |
| FB vs GA4 (conversions) | within 20% | > 30% |
| TikTok vs GA4 | within 25% | > 35% |
| Clarity sessions vs GA4 sessions | within 10% | > 15% |

Why differences:
- Ad blockers
- Cookie rejection (consent banners)
- Different attribution windows
- Bot filtering differences
- Browser/device variations

If discrepancy > tolerance, investigate:
- Tracker fires correctly?
- Events properly mapped?
- Currency / value formatting consistent?

---

## Validation Sign-off Template

After validation complete, document:

```markdown
# Tracking Validation Sign-off

**Date**: [date]
**Site**: [URL]
**Tested by**: [name]

## GA4 (Property: G-XXXXXXXXXX)
- [x] Pixel installed and verified via Realtime
- [x] page_view firing on all pages
- [x] view_item firing on sales page
- [x] begin_checkout firing on Buy click
- [x] purchase firing on thank-you
- [x] Time zone: Asia/Ho_Chi_Minh
- [x] Currency: VND

## Microsoft Clarity (Project: xxxxxxx)
- [x] Script installed
- [x] Live tab confirms session
- [x] Recording playable
- [x] Sensitive data masked

## FB Pixel (ID: 12345678901234)
- [x] Pixel Helper green
- [x] Events in Test Events tab
- [x] Domain verified
- [x] Custom Conversions configured

## TikTok Pixel (ID: CXXXXXXX)
- [x] TikTok Pixel Helper green
- [x] Events in Test Events tab
- [x] Currency = VND

## E2E Test
- Date: [date]
- Test transaction amount: 10,000 VND
- All 4 platforms captured: ✅
- Discrepancy: GA4 vs SePay = 0%

## Approval
✅ Tracking validated. Ready for integration setup.
```

---

## Next Step

Once validation complete → `api-token-setup-guide.md` for Layer 2 (Integration / data reading)
