---
name: clarity-heatmap
description: "Interpret Microsoft Clarity insights — heatmaps, scroll depth, rage clicks, dead clicks, session recordings"
version: 1.0.0
category: analytics
tags: [clarity, heatmap, ux, behavior, optimization]
---

# Microsoft Clarity Heatmap Skill

## When to Use This Skill

Activate when:
- Diagnosing low conversion despite good traffic
- Identifying UX issues on landing/sales pages
- Understanding WHERE users drop off (GA4 says where, Clarity says why)
- Optimizing CTA placement
- Detecting broken/confusing UI elements

## Why Clarity > Hotjar for VN solopreneur

- **Free**: 100% free, unlimited sessions, no usage limits
- **Privacy**: GDPR + Vietnam data law compliant out of box
- **Speed**: Lightweight script (no page slowdown)
- **AI insights**: Auto-detects rage clicks, dead clicks, JS errors

## Clarity Insights That Matter

### 1. Click Heatmaps
Shows where users click. Red zones = high clicks, blue = low.

**Insight types**:
- ✅ Clicks on CTAs → good
- ⚠️ Clicks on non-clickable elements (logos, images) → user confused
- ❌ No clicks on CTA → CTA invisible or unappealing

### 2. Scroll Heatmaps
Shows scroll depth distribution.

**Benchmarks for sales page**:
- 100% reach hero
- 80%+ reach problem section
- 60%+ reach offer stack
- 40%+ reach FAQ
- 25%+ reach final CTA

If drop is steeper than benchmark → content issue at that section.

### 3. Rage Clicks
Multiple rapid clicks on same element. Sign of frustration:
- Element looks clickable but isn't
- Link broken
- Page slow to respond

### 4. Dead Clicks
Click that produces no result. Same as rage clicks but single click.

### 5. Excessive Scrolling
User scrolls back and forth. Sign of:
- Information missing or hard to find
- Layout confusing
- User looking for specific info that's buried

### 6. Quick Backs
User lands, immediately returns to source. Sign of:
- Page doesn't match ad promise
- Slow load time
- Mobile experience broken

### 7. Session Recordings
Watch actual user sessions. Filter by:
- Sessions where user bounced
- Sessions where user clicked CTA but didn't purchase
- Sessions with rage clicks

## Reference Files

- `references/clarity-setup-guide.md` — Step-by-step Clarity install
- `references/heatmap-interpretation-patterns.md` — 20 common patterns + meanings
- `references/session-recording-watch-protocol.md` — How to systematically watch sessions

## Best Practices

1. **Don't watch random sessions — filter first**: Watching all sessions = waste of time. Filter by:
   - Bounced after viewing CTA
   - Rage click sessions
   - Sessions on top conversion paths

2. **Watch 10 sessions per page**: Quantity gives pattern. 1-2 sessions = anecdote.

3. **Look for HESITATION**: User hovering over CTA but not clicking = doubt. Find what's causing doubt (price, fine print, missing info).

4. **Mobile + desktop separately**: Mobile UX issues invisible on desktop. Always segment.

5. **Compare bouncers vs converters**: Watch 5 sessions of each. Difference reveals friction.

6. **Privacy by default**: Clarity masks text inputs by default — keep this enabled.

## Output Format

### Daily Clarity Insights

```markdown
# Clarity Insights — [Date]

## Page: /agent-sales-page-ai-agent-kit-pro

### Metrics
- Sessions: 2,300
- Avg scroll depth: 67%
- Rage clicks: 142 sessions (6.1%)
- Dead clicks: 89 sessions (3.9%)
- Quick backs: 320 sessions (13.9%)

### Heatmap Analysis

**Hot zones (good)**:
- ✅ "Nhận Kit Ngay" CTA — 72% of clicks (target)
- ✅ Founder photo — 18% (engagement)

**Dead zones (issue)**:
- ❌ Comparison table — 142 clicks but NOT clickable
  - **Action**: Make rows clickable or remove visual affordance

- ❌ Founder Video thumbnail — 89 clicks but video doesn't play
  - **Action**: Fix video embed (likely broken)

### Scroll Depth

```
0%   ████████████████████ 100% (all visitors)
25%  ███████████████████ 95%   (hero section pass)
50%  ███████████████ 75%        (pain section)
67%  ████████████ 60%           (offer section) ← AVG
75%  ██████ 30%                  (FAQ section) ← DROP HERE
100% ████ 18%                    (final CTA)
```

**Bottleneck**: 75% → 100% (FAQ section drops 30% retention)
**Hypothesis**: FAQ too long OR not relevant

### Session Recordings Watched (10 sessions)

**Pattern observed in 7/10 bouncers**:
- User scrolls to pricing
- Pauses 8-15 seconds on price
- Scrolls back up to hero
- Closes tab

**Insight**: Price triggers doubt. Returning to hero suggests "is this REALLY worth 699k?"

**Recommended fix**: Add stronger value justification ABOVE the price (testimonial or value stack visualization right before price).

### Action List
1. 🔴 Fix Founder Video thumbnail (89 sessions affected)
2. 🟡 Reorganize FAQ — move top 3 objections higher
3. 🟢 A/B test: Add value justification above pricing section
4. 🟢 Make comparison table rows clickable
```

### Weekly Clarity Audit

```markdown
# Clarity Weekly Audit — Week of [Date]

## Top Friction Points (across all pages)

### Friction #1: Sales page price section
- Affected: 67% of sales page visitors
- Impact: Estimated -180 conversions/week
- Fix: Restructure offer stack vs price reveal

### Friction #2: Mobile checkout form
- Affected: 100% mobile checkout users
- Impact: -23% mobile conversion vs desktop
- Fix: Simplify form, reduce fields

### Friction #3: FAQ section length
- Affected: 30% drop here on sales page
- Impact: -15% reach final CTA
- Fix: Shorten or restructure FAQ

## Wins (keep doing)
- ✅ Hero CTA clicks 18% above benchmark
- ✅ Mobile load time fast (1.2s)
- ✅ Trust badges section has high engagement
```

## Vietnamese Market Considerations

### VN-specific patterns to watch

1. **Mobile-first behavior**: 80%+ traffic mobile. Mobile UX issues are critical.

2. **Hesitation at price**: VN buyers research more, hesitate longer at price points >500k. Build more value before price reveal.

3. **Banking app redirect drops**: When user clicks "Pay with bank app", session ends in Clarity. Don't interpret as bounce — check SePay confirmation.

4. **Zalo browser quirks**: If traffic from Zalo, expect lower JS rendering, some features may not work. Test Zalo browser separately.

5. **WhatsApp/Telegram CTAs**: VN users click "DM" CTAs more than "Buy now" sometimes. Track DM click events.

## Integration Notes

Inputs from:
- Clarity dashboard (manual screenshot or text export)
- `ga4-integration` — funnel drop-off context

Outputs to:
- `fb-ads-optimizer` — landing page friction informs ad creative
- `tiktok-ads-optimizer` — same
- `landing-page-builder` — fixes to apply
- `sales-page-blueprint` — sections to restructure
