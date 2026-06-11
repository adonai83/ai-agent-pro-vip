# Heatmap Interpretation Patterns

20 common heatmap patterns + what they mean + how to fix.

## Click Heatmap Patterns

### Pattern 1: Hot CTA, cold everything else
- **Look like**: Strong red on primary CTA, blue/cold on rest
- **Meaning**: Good — primary CTA is clear and compelling
- **Action**: None needed; verify scroll depth is also healthy

### Pattern 2: Clicks on logo concentrated
- **Look like**: Red hotspot on logo header
- **Meaning**: Users want to "go home" or restart
- **Action**: Ensure logo links to homepage; consider if users feel lost on page

### Pattern 3: Clicks on non-clickable elements
- **Look like**: Hotspots on images, headlines, plain text
- **Meaning**: Users think these are clickable (bad UX)
- **Action**: Either make them clickable OR remove affordances (underline, hover effects, button-like styling)

### Pattern 4: Hot bottom of page
- **Look like**: Heat on footer links
- **Meaning**: Users scrolling to end looking for something (likely info)
- **Action**: Look at what they click — usually FAQ, refund policy, contact. Move those higher.

### Pattern 5: Scattered clicks
- **Look like**: No clear hotspots, clicks evenly distributed
- **Meaning**: No clear visual hierarchy; users don't know where to focus
- **Action**: Strengthen hierarchy — bigger CTAs, more visual contrast, simpler layout

### Pattern 6: Clicks on social proof
- **Look like**: Hot on testimonials, logos of customers
- **Meaning**: Users seeking trust signals
- **Action**: Make testimonials clickable (link to case studies); add more social proof

### Pattern 7: Hot on pricing area
- **Look like**: Lots of clicks/hovers near price
- **Meaning**: Users scrutinizing price (positive: engaged; negative: confused)
- **Action**: Look at session recordings — is hesitation good or bad? Adjust price framing if bad.

### Pattern 8: Cold below the fold
- **Look like**: Hero gets clicks, nothing below
- **Meaning**: Either page loads too slow OR hero doesn't motivate scroll
- **Action**: Add scroll cue (animated arrow); strengthen hero promise

### Pattern 9: Clicks on FAQ accordions
- **Look like**: Heat on FAQ questions
- **Meaning**: Users have specific concerns
- **Action**: Note which FAQ got most clicks — surface that objection HIGHER on page

### Pattern 10: Hot on "back" button area
- **Look like**: Heat near top-left or top-right (browser back)
- **Meaning**: Users about to leave
- **Action**: Add exit-intent popup or compelling element above

---

## Scroll Heatmap Patterns

### Pattern 11: Bell curve scroll
- **Look like**: 100% at top, dropping gradually, 5% at bottom
- **Meaning**: Healthy — most users scrolling, fewer reaching end (normal)
- **Action**: Verify CTA visible enough (don't bury in 5% zone)

### Pattern 12: Sharp cliff at specific section
- **Look like**: Smooth scroll then sudden drop 40%+
- **Meaning**: That section turned users off
- **Action**: Identify section — restructure, shorten, or move lower

### Pattern 13: High abandonment at FAQ
- **Look like**: Drop 30%+ when reaching FAQ
- **Meaning**: FAQ too long, irrelevant questions, or feels like "end of useful content"
- **Action**: Limit to 8-10 most-relevant questions; add CTA after FAQ

### Pattern 14: Strong reach to final CTA
- **Look like**: 30%+ reach final CTA section
- **Meaning**: Page pacing strong, content compelling
- **Action**: Optimize final CTA conversion (it's where committed users are)

### Pattern 15: 80% bounce before fold
- **Look like**: 100% at top → 20% within first scroll
- **Meaning**: Hero doesn't capture, OR ad-page mismatch (wrong audience), OR slow load
- **Action**: Check load time (Lighthouse), test new hero, check ad targeting

### Pattern 16: Even attention across page
- **Look like**: Smooth gradual scroll without cliffs
- **Meaning**: Strong pacing throughout
- **Action**: Good — focus optimization on specific CTAs or offers

---

## Cross-Pattern (Click + Scroll Together)

### Pattern 17: High scroll, low click
- **Look like**: 70% reach offer section, only 2% click "Buy"
- **Meaning**: Read everything, didn't convert — likely price/agent-objection issue
- **Action**: Address top objections higher; strengthen value before price

### Pattern 18: Low scroll, high click on visible
- **Look like**: 30% scroll past hero, but 15% click hero CTA
- **Meaning**: Hero strong, but page loses people fast
- **Action**: Strong hero already converting. Improve below-fold to capture more.

### Pattern 19: Hot on tabs/accordions throughout
- **Look like**: Many clicks on interactive elements
- **Meaning**: High engagement, but might indicate confusion if also rage clicks
- **Action**: Audit which tabs get clicks; consider exposing content (less hide-and-seek)

### Pattern 20: Heat shifted to one quadrant
- **Look like**: Most heat on right side, left ignored
- **Meaning**: Possible mobile/desktop layout issue, or eye-tracking pattern
- **Action**: Check responsive layout; consider F-pattern reading flow

---

## Mobile vs Desktop Patterns

Compare mobile and desktop heatmaps separately. Common differences:

### Mobile-specific patterns
- **Pattern**: Hot on bottom of screen (sticky CTAs work)
- **Pattern**: Clicks near edges (thumb reachability matters)
- **Pattern**: Drop at first long-text section (mobile readers skim more)
- **Pattern**: Form abandonment higher on mobile (forms too long)

### Desktop-specific patterns
- **Pattern**: F-pattern scanning (top-left intense, right side less)
- **Pattern**: Hover heatmaps tell more story (no hover on mobile)
- **Pattern**: Multiple monitors → different scroll behavior

---

## Action Framework

### When you spot a pattern:

#### Step 1: Confirm with recordings
Don't trust heatmap alone. Watch 5-10 sessions on that page to confirm hypothesis.

#### Step 2: Hypothesize fix
Based on pattern, what specifically would fix it?

#### Step 3: Test, don't assume
A/B test the fix:
- Control: current page
- Variant: with hypothesized fix
- Measure: conversion rate, scroll depth, target metric

#### Step 4: Iterate
If variant wins → ship it
If variant loses → learn why, try different fix

---

## Pattern Reading Cheatsheet

| Symptom | Likely cause | Fix priority |
|---------|---------------|--------------|
| Sharp scroll drop at section | Section unwanted/confusing | HIGH |
| Clicks on non-clickable | UX confusion | HIGH |
| Cold below fold | Hero weak / slow load | HIGH |
| Hot pricing + low conversion | Price objection unhandled | HIGH |
| Rage clicks anywhere | Broken UI / slow page | URGENT |
| Hot on FAQ | Specific objection emerging | MEDIUM |
| Even click distribution | No hierarchy | MEDIUM |
| Hot logo | Users want to restart | LOW |

---

## Tools Beyond Clarity

If Clarity insufficient (>500 sessions/day):

- **Hotjar**: $32-$80/mo, better integrations
- **FullStory**: Enterprise, very expensive but powerful
- **Smartlook**: Free tier, mid-feature
- **Mouseflow**: $39+/mo, similar to Hotjar

For VN solopreneur, Clarity covers 95% of needs at $0/mo. Switch only when scale demands.
