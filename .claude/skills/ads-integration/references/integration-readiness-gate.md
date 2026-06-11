# Integration Readiness Gate Protocol

The final check before Ads Agent starts analyzing. This protocol prevents wasted analysis on incomplete setups.

## Why This Protocol Exists

Ads Agent's value = analyzing REAL data and giving SPECIFIC recommendations.

Without proper setup:
- Agent gives generic advice (wrong)
- Agent makes assumptions about data not available (worse)
- User loses trust in agent (worst)

**Rule**: Ads Agent NEVER runs analysis until gate passes.

## The 4-Stage Gate

```
┌──────────────────────────────────────────────┐
│ STAGE 1: TRACKING INSTALLED?                  │
│  - All 4 pixels in <head>?                    │
│  - Events firing on key pages?                │
├──────────────────────────────────────────────┤
│ STAGE 2: TRACKING VALIDATED?                  │
│  - E2E test purchase tracked in all 4?       │
│  - Numbers reconcile within tolerance?       │
├──────────────────────────────────────────────┤
│ STAGE 3: INTEGRATION CONFIGURED?              │
│  - Tokens in Apps Script Properties?         │
│  - Chrome extension installed for GA4?       │
├──────────────────────────────────────────────┤
│ STAGE 4: DATA ACCESS VERIFIED?                │
│  - Can pull data from each platform?         │
│  - Sample data returned successfully?        │
└──────────────────────────────────────────────┘
            ↓
    READY FOR ANALYSIS ✅
```

## Stage 1: Tracking Installed (Layer 1)

### Required state
- [ ] GA4 tracking code in `<head>` of all pages
- [ ] Microsoft Clarity script in `<head>`
- [ ] Facebook Pixel in `<head>`
- [ ] TikTok Pixel in `<head>`
- [ ] Custom events configured (view_item, begin_checkout, purchase for each)
- [ ] Cookie consent banner (if VN compliance needed)

### Verification
```
Agent asks:
"Anh đã cài 4 pixels (GA4 + Clarity + FB + TikTok) vào site chưa?"

If user says:
- "Yes" → Verify with view-source check
- "Some" → Identify which missing, guide install
- "No" → Direct to tracking-installation-guide.md
- "I don't know" → Walk through each
```

### View-source check (if user uncertain)
Open site → right-click → View Page Source
Search for:
- `gtag/js` or `googletagmanager` → GA4 ✅
- `clarity.ms` → Clarity ✅
- `fbevents.js` or `connect.facebook.net` → FB Pixel ✅
- `analytics.tiktok.com` → TikTok Pixel ✅

If any missing → install required before proceeding.

### Gate decision
- ✅ All 4 present → PASS Stage 1
- ❌ Any missing → BLOCK, direct to install guide

---

## Stage 2: Tracking Validated (Layer 1.5)

Just having scripts isn't enough — must verify they capture data.

### Required state
- [ ] Realtime view shows visitor in GA4
- [ ] Live view in Clarity shows session
- [ ] FB Pixel Helper shows green on pages
- [ ] TikTok Pixel Helper shows green on pages
- [ ] Test transaction tracked in all 4 platforms
- [ ] Values reconcile within tolerance

### Verification
```
Agent asks:
"Em verify tracking đã active chưa? Anh có thể chạy E2E test với 10k VND?"

If user says:
- "Yes, all 4 tracked the test" → PASS
- "Some failed" → Identify, debug
- "I haven't tested" → Direct to tracking-validation-checklist.md
- "I trust it works" → Insist on test (1 hour saves 30 days)
```

### Quick validation script
If user wants quick check without E2E:

```
1. Visit your site in incognito (fresh session)
2. Check 4 dashboards within 1 minute:
   - GA4 Realtime: shows visitor?
   - Clarity Live: shows session?
   - FB Pixel Helper: green?
   - TikTok Pixel Helper: green?

If all 4 yes → tracking active ✅
If any no → tracking issue, fix before integration
```

