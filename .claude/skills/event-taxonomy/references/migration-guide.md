# Event Migration Guide — Renaming Without Breaking Data

How to rename or restructure events safely without losing historical data.

## When You Need Migration

Common reasons:
- Inconsistent naming caught in audit
- New canonical taxonomy adopted
- Compliance issue (PII removed from event name)
- Platform deprecation (FB renamed an event)
- Better naming convention discovered

## Risks of Renaming

❌ **History broken**: Old reports stop showing event under new name
❌ **Custom Conversions break**: FB CCs tied to old name stop counting
❌ **Audiences fragment**: Old audience based on old event
❌ **Dashboards break**: Looker/GA4 reports reference old name
❌ **Team confusion**: Multiple names floating around

## The Safe Migration Pattern (4-Week Window)

### Week 1: Document + Prepare

**Document current state**:
```markdown
# Migration Plan: [event_name_old → event_name_new]

## Current state (BEFORE migration)
- Event: `old_event_name`
- Fires on: [pages]
- Custom Conversions using it: [list]
- Audiences using it: [list]
- Dashboards referencing: [list]
- Daily volume: [count]

## Target state (AFTER migration)
- Event: `new_event_name`
- Same trigger logic
- Updated Custom Conversions
- Updated audiences
- Updated dashboards

## Risk assessment
- Data continuity: [acceptable / requires special care]
- Downstream dependencies: [count]
- Rollback plan: [how to revert if issues]
```

**Get approval** from anyone using the data.

### Week 2: Deploy Parallel Firing

Fire BOTH old and new event simultaneously:

```javascript
function trackEvent(eventName, params) {
  // Fire new event (canonical)
  gtag('event', eventName, params);
  if (window.fbq) fbq('trackCustom', snakeToPascal(eventName), params);
  if (window.ttq) ttq.track(snakeToPascal(eventName), params);
  if (window.clarity) clarity('set', eventName, JSON.stringify(params));

  // ALSO fire legacy event (for backward compat — temporary)
  const legacyMapping = {
    'cta_buy_click': 'buy_button_click',  // old name
    'scroll_depth': 'scroll_milestone',    // old name
    // ... etc.
  };

  if (legacyMapping[eventName]) {
    const legacyName = legacyMapping[eventName];
    gtag('event', legacyName, params);
    if (window.fbq) fbq('trackCustom', snakeToPascal(legacyName), params);
  }
}
```

Deploy this. Both events flow for 14 days.

### Week 3: Update Downstream

While parallel firing:

#### Update Custom Conversions (FB)
- Create NEW Custom Conversion based on NEW event name
- KEEP old Custom Conversion alive
- Switch ad campaigns to use new CC
- Monitor for 7 days that new CC has data

#### Update Audiences
- Build NEW audience based on new event
- Mark old audience as deprecated (note: keep for retargeting cycle)
- Update lookalike sources

#### Update Dashboards
- Update GA4 Explorations to use new event
- Update Looker Studio reports
- Update internal docs

#### Notify Team
- Slack/Telegram announcement
- Update internal taxonomy doc
- Provide migration mapping reference

### Week 4: Verify + Stop Old

Before stopping old event:

#### Verify checklist
- [ ] New event firing correctly (verify with Pixel Helper)
- [ ] New Custom Conversion has data (FB Events Manager Test Events)
- [ ] New audiences populating (FB Audience Manager)
- [ ] New dashboards showing data
- [ ] No team member still using old name
- [ ] Documentation updated

If all ✅, proceed.

#### Stop legacy firing
Remove backward compat from trackEvent:
```javascript
// Delete this block:
// if (legacyMapping[eventName]) {
//   const legacyName = legacyMapping[eventName];
//   ...
// }
```

Deploy.

### Post-Migration

