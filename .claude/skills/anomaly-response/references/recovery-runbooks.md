# Recovery Runbooks — Step-by-Step Fix Procedures

Detailed runbooks for common recovery scenarios. Follow exactly during emergencies.

## Runbook 1: Vercel Site Down

**Symptom**: site returns 5xx or doesn't load

### Steps

1. **Verify severity** (30s)
   ```bash
   curl -I https://your-domain.com
   # If status != 200 → confirmed down
   ```

2. **Check Vercel status** (1 min)
   - https://www.vercelstatus.com
   - If Vercel issue → wait, no action needed

3. **Check recent deploys** (1 min)
   ```bash
   vercel ls your-project | head -5
   ```

4. **If recent deploy** → rollback (2 min)
   ```bash
   # Get previous deployment URL
   PREV=$(vercel ls your-project | grep READY | sed -n '2p' | awk '{print $2}')

   # Promote to production
   vercel promote $PREV
   ```

5. **Verify recovery** (1 min)
   ```bash
   curl -I https://your-domain.com
   # Should be 200
   ```

6. **Notify user** (immediate)
   - Telegram: "✅ Site restored via rollback at [time]. Previous deploy was issue. Investigating cause."

7. **Investigate cause** (later)
   - Check build logs of failed deploy
   - Identify issue
   - Fix locally before re-deploying

### If rollback doesn't work
- Vercel infrastructure issue
- Contact Vercel support
- Notify user with ETA

---

## Runbook 2: FB Ads Account Restricted

**Symptom**: "Account disabled" or "Limited delivery" warnings

### Steps

1. **Verify scope** (1 min)
   - Login to Business Manager
   - Check Account Status

2. **If specific ad rejected**
   - Identify which ad
   - Check rejection reason (FB shows)
   - Fix the issue (creative, copy, landing page)
   - Resubmit