### Gate decision
- ✅ All 4 validated → PASS Stage 2
- ❌ Any failing → BLOCK, direct to validation guide

---

## Stage 3: Integration Configured (Layer 2)

Tokens / extension authorized for data access.

### Required state

For each platform:
- [ ] **Clarity**: API token in Apps Script Properties as `CLARITY_API_TOKEN`
- [ ] **Facebook**: System User token in Properties as `FB_ACCESS_TOKEN` + `FB_AD_ACCOUNT_ID`
- [ ] **TikTok**: Access token + advertiser_id in Properties (after API approval)
- [ ] **GA4**: Claude Chrome extension installed AND authorized AND logged in to GA4

### Verification
```
Agent asks:
"Anh đã setup tokens cho 3 platforms chưa? Và Claude Chrome extension cho GA4?"

Checklist:
□ Clarity API token configured?
□ FB Marketing API token configured?
□ TikTok Marketing API token configured?
□ Claude Chrome extension installed?
□ Logged into GA4 in Chrome (with extension)?
```

### Common gaps
- TikTok token pending (5-10 day approval wait)
  - Workaround: skip TikTok analysis temporarily
- FB System User permissions wrong
  - Need `ads_read` minimum
- Claude Chrome extension not installed
  - Workaround: manual CSV export

### Gate decision
- ✅ All configured → PASS Stage 3
- 🟡 Partial (3 of 4) → CONDITIONAL PASS, with limitation noted
- ❌ Most missing → BLOCK, direct to api-token-setup-guide.md

---

## Stage 4: Data Access Verified

Tokens working = actually returning data?

### Verification commands
Run each test from Apps Script:

```javascript
// In Apps Script editor, run each:

function TEST_clarityAccess() {
  // ... (see api-token-setup-guide.md)
}

function TEST_fbAdsAccess() {
  // ...
}

function TEST_tiktokAdsAccess() {
  // ...
}
```

Or ask Claude:
```
"Test integration: pull yesterday's data from each platform"
```

### Expected results

**Clarity**: returns JSON with project insights
**FB**: returns JSON with campaign list
**TikTok**: returns JSON with campaign data
**GA4** (via Chrome): Claude reports yesterday's session count

### If any fail

**401 Unauthorized**: Token wrong/expired → regenerate
**403 Forbidden**: Missing permissions → check scope
**404 Not Found**: Wrong account/advertiser ID
**429 Too Many Requests**: Rate limit → wait + retry

### Gate decision
- ✅ All return data → PASS Stage 4 → READY FOR ANALYSIS
- ❌ Any fail → BLOCK, troubleshoot

---

## Full Gate Check Conversation Example

### Scenario: User wants daily ads optimization

```
User: /agent-fb-ads optimize

Agent: Trước khi em phân tích, em cần check integration setup.

Anh confirm 4 điều:

1. Tracking pixels đã cài đầy đủ?
   [✓ GA4, ✓ Clarity, ✓ FB Pixel, ✓ TikTok Pixel]
   → Đã validate E2E test với 10k transaction?

2. Tokens đã configure trong Apps Script Properties?
   [✓ Clarity API token]
   [✓ FB Marketing API token + Ad Account ID]
   [✓ TikTok API token + Advertiser ID]

3. Claude Chrome extension đã install và logged in GA4?

4. Em test pull data từ mỗi platform để verify?

Anh ở status nào trong 4 stages?
- Stage 1 (Tracking install)
- Stage 2 (Tracking validated)
- Stage 3 (Integration configured)
- Stage 4 (Data access verified)

User: Stage 3 — đã configure tokens nhưng chưa test.

Agent: OK em test integration trước. Đứng yên 1 phút...

[Agent runs TEST functions, verifies each]

Agent: Kết quả test:
✅ Clarity API: working (pulled 2,300 sessions yesterday)
✅ FB Ads API: working (pulled 12 campaigns)
❌ TikTok API: 401 Unauthorized

TikTok token có vấn đề. Anh check:
1. Token expired? (TikTok tokens expire — chạy refresh function)
2. Wrong advertiser_id?
3. App permissions revoked?

Em pause analysis cho đến khi TikTok integration fixed.

Trong khi đó, em có thể chạy partial analysis (chỉ FB + Clarity)?
```

