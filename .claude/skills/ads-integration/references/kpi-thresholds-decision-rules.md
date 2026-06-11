# KPI Thresholds + Decision Rules

Production-tested KPI tables and automated decision rules for FB Ads + TikTok Ads + GA4 + Clarity. Memorize these.

## How to Use This Reference

When analyzing ad performance, agent must:
1. Compare current metrics against thresholds
2. Apply decision rules (scale / continue / refresh / kill)
3. Recommend specific action with expected impact

---

## 1. FACEBOOK ADS THRESHOLDS (VN Digital Product)

### Performance metrics

| Metric | Target ✅ | Warning 🟡 | Kill 🔴 |
|--------|----------|------------|---------|
| **CPM** | ≤ 100K VND | 100-150K | > 150K |
| **CTR (Link)** | ≥ 3% | 1.5-3% | < 1.5% |
| **CPC** | ≤ 8K | 8-15K | > 15K |
| **Cost per ViewContent** | ≤ 30K | 30-60K | > 60K |
| **Cost per Add to Cart** | ≤ 40K | 40-80K | > 80K |
| **Cost per Initiate Checkout** | ≤ 100K | 100-200K | > 200K |
| **CPA (Purchase)** | ≤ 200K | 200-400K | > 400K |
| **ROAS** | ≥ 2.5x | 1-2.5x | < 1x |
| **Frequency** | ≤ 3.0 | 3-5 | > 5 |
| **Quality Ranking** | Above avg | Average | Below avg |
| **Engagement Ranking** | Above avg | Average | Below avg |
| **Conversion Ranking** | Above avg | Average | Below avg |

### Adjusted thresholds by price tier

| Product price | Target CPA | Kill CPA |
|----------------|------------|----------|
| 200-500K | ≤ 150K | > 300K |
| 500K-1M | ≤ 300K | > 500K |
| 1M-3M | ≤ 600K | > 1M |
| 3M+ | ≤ 1M | > 2M |

---

## 2. TIKTOK ADS THRESHOLDS (VN Digital Product)

### TikTok-specific metrics

| Metric | Target ✅ | Warning 🟡 | Kill 🔴 |
|--------|----------|------------|---------|
| **CPM** | ≤ 60K | 60-100K | > 100K |
| **VTR (6s view)** | ≥ 50% | 30-50% | < 30% |
| **CTR** | ≥ 1.5% | 0.8-1.5% | < 0.8% |
| **CPC** | ≤ 6K | 6-12K | > 12K |
| **CPA** | ≤ 180K | 180-300K | > 300K |
| **ROAS** | ≥ 3.0x | 1.5-3x | < 1.5x |
| **Engagement rate** | ≥ 5% | 2-5% | < 2% |
| **Frequency** | ≤ 2.5 | 2.5-4 | > 4 |

### Key differences from FB
- TikTok fatigues 2-3x faster (refresh creatives weekly)
- VTR is leading indicator (drops before CTR)
- Frequency tolerance lower (2.5 instead of 3.0)
- Spark Ads outperform traditional by 30-50%

---

## 3. GA4 FUNNEL THRESHOLDS

### Conversion rates by step

| Step | Target ✅ | Warning 🟡 | Critical 🔴 |
|------|----------|------------|--------------|
| **Landing → Sales page** | ≥ 50% | 30-50% | < 30% |
| **Sales page → Pricing view** | ≥ 40% | 25-40% | < 25% |
| **Pricing → Begin checkout** | ≥ 15% | 8-15% | < 8% |
| **Begin checkout → Add payment** | ≥ 60% | 40-60% | < 40% |
| **Add payment → Purchase** | ≥ 40% | 25-40% | < 25% |
| **Overall (LP → Purchase)** | ≥ 1.5% | 0.8-1.5% | < 0.8% |

### Traffic quality

| Metric | Target | Warning |
|--------|--------|---------|
| Vietnam visitors | > 90% | 80-90% |
| Mobile traffic | 60-80% | < 60% or > 90% |
| Engagement rate | > 50% | 30-50% |
| Pages per session | > 1.5 | 1-1.5 |
| Avg session duration | > 60s | 30-60s |

---

## 4. MICROSOFT CLARITY THRESHOLDS

### Engagement signals

| Metric | Target ✅ | Warning 🟡 | Critical 🔴 |
|--------|----------|------------|--------------|
| **Bot rate** | < 10% | 10-25% | > 25% |
| **Avg active time** | > 60s | 30-60s | < 30s |
| **Avg scroll depth** | > 50% | 30-50% | < 30% |
| **Rage clicks** | < 5% sessions | 5-15% | > 15% |
| **Dead clicks** | < 10% sessions | 10-25% | > 25% |
| **Quick backs** | < 10% sessions | 10-25% | > 25% |
| **JavaScript errors** | < 3% sessions | 3-10% | > 10% |

---

## 5. DECISION RULES — WHEN TO SCALE

### FB Ads scaling
**SCALE +30% budget IF:**
- ROAS > 2.5x for 3+ consecutive days
- CPA < target × 0.8 (20% better than target)
- Frequency < 2.5 (not saturating)
- Quality ranking ≥ Average

**SCALE +50% budget IF:**
- All above PLUS
- ROAS > 4x
- Audience size > 1M people
- Have 5+ working creatives to rotate

**SCALE rate per day**:
- 20% per day (safe, FB algo handles)
- 30%+ resets learning phase (use sparingly)

### TikTok Ads scaling
**SCALE +50% IF:**
- ROAS > 3x for 5+ days
- VTR > 55% (sustained)
- Spark Ad (organic post had 1k+ views first)

**Note**: TikTok scales faster than FB. Can do daily 30-50%.

---

