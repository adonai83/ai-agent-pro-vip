# Clarity Friction Patterns — Common UX Issues from Recordings

20 common friction patterns to watch for in Clarity recordings during weekly review.

## High-Impact Patterns (Watch Weekly)

### Pattern 1: Pricing Sticker Shock
**Symptoms**:
- Users scroll TO pricing
- Pause 5-15 seconds
- Scroll back UP (re-read value)
- Then close tab

**Cause**: Price feels disconnected from value shown.

**Fix**:
- Add value justification IMMEDIATELY before pricing
- Show total value first (e.g., "17M value, today 699K")
- Add testimonials/case studies adjacent to price

### Pattern 2: Mobile Form Frustration
**Symptoms**:
- Mobile users tap form fields
- Type partial input
- Stop, scroll, return
- Eventually leave without submitting

**Cause**: Form too long, fields too small, keyboard covers content.

**Fix**:
- Reduce field count
- Larger touch targets
- Sticky CTAs that adjust with keyboard
- One-field-per-screen mobile pattern

### Pattern 3: Hidden CTAs
**Symptoms**:
- Users hover over text that LOOKS clickable
- Click and nothing happens
- Frustrated, try elsewhere

**Cause**: Visual affordance for clickability inconsistent.

**Fix**:
- Make non-clickable text NOT look clickable
- Underline links consistently
- Hover states clear

### Pattern 4: Cart Abandonment at Payment
**Symptoms**:
- User completes checkout form
- Reaches payment screen
- Pauses 30+ seconds
- Closes tab

**Cause**: Payment method unfamiliar, security concerns, distractions.

**Fix**:
- Show payment logos (SePay, VietQR) before checkout
- Add security badges visible
- Reduce steps between cart and payment

### Pattern 5: Above-the-Fold Bounce
**Symptoms**:
- Users land on page
- Don't scroll
- Leave within 5 seconds

**Cause**: Hero doesn't compel scrolling.

**Fix**:
- Add scroll indicator (animated arrow)
- Strengthen hero promise
- Faster initial load (perception)

### Pattern 6: FAQ Tangent
**Symptoms**:
- Users open FAQ
- Read 3-5 questions
- Don't return to main flow
- Eventually bounce

**Cause**: FAQ is "exit ramp" instead of objection handler.

**Fix**:
- Add CTA after FAQ section
- Address top objections in main body
- Move CTAs WITHIN FAQ answers

### Pattern 7: Rage Click on Logo
**Symptoms**:
- Multiple clicks on logo
- Trying to "go home"
- Looks confused about navigation

**Cause**: User feels lost in funnel.

**Fix**:
- Make navigation clearer
- Logo definitely clickable to home
- Breadcrumbs on multi-step flows

### Pattern 8: Wrong Tab Switch
**Symptoms**:
- User opens new tab (often)
- Returns to your site after delay
- Re-orients themselves

**Cause**: Comparison shopping or research mode.

**Fix**:
- Pre-empt comparison (show vs competitor)
- Reduce friction to return
- Browser notification when they come back

### Pattern 9: Video Skip
**Symptoms**:
- User starts video
- Watches 5-10 seconds
- Pauses or skips
- Looks for transcript/summary

**Cause**: Video doesn't deliver quick value OR no time for video.

**Fix**:
- Strong hook in first 3 seconds
- Add transcript option
- Add chapter markers

### Pattern 10: Mobile vs Desktop Behavior Diverge
**Symptoms**:
- Desktop users convert well
- Mobile users behave differently (more bounces, more scrolling)

**Cause**: Mobile UX not equivalent.

**Fix**:
- Mobile-first redesign
- Test all flows on mobile first
- Different copy/layout for mobile

## Medium-Impact Patterns

### Pattern 11: Excessive Re-Reading
**Symptoms**:
- User reads section
- Scrolls back up
- Reads again
- Continues

**Cause**: Content unclear or contradictory.

**Fix**: Simplify, eliminate contradictions.

### Pattern 12: Cursor Hovering CTA Without Click
**Symptoms**:
- Mouse hovers Buy button
- Doesn't click
- Eventually leaves

**Cause**: Last-minute hesitation, missing trust signal.

**Fix**: Add trust signals near CTA (guarantee, testimonial, security).

### Pattern 13: Slow Page Load Behavioral Cues
**Symptoms**:
- User waits
- Scrolls before page fully loads
- Encounters broken layout
- Frustrated, leaves

