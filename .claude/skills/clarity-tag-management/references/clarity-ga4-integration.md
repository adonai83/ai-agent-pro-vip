# Clarity ↔ GA4 Integration

How to connect Clarity sessions with GA4 events for unified user behavior + funnel analysis.

## Why Integrate

Clarity alone shows behavior, GA4 alone shows events. Together:
- See WHY funnel drops (Clarity recording of users who dropped at GA4-tracked event)
- Validate Clarity insights with GA4 data (or vice versa)
- Build segments combining behavior + conversions

## Setup Steps

### Step 1: Enable in Clarity
1. Clarity dashboard → Settings → Integrations
2. Find "Google Analytics 4"
3. Click "Connect"
4. Authenticate with GA4 account
5. Select your GA4 property

### Step 2: Configure GA4 receive
1. GA4 → Admin → Property settings
2. Custom Dimensions → Create
3. Dimension: "clarity_session_id"
4. Scope: Event
5. Save

### Step 3: Auto-link sessions

Clarity automatically:
- Adds `clarity_session_id` parameter to GA4 events
- Sends GA4 client_id to Clarity recordings
- Cross-links session IDs

You can now jump from GA4 event → specific Clarity recording.

## Integration Use Cases

### Use Case 1: "Why did users drop at checkout?"

#### GA4 query
- Funnel exploration
- Step 1: begin_checkout
- Step 2: purchase
- Show drop-off users

#### Get session IDs
- Export drop-off users with their clarity_session_id

#### Watch in Clarity
- Filter by session IDs
- Watch 10-20 recordings
- Find common abandonment cause

### Use Case 2: "What do converters do differently?"

#### GA4 query
- Filter users with purchase event
- Get clarity_session_id

#### Watch in Clarity
- Filter by these IDs
- Watch 10 converter sessions
- Identify behaviors that predict purchase

### Use Case 3: "Are A/B test variants behaviorally different?"

#### GA4 query
- Filter by test variant (user property)
- Get clarity_session_ids per variant

#### Watch in Clarity
- Compare variant A vs B behaviors
- Identify why one outperforms

## Manual Linking (Without Integration)

If integration not enabled, manual cross-reference:

### From Clarity → GA4

#### Step 1: Note Clarity session URL
e.g., `https://agent-clarity.microsoft.com/.../session?id=ABC123`

#### Step 2: In Clarity, find user timestamp
e.g., session happened 2026-05-18 14:23 GMT+7

#### Step 3: In GA4 → Realtime
- Adjust date range
- Find user at that timestamp
- See their events

### From GA4 → Clarity

#### Step 1: GA4 user activity
- Reports → Explore → User Explorer
- Find specific user ID

#### Step 2: Note timestamp + session_id

#### Step 3: Clarity → Recordings
- Filter by date + time
- Find user session
- Watch recording

## Combined Analysis Patterns

### Pattern 1: Funnel + Recording

```
Funnel drop at "Pricing → Begin Checkout":
- GA4 shows: 60% drop here
- Clarity shows: 10 recordings of users who saw pricing but didn't checkout

Pattern from watching:
- 7/10 users scrolled back up after seeing price
- 4/10 hovered over CTA but didn't click
- 3/10 closed tab immediately

Hypothesis: Price too high relative to perceived value

Test: Add value justification ABOVE pricing
```

### Pattern 2: Engagement → Conversion Correlation

```
GA4 segment: users who watched video > 75%
Clarity segment: clarity_session_id from those users

Find: 80% of converters watched video > 75%
vs: 40% of bouncers watched video > 75%

Insight: Video is high predictor of conversion
Action: Make video more prominent
```

### Pattern 3: Friction → Drop-off

```
Clarity shows: high rage clicks on pricing comparison table
GA4 shows: pricing comparison page is highest exit page

Combined insight: Comparison table broken/confusing
Test: Redesign comparison table or remove
```

## Custom Dimension Reporting

Once `clarity_session_id` is custom dimension in GA4:

### Standard reports
- Add `clarity_session_id` as secondary dimension
- See it next to any event

### Explorations
- User Explorer → see Clarity ID per user
- Funnel Exploration → group by Clarity ID

## Limitations

### Sample bias
- Clarity sample (filters bots aggressively)
- GA4 captures more (including some bots)
- 5-20% session mismatch normal

### Privacy
- Both anonymized
- Combine via session IDs (not PII)
- Compliance: both GDPR + VN Decree 13/2023 friendly

### API limits
- Clarity: 10 calls/day
- GA4: generous quota
- Don't over-query

## Workflow: Daily Cross-Reference

```
Morning routine (15 min):

1. GA4 Realtime → yesterday's funnel data
   - Identify biggest drop-off step

2. Clarity Live → sessions from yesterday
   - Filter to drop-off step page
   - Watch 5 recordings

3. Synthesize:
   - GA4: 50% drop at checkout
   - Clarity: 4/5 users had form field error
   - Action: Fix form validation message

4. Document insight + fix
```

## Quarterly Review

```
Every quarter:

1. Pull GA4: top 20 highest-friction events
2. For each, find Clarity recordings
3. Watch 5-10 sessions per
4. Document patterns
5. Generate Q+1 optimization roadmap
```

## Common Mistakes

❌ Not enabling integration (relying on manual linking)
❌ Custom dimension not configured in GA4
❌ Forgetting to filter by date (large datasets get noisy)
❌ Watching random sessions vs targeted filters
❌ Trusting one source over the other (use BOTH)

## Power User Tips

### Tip 1: Save filter sets
- Clarity: bookmark common filter URLs
- GA4: save Explorations
- Easy weekly review

### Tip 2: Annotate findings
- GA4 has Annotations feature
- Clarity has Notes per recording
- Use both to flag important findings

### Tip 3: Schedule reviews
- Weekly: 30-min cross-reference session
- Monthly: deeper audit
- Quarterly: roadmap from accumulated insights

## Tools That Complement This Setup

- **Hotjar** (alternative to Clarity, paid)
- **Smartlook** (alternative)
- **FullStory** (premium alternative, enterprise)
- **Mouseflow** (similar to Hotjar)

Most users: Clarity (free) + GA4 (free) is sufficient.
