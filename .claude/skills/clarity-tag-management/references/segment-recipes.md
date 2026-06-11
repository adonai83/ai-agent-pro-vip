# Clarity Segment Recipes — Pre-Built Filters

15 ready-to-use segment filters for finding specific user patterns in Clarity recordings.

## How to Use

In Clarity dashboard → Recordings → Filter → Custom Tag → apply combinations below.

---

## Conversion Optimization Segments

### Recipe 1: "Why high-intent users don't buy"
**Filter**:
- `engagement_level` = `high_intent`
- `clicked_buy_cta` = `true`
- `user_type` ≠ `buyer`

**Watch for**: Pricing hesitation, form friction, last-mile concerns

### Recipe 2: "Cart abandoners"
**Filter**:
- `funnel_stage` = `decision`
- `payment_intent` = `qr_shown`
- `purchase_intent` ≠ `completed`

**Watch for**: Why QR shown but no payment

### Recipe 3: "FAQ readers who didn't buy"
**Filter**:
- `opened_faq` exists (any value)
- `user_type` = `visitor`

**Watch for**: What questions need better answers

### Recipe 4: "Pricing viewers (warm pool)"
**Filter**:
- `reached_pricing` = `true`

**Use**: Build retargeting audience

### Recipe 5: "Video watchers who converted"
**Filter**:
- `video_75` = `true`
- `user_type` = `buyer`

**Use**: Lookalike seed for high-intent

---

## UX Optimization Segments

### Recipe 6: "Mobile struggling users"
**Filter**:
- `screen_size` = `mobile`
- + Rage clicks selected
- + Quick backs selected

**Watch for**: Mobile-specific UX issues

### Recipe 7: "Slow load impact"
**Filter**:
- `slow_load` = `yes`
- + Quick backs selected

**Watch for**: How load time affects bounce

### Recipe 8: "Form abandoners"
**Filter**:
- `form_started` = (any form)
- `form_completed` doesn't exist

**Watch for**: Which fields cause abandon

### Recipe 9: "Touch-only users on desktop content"
**Filter**:
- `has_touch` = `yes`
- + Engagement Time < 30s

**Watch for**: Hover-dependent UX broken on touch

### Recipe 10: "Repeat visitors who don't convert"
**Filter**:
- `visitor_type` = `returning`
- `user_type` = `visitor`

**Watch for**: What's keeping them from buying

---

## Traffic Quality Segments

### Recipe 11: "FB Ads sessions"
**Filter**:
- `traffic_source` = `facebook`

**Use**: Validate FB traffic quality vs other sources

### Recipe 12: "TikTok Ads sessions"
**Filter**:
- `traffic_source` = `tiktok`

**Use**: Compare TikTok behavior vs FB

### Recipe 13: "Specific campaign quality"
**Filter**:
- `campaign` = `Spring_2026_AI_Kit`

**Use**: Per-campaign deep dive

### Recipe 14: "Direct traffic (brand awareness)"
**Filter**:
- `channel` = `direct`

**Watch for**: Brand-aware users (high quality)

### Recipe 15: "Bot traffic candidates"
**Filter**:
- `device_memory_gb` < 4
- + Quick backs selected
- + Engagement Time < 5s

**Watch for**: Identify bot patterns

---

## A/B Test Analysis Segments

### Recipe 16: "Variant A converters"
**Filter**:
- `test_hero_variant` = `A`
- `user_type` = `buyer`

### Recipe 17: "Variant B converters"
**Filter**:
- `test_hero_variant` = `B`
- `user_type` = `buyer`

### Recipe 18: "Test combo winners"
**Filter**:
- `test_combo` = `A-A-A`  (or specific combination)

---

## Segmentation Strategy

### Daily watching (15 min)
1. Pick 1 segment from above
2. Watch 5-10 sessions
3. Note patterns
4. Document insight

### Weekly deep-dive (1 hour)
1. Compare 2 segments (e.g., buyers vs abandoners)
2. Watch 10 sessions each
3. Identify differences
4. Generate hypothesis for testing

### Monthly audit (2 hours)
1. Review all active segments
2. Update tag taxonomy if needed
3. Add new segments based on questions

## Segment Quality Indicators

### Good segment
- 10+ sessions match (statistical relevance)
- Distinct from other segments
- Actionable insights expected
- Hypothesis-driven

### Bad segment
- < 5 sessions (anecdotal)
- Too broad (`user_type = visitor` alone)
- No clear question
- Random watching

## Combining Tags for Power Filters

### AND logic
- `user_type = buyer` AND `screen_size = mobile`
- = Mobile buyers

### OR logic (via separate watches)
- Watch `user_type = buyer` sessions
- Then watch `user_type = lead` sessions
- Compare patterns

### Exclusion (NOT)
- Match: `clicked_buy_cta = true`
- Doesn't match: `purchase_intent = completed`
- = High-intent abandoners

## Common Tag Combinations

### "Hot retargeting pool"
- `reached_pricing` = `true`
- `engagement_level` = `engaged` or `high_intent`
- `purchase_intent` ≠ `completed`

→ Audience to retarget with stronger CTA

### "Friction signal"
- Rage clicks selected
- `funnel_stage` = `decision`
- `form_abandoned` = (any form)

→ Specific friction in checkout flow

### "Premium customer behavior"
- `user_type` = `buyer`
- `customer_tier` = `premium`
- `interested_product` = `premium`

→ Patterns to replicate for upselling

## Documenting Insights

For each watching session, capture:

```markdown
# Clarity Insight: [Date]

**Segment**: [filter applied]
**Sessions watched**: 10
**Common pattern**: [what stood out]
**Hypothesis**: [why it's happening]
**Test idea**: [how to validate hypothesis]
**Expected impact**: [if hypothesis true]
```

Save to `plans/reports/agent-clarity-insights/`.

## Cross-Reference with GA4

After Clarity insight → validate in GA4:

```
Clarity insight: "Mobile users abandoning at form field 3"

GA4 verification:
- Filter: device = mobile
- Event: form_abandoned
- Group by: last_field_attempted
- Verify: field 3 is top abandon point

If GA4 confirms → high-confidence finding → A/B test fix
If GA4 disagrees → check tag consistency, may be Clarity-only signal
```

## Quarterly Segment Review

Every quarter:
- Which segments produced actionable insights?
- Which are noise?
- New questions to answer → new segments?
- Drop unused segments

Keeps tag system clean.