---

## Status Output Template

When agent shows integration status:

```markdown
# Integration Status — [Date]

## Stage 1: Tracking Installed
- [✓] GA4 pixel
- [✓] Microsoft Clarity
- [✓] Facebook Pixel
- [✓] TikTok Pixel
- [✓] Custom events configured

## Stage 2: Tracking Validated
- [✓] GA4 Realtime confirmed (last validated: 2026-05-18)
- [✓] Clarity recording playable
- [✓] FB Pixel Helper green
- [✓] TikTok Pixel Helper green
- [✓] E2E test passed (last test: 2026-05-15)

## Stage 3: Integration Configured
- [✓] Clarity API token: configured
- [✓] FB Marketing API token: configured (System User, permanent)
- [✓] TikTok Marketing API token: configured (expires 2026-08-15)
- [✓] Claude Chrome extension: installed, GA4 logged in

## Stage 4: Data Access Verified
- [✓] Clarity API: 2,300 sessions returned ✅
- [✓] FB Ads API: 12 campaigns returned ✅
- [✓] TikTok Ads API: 8 campaigns returned ✅
- [✓] GA4 via Chrome: yesterday's data accessible ✅

## Overall Status: ✅ READY FOR ANALYSIS

Last full check: 2026-05-18
Next scheduled check: Weekly (Mondays)
```

---

## Conditional Pass Scenarios

Sometimes user can proceed with partial setup:

### Scenario A: TikTok approval pending
- Stages 1, 2 done
- Stage 3: 3 of 4 configured (no TikTok)
- **Decision**: CONDITIONAL PASS
- **Note**: Agent skips TikTok in analysis, mentions limitation

### Scenario B: GA4 via manual CSV
- No Chrome extension
- User uses manual CSV export
- **Decision**: PASS with manual workflow
- **Note**: Daily cycles take 5 min longer

### Scenario C: Lead magnet only (no purchases yet)
- Tracking installed but no purchase data yet
- **Decision**: PASS but only attraction analysis
- **Note**: Wait for purchases before optimization recommendations

---

## When to Re-check Gate

### Weekly
- Verify tokens still valid (some expire)
- Check no platform changed authentication

### Monthly
- Full E2E test
- Token rotation if 90 days old
- Update tracking if site code changed

### After major changes
- Site redesign → re-validate tracking
- New ad campaigns → verify pixels firing
- Platform UI updates → may break Chrome extension reads

---

## Failure Mode: Generic Advice

**Symptom**: User says "Ads Agent gives generic advice, not specific to my data"

**Diagnosis**: Probably gate not passed. Run:
```
"Show integration status"
```

**Common causes**:
1. Tokens never configured
2. Tokens expired (TikTok especially)
3. Chrome extension not installed
4. Tracking installed but never validated
5. User pasted CSV without proper format

**Fix**: Walk through gate stages, identify gap, address.

---

## Memory Tracking

Save integration status to project memory:

```markdown
# project_integration_status.md

**Last check**: 2026-05-18
**Status**: ✅ READY

## Configured
- Clarity API: 2026-05-15 (rotate by 2026-08-15)
- FB API: 2026-05-16 (System User, no expiry)
- TikTok API: 2026-05-18 (expires 2026-08-18)
- Claude Chrome: 2026-05-17

## Next actions
- Rotate Clarity token: 2026-08-15
- Refresh TikTok token: weekly via auto-script
- Re-validate E2E: 2026-06-18 (monthly)
```

This way, agent knows status across sessions without re-asking user.

---

## Summary: The Gate in One Sentence

**"Before any analysis, verify all 4 stages — tracking installed → tracking validated → integration configured → data access verified. If any stage fails, block analysis and direct user to fix that stage."**