3. **If account-level restriction**
   - DO NOT make changes (signals you're hiding something)
   - Submit appeal:
     - Business Manager → Account Quality → Appeal
     - Provide context, business legitimacy
   - Wait 1-7 days for review

4. **Backup ad account ready?**
   - If yes, switch active campaigns to backup
   - Notify user: "Switched to backup, original under appeal"

5. **Notify user**
   ```
   ⚠️ FB Ads Account Action Required

   Status: [Restricted / Limited Delivery]
   Reason: [from FB]

   Immediate action: [Appeal submitted / Switched to backup]
   ETA: [1-7 days for FB review]

   Impact: [revenue/customer impact estimate]
   ```

### Common rejection reasons + fixes

- **"Misleading content"**: Soften claims, remove specific numbers without source
- **"Personal attributes"**: Don't reference user's age/health/etc. directly
- **"Sexual content"**: Review creative for any suggestive material
- **"Engagement bait"**: Remove "comment yes if..." style
- **"Low quality"**: Improve landing page experience

---

## Runbook 3: Pixel Tracking Lost After Deploy

**Symptom**: Purchase events stopped firing post-deploy

### Steps

1. **Verify pixel still in HTML** (1 min)
   ```bash
   curl -s https://your-domain.com | grep -E "fbq|gtag|clarity|ttq" | wc -l
   # Should be 4+ matches (one per pixel)
   ```

2. **If pixel missing from source**
   - Pixel was accidentally removed in deploy
   - Restore: git diff → find when removed
   - Add back to HTML
   - Re-deploy

3. **If pixel in source but not firing**
   - Test in browser console: `typeof fbq` (should be 'function')
   - Check console for JS errors
   - Fix script issues

4. **Verify with Pixel Helper extensions**
   - Meta Pixel Helper
   - TikTok Pixel Helper
   - Chrome devtools Network → look for "tr?id=" requests

5. **Test event firing**
   - Trigger event manually (e.g., view product page)
   - Check Pixel Helper shows event
   - Check Events Manager Test Events

6. **Backfill missing data** (optional)
   - Server-side Conversions API for missed period
   - Send historical data via Apps Script

7. **Verify recovery** (24h)
   - Reconcile GA4 vs SePay → < 15% discrepancy?

---

## Runbook 4: SePay Webhook Stopped Firing

**Symptom**: Payments received but Telegram not notified

### Steps

1. **Check Apps Script execution log** (1 min)
   - Apps Script Editor → View → Executions
   - Recent failed executions?

2. **Check webhook URL still active** (1 min)
   ```bash
   curl -X POST https://script.google.com/macros/s/.../exec \
     -H "Content-Type: application/json" \
     -d '{"test": true}'
   ```
   - Should respond with 200

3. **Check SePay webhook config** (2 min)
   - SePay dashboard → Webhooks
   - Verify URL still correct
   - Check status: active?

4. **Common issues**:
   - **Apps Script quota exceeded**: Wait 24h or upgrade Workspace
   - **Apps Script deployment URL changed**: Update in SePay
   - **Apps Script error**: Check logs, fix code

5. **Test full flow** (5 min)
   - Make 10K VND test transaction
   - Verify Telegram notification fires
   - Verify Apps Script logs success

6. **If broken**:
   - Quick fix: increase quota
   - Deeper fix: refactor Apps Script for resilience

---

## Runbook 5: TikTok Token Expired

**Symptom**: TikTok API calls returning 40105 (token invalid)

### Steps

1. **Verify token expired**
   ```bash
   curl -L "https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token_info/" \
     -H "Access-Token: $TIKTOK_ACCESS_TOKEN"
   # Should return error if expired
   ```

2. **Run refresh script** (Apps Script function)
   ```javascript
   // See tiktok-marketing-api-curl-library.md
   refreshTikTokToken();
   ```

3. **Verify new token works**
   ```bash
   curl -L "https://business-api.tiktok.com/open_api/v1.3/advertiser/info/?advertiser_ids=$TIKTOK_ADVERTISER_ID" \
     -H "Access-Token: $TIKTOK_ACCESS_TOKEN_NEW"
   ```

4. **Update Apps Script Properties**
   - File → Project Settings → Script Properties
   - Update `TIKTOK_ACCESS_TOKEN` and `TIKTOK_REFRESH_TOKEN`

5. **Schedule auto-refresh** (prevent recurrence)
   - Apps Script → Triggers → Time-based weekly
   - Run `refreshTikTokToken` weekly

---

## Runbook 6: GA4 Service Account Auth Failed

**Symptom**: GA4 API returns 401/403

### Steps

1. **Refresh service account token**
   ```bash
   gcloud auth application-default login --no-launch-browser
   ```

2. **Verify token works**
   ```bash
   gcloud auth print-access-token
   # Should print long token string
   ```

3. **Test GA4 API**
   ```bash
   TOKEN=$(gcloud auth print-access-token)
   curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
     -H "Authorization: Bearer $TOKEN" \
     -H "Content-Type: application/json" \
     -d '{"dateRanges": [{"startDate": "yesterday", "endDate": "yesterday"}], "metrics": [{"name": "sessions"}]}'
   ```

4. **If still failing**:
   - Check GA4 → Admin → Property Access → service account email is added
   - Check GCP → IAM → service account has GA4 Data API access
   - Re-create service account key if compromised

---

## Runbook 7: Clarity API Rate Limited

**Symptom**: Clarity API returns 429 (rate limited)

### Steps

1. **Verify quota**
   - Clarity limit: 10 calls/day
   - Used: check via response headers or daily count

2. **Check caching status**
   ```bash
   ls -lh ~/.cnt/data/$(date +%Y-%m-%d)/agent-clarity-*.json
   ```

3. **If today's cache empty**
   - Wait until tomorrow OR
   - Reduce API calls in scripts (batch dimensions)

4. **Long-term fix**
   - Implement aggressive caching (6h+ TTL)
   - Batch dimensions in single call (reduces total calls)
   - Schedule daily pull at fixed time

---

## Runbook 8: Apps Script Quota Exceeded

**Symptom**: Apps Script returns "Service unavailable" or quota error

### Steps

1. **Check quota** (Apps Script dashboard)
   - Email send: 100/day free, 1500/day Workspace
   - Trigger runtime: 90 min/day total
   - URL Fetch: 20K/day

2. **Identify which quota hit**

3. **For email quota**:
   - Switch to SendGrid temporarily (free tier 100/day)
   - Or wait 24h
   - Long-term: Google Workspace upgrade ($6/user/mo)

4. **For runtime quota**:
   - Optimize triggers (reduce frequency)
   - Batch operations
   - Move heavy work to Vercel Function

5. **For URL Fetch**:
   - Cache API responses aggressively
   - Reduce poll frequency

---

## Runbook 9: Customer Reports "Didn't Receive Email"

**Symptom**: Customer paid but no email received

### Steps

1. **Verify payment received** (1 min)
   - Check SePay dashboard
   - Confirm transaction

2. **Check Apps Script logs** (2 min)
   - Find that transaction's webhook execution
   - Did email send succeed?

3. **If email sent but customer doesn't see**:
   - Check spam folder
   - Verify customer email address correct
   - Resend manually from Apps Script

4. **If email send failed**:
   - Common reason: invalid email format
   - Manual resend with correct email

5. **Customer service**:
   - Reply within 1 hour
   - Provide download link directly via Telegram/DM
   - Offer apology + follow-up

---

## Runbook 10: GA4 vs SePay Discrepancy > 30%

**Symptom**: Numbers don't match across sources

### Steps

1. **Confirm discrepancy** (5 min)
   ```bash
   # Get GA4 yesterday count
   GA4_COUNT=$(curl ... | jq '.data.[0].metric_values.[0]')

   # Get SePay yesterday count
   SEPAY_COUNT=$(curl ... | jq '.count')

   echo "GA4: $GA4_COUNT, SePay: $SEPAY_COUNT"
   ```

2. **Likely causes**:
   - Pixel firing inconsistently → Tracking Agent
   - Ad blockers blocking → Use server-side
   - Banking app redirects → server-side purchase event

3. **Apply fix**:
   - **Server-side purchase event**: Trigger from Apps Script after SePay webhook
   - **Reconcile manually**: Use SePay as truth

4. **Monitor for 7 days post-fix**:
   - Discrepancy should drop to < 15%

---

## Runbook Template

For new runbook, follow format:

```markdown
## Runbook N: [Specific Anomaly]

**Symptom**: [What user/agent observes]

### Steps

1. **[Step name]** (time estimate)
   - [Action]
   - [Verification]

2. **[Step name]** (time)
   ...

### If standard fix doesn't work
- [Escalation path]
- [User notification template]

### Prevention
- [How to prevent in future]
- [Monitor to add]
```

Save in `plans/runbooks/`.

## Runbook Maintenance

- After each anomaly, check: was there a runbook?
  - No → write one
  - Yes but incomplete → improve
  - Yes and worked → mark as validated

- Quarterly review: which runbooks used most?

## Anti-Patterns

❌ Acting from memory in crisis (use runbook)
❌ Skipping verification step
❌ Multiple fixes simultaneously (can't isolate)
❌ Not documenting unique cases (lost learning)
❌ Auto-execute destructive runbook steps without confirmation