**Cause**: Page load > 3 seconds.

**Fix**: Optimize images, lazy load, faster hosting.

### Pattern 14: Form Field Order Issues
**Symptoms**:
- User starts form
- Skips fields, comes back
- Field order doesn't match mental model

**Cause**: Cognitive friction from unexpected order.

**Fix**: Order by logical flow (name → email → phone → details).

### Pattern 15: Tooltip Confusion
**Symptoms**:
- Hover over tooltips
- Read multiple times
- Still confused

**Cause**: Tooltips don't clarify, or hide critical info.

**Fix**: Move important info into main copy.

## Low-Impact Patterns

### Pattern 16: Animation Distraction
**Symptoms**: Heavy animations cause eye-strain or distraction.

**Fix**: Reduce motion, respect `prefers-reduced-motion`.

### Pattern 17: Background Sound Issue
**Symptoms**: User mutes browser or leaves quickly.

**Fix**: Never auto-play with sound. Muted by default.

### Pattern 18: Pop-up Annoyance
**Symptoms**: Pop-up appears, user dismisses, then leaves.

**Fix**: Reduce pop-up frequency, exit-intent only.

### Pattern 19: Newsletter Pop-up Too Early
**Symptoms**: Pop-up < 30s after landing → high dismiss.

**Fix**: Delay until user shows engagement (scrolled 50%+).

### Pattern 20: Cookie Banner Friction
**Symptoms**: User dismisses cookie banner repeatedly OR leaves.

**Fix**: Minimal banner, easy to dismiss, comply with VN Decree 13/2023.

---

## How to Identify Pattern

### Step 1: Filter recordings
Use Clarity filter: type of friction (rage click, dead click, scroll cliff, etc.)

### Step 2: Watch 10 recordings
Look for COMMON behavior across users (not one-off).

### Step 3: Hypothesize cause
What's the design/agent-copy issue causing this?

### Step 4: Validate with GA4
- Filter GA4 by similar segment
- Confirm conversion impact

### Step 5: Test fix
- A/B test
- Measure impact
- Ship winner

---

## Friction Cost Calculation

For each pattern, estimate impact:

```
Total impact = (% users affected) × (estimated conversion loss) × (visitor count) × (AOV)

Example: Pricing Sticker Shock
- 30% of pricing viewers affected
- 50% additional drop (vs no friction)
- 100 pricing viewers/day
- AOV 700K

Lost revenue = 30% × 50% × 100 × 700K = 10.5M VND/day = 315M/month

Fixing this = potential 315M/month recovery
```

This justifies fix prioritization.

---

## Prioritization Matrix

| Pattern | Frequency | Impact | Fix Effort | Priority |
|---------|-----------|--------|------------|----------|
| Pricing sticker shock | High | High | Medium | 🔴 1 |
| Mobile form frustration | High | Medium | Medium | 🔴 2 |
| Above-fold bounce | Medium | High | Low | 🟡 3 |
| Cart abandonment payment | Medium | High | Medium | 🟡 4 |
| Hidden CTAs | Low | Medium | Low | 🟢 5 |
| ... | | | | |

Focus on top 3 each quarter.

---

## Reporting to User

After friction analysis:

```markdown
## Weekly Clarity Insights

Watched 25 sessions across 3 pages.

### Top 3 Friction Patterns

#### 🔴 #1: Mobile Pricing Issue (40% of mobile users)
- Pattern: Rage clicks on pricing table mobile
- Impact: Estimated 12% mobile conversion loss
- Estimated recovery: 18M VND/month
- Fix: Redesign mobile pricing table
- Effort: 4 hours

#### 🟡 #2: Cart Abandonment at QR Display (30% of checkouts)
- Pattern: QR shown, user stops, leaves
- Impact: 20% checkout abandonment
- Estimated recovery: 6M VND/month
- Fix: Add reassurance copy + timer
- Effort: 2 hours

#### 🟢 #3: FAQ Tangent (20% of FAQ openers)
- Pattern: User reads FAQ, doesn't return to CTA
- Impact: 8% conversion loss
- Estimated recovery: 3M VND/month
- Fix: Add CTA after FAQ
- Effort: 30 min

Total potential: 27M VND/month recovery from fixing top 3.

Em prioritize fix #1 này tuần sau OK?
```

This actionable format drives execution.