#### Day 30+ : Cleanup
- Archive old Custom Conversions (don't delete — keeps historical data linked)
- Archive old audiences (don't delete)
- Update legacy docs to point to new names
- Update migration log

#### Day 90 : Final cleanup
- Remove deprecated events from canonical doc (move to "Deprecated" section)
- Confirm no team member references old names

## Migration Examples

### Example 1: Generic name to specific

**Before**: `click` (vague)
**After**: `cta_buy_click`

**Why**: Couldn't differentiate between buy CTA click and other clicks.

**Steps**:
1. Document: 100 events/day
2. Parallel fire: `click` AND `cta_buy_click`
3. Update CC: build new "Buy Click CC"
4. Update audience: "Clicked Buy CTA in 30 days"
5. Stop legacy after 14 days
6. Total time: 4 weeks

### Example 2: Single event split into multiple

**Before**: `form_submit` (any form)
**After**: `lead_form_submit`, `contact_form_submit`, `signup_form_submit`

**Why**: Need to differentiate form purposes.

**Steps**:
1. Document forms + identify which
2. Parallel fire: legacy `form_submit` AND new specific names
3. Update CCs: 3 new CCs (one per form type)
4. Update audiences: 3 specific audiences
5. Stop legacy after 14 days

### Example 3: Compliance — Remove PII

**Before**: `email_john_captured` (PII in event name!)
**After**: `email_captured`

**Why**: PII in event name = compliance violation.

**Steps**:
1. URGENT — don't wait 4 weeks
2. Hotfix: stop firing PII version immediately
3. Fire only clean version
4. Delete historical data referencing old name (compliance requires)
5. Document incident

### Example 4: Standard event adoption

**Before**: `complete_payment` (custom)
**After**: `purchase` (standard GA4)

**Why**: Standard events get better FB optimization.

**Steps**:
1. Document: high-volume event, many CCs depend
2. Parallel fire for 30 days (longer due to importance)
3. Switch CCs gradually (test each)
4. Switch ad campaigns
5. Verify ROAS doesn't drop
6. Stop legacy after 30 days

## Rollback Plan

If migration causes issues:

### Immediate rollback (within 24h)
1. Re-enable legacy firing
2. Push deploy
3. Verify legacy CC still works
4. Pause new event usage
5. Investigate root cause

### Delayed rollback (after 7+ days)
1. Re-deploy legacy firing
2. Accept 7 days of data loss in legacy
3. Use new event data for that window
4. Reconcile at quarterly review

## Multi-Event Batch Migration

If renaming many events at once:

### Strategy A: One at a time (recommended)
- Migrate 1 event per week
- Allows verification per change
- Easier rollback per event
- Lower risk

### Strategy B: Batch (faster but riskier)
- Group related events
- Migrate all at once
- Higher risk of issues
- Use only if events are interrelated

## Communication Templates

### Pre-migration announcement (Slack/Telegram)

```
🔄 Event Migration Coming

What: Renaming `[old_name]` → `[new_name]`
Why: [reason]
When: Parallel firing starts [date], legacy stops [date + 14 days]

Impact:
- Custom Conversions: switching to new CC
- Audiences: building new audiences
- Dashboards: I'll update [date]

Action needed:
- If you reference `[old_name]` in any tool, please update by [date]

Questions? DM me.
```

### Post-migration confirmation

```
✅ Migration Complete

Event renamed: `[old]` → `[new]`
- Parallel firing stopped [date]
- All downstream dependencies updated
- Old CC archived (data preserved historically)

If you see old name anywhere → please update or notify me.

Canonical doc updated: [link]
```

## Migration Log Template

Maintain history:

```markdown
# Event Migration Log

## 2026-05-15: cta_click → cta_buy_click
- Reason: Too generic, couldn't differentiate CTAs
- Migration window: 2026-05-15 to 2026-05-29
- Daily volume: ~200 events
- Dependencies updated:
  - 1 Custom Conversion
  - 2 audiences
  - 3 dashboards
- Status: Complete

## 2026-04-01: complete_payment → purchase
- Reason: Switch to GA4 standard event
- Migration window: 2026-04-01 to 2026-05-01
- Daily volume: ~30 events
- Dependencies updated:
  - 3 Custom Conversions (Premium, Basic, Bundle)
  - 5 audiences (LAL seeds)
  - 4 dashboards (revenue reports)
- Status: Complete
- Outcome: FB ROAS improved 12% post-migration (better optimization)
```

## Common Pitfalls

❌ **Renaming without parallel firing**: Data gap, broken history
❌ **Renaming during high-traffic period**: Risky if issues arise
❌ **Forgetting to update CCs**: FB ads stop counting conversions
❌ **Not communicating**: Team confused, double-tracking
❌ **Deleting old events too soon**: Historical reports break
❌ **No migration log**: Future migrations repeat mistakes

## Migration Frequency

- **Quarterly audit**: identify naming issues
- **Annual taxonomy review**: full check
- **Ad-hoc**: when issues found

Don't migrate frequently — each migration has overhead.

## Tools for Migration

### Find all references
```bash
# Search code for event references
grep -rn "old_event_name" .

# Find in dashboards (manual)
# - GA4 Explorations
# - FB Custom Conversions
# - Looker Studio
# - Slack docs
```

### Verify firing
- Meta Pixel Helper
- TikTok Pixel Helper
- GA Debugger
- Clarity Live tab

Use these throughout migration to confirm both old + new firing during transition.

## Key Principle

**Renaming events is expensive. Get naming right the first time.**

Use the event naming style guide BEFORE adding new events. Saves migration work later.