## 6. DECISION RULES — WHEN TO KILL

### FB Ads kill criteria
**KILL ad immediately IF:**
- 0 purchases after spending 1M VND
- CPA > target × 2 for 3+ days
- CTR < 1% for 3+ days
- Quality ranking Below Average × 2 metrics

**KILL ad set if:**
- All ads in ad set above thresholds
- Audience exhausted (frequency > 5)

**KILL campaign if:**
- Daily spend > 500K with 0 conversions for 5+ days
- Account got policy warning
- Site down (check Vercel first)

### TikTok Ads kill criteria
**KILL ad immediately IF:**
- VTR < 35% after 30K impressions
- ROAS < 1x for 5+ days
- CTR < 0.6% for 3+ days

---

## 7. DECISION RULES — WHEN TO REFRESH CREATIVE

**REFRESH IF:**
- Frequency > 3.5 (FB) or > 3 (TikTok)
- CTR dropped 30%+ from peak
- Same audience seen ad 5+ times
- Day 14+ (FB) or Day 7+ (TikTok) of same creative

**HOW TO REFRESH:**
1. Keep winning hook, change visual
2. Keep visual, change hook
3. Keep both, change CTA
4. New audio (TikTok especially)
5. New audience (if creative still good)

---

## 8. DECISION RULES — WHEN TO PAUSE & INVESTIGATE

**PAUSE entire campaign for investigation IF:**
- ROAS drops > 50% in 24 hours (no obvious reason)
- Spend > 1M with 0 conversions
- Multiple ads showing "Limited delivery"
- Account warning from Meta

**Investigation checklist:**
- Site down? (curl check)
- Payment processor broken? (test SePay)
- Pixel firing? (Pixel Helper)
- Competitor ad spend spike? (Ad Library)
- Seasonal effect? (Tet, holidays)

---

## 9. PERMISSION MODEL

### Auto-execute (no approval)
- ✅ Read any insights
- ✅ Generate reports
- ✅ Save data to cache
- ✅ Send Telegram notifications
- ✅ Resume paused ads (only if paused by error)

### Requires user approval
- ❌ Pause active campaigns
- ❌ Change budget any direction
- ❌ Update targeting
- ❌ Create new ads
- ❌ Update Custom Audiences

### Pre-approved (in scheduled workflow)
If user pre-approves rules like "auto-pause if CPA > 1M", execute without ask.
Otherwise: always ask first.

---

## 10. AUTOMATED DAILY DECISION FLOW

```
1. Pull yesterday's data (FB + TikTok + GA4 + Clarity)
   ↓
2. For each ad in each platform:
   ├── Spent enough for statistical significance? (>100 clicks or >50K impressions)
   │   NO → Skip, wait
   │   YES ↓
   ├── ROAS > target × 1.3? (40% above)
   │   YES → Add to SCALE list
   │   NO ↓
   ├── ROAS = target × 0.7 to 1.3? (within band)
   │   YES → Add to CONTINUE list
   │   NO ↓
   ├── ROAS < kill threshold for 3+ days?
   │   YES → Add to KILL list
   │   NO → Add to WATCH list
   ↓
3. Generate recommendations:
   - SCALE list: +30% budget proposals
   - WATCH list: monitor closely, refresh if Day 7+
   - KILL list: pause + lessons learned
   ↓
4. Cross-reference Clarity:
   - High-spend, low-quality? → audience issue
   - Low engagement landing? → page issue, not ad
   - High bot rate? → targeting issue
   ↓
5. Output report + ask user approval for actions
   ↓
6. Execute approved actions
   ↓
7. Verify changes applied
```

---

## 11. RED FLAGS (Always Flag to User)

Even if not at "kill" threshold, alert user when:

| Red Flag | Action |
|----------|--------|
| Sudden CPM spike (>50% in 24h) | Investigate auction competition |
| Frequency rising 30%+ in 3 days | Refresh creative urgently |
| Bot rate > 25% | Tighten audience targeting |
| Multiple ads showing "Limited delivery" | Account-level issue |
| Refunds > 10% of revenue | Product issue, not ads |
| Add-to-cart > Purchase ratio < 2:1 | Checkout broken |
| Mobile conversion 50% lower than desktop | Mobile UX broken |
| TikTok comments turning negative | Creative may be off-brand |

---

## 12. REPORTING THRESHOLDS BY DAY

Different rules for different ad ages:

**Day 1-3 (Learning phase)**:
- Don't kill yet, even if low ROAS
- FB algo still optimizing
- Wait for statistical significance

**Day 4-7 (Validation)**:
- Real performance visible
- Make scale/kill decisions

**Day 8-14 (Mature)**:
- Monitor for fatigue signs
- Plan refresh

**Day 14+ (Fatigue territory)**:
- Refresh creative or kill
- Especially TikTok (Day 7+)

---

## 13. SEASONAL ADJUSTMENTS (VN)

### Lunar New Year (Tet)
- 7 days before: ROAS drops 30%
- During Tet: pause non-essential ads
- 7 days after: recovery + spending rebound

### Black Friday / 11.11 / 12.12
- CPM doubles
- ROAS may stay if creative addresses urgency
- Plan budget 2x for these dates

### Mid-Autumn
- Family-focused creatives win
- Gift-focused offers spike

### August (back to school)
- Education / planning products win
- Family budgets shift

Use historical YoY data to calibrate.

---

## 14. MEMORIZE THIS

Top 5 rules to always remember:

1. **ROAS > 2.5x consistent = scale**
2. **Frequency > 3 = refresh** (TikTok > 2.5)
3. **0 purchases after 1M spent = kill**
4. **Bot rate > 25% = targeting broken**
5. **Investigate before pausing — site/checkout issues mimic ad issues**
