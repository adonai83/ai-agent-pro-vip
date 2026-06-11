# Anomaly Detection Rules

When to fire alerts during daily monitoring.

## Critical Anomalies (Auto-Alert)

### Revenue Anomalies

| Anomaly | Threshold | Severity |
|---------|-----------|----------|
| Sales drop | > 50% in 1 hour vs same time last 7d | CRITICAL |
| 0 conversions | 4+ hours since last conversion | HIGH |
| Refund spike | > 15% of revenue refunded | HIGH |
| AOV crash | > 30% drop vs 7-day avg | HIGH |
| Repeat purchase drop | > 50% drop in returning customer rate | MEDIUM |

### Traffic Anomalies

| Anomaly | Threshold | Severity |
|---------|-----------|----------|
| Visitor crash | > 50% drop vs same day last week | HIGH |
| Bot rate spike | > 30% sessions bots | HIGH |
| Sudden traffic source change | New top source > 50% | MEDIUM |
| Mobile/Desktop shift | > 20% percentage change | MEDIUM |
| Geographic shift | Non-VN traffic > 30% | INVESTIGATE |

### Conversion Anomalies

| Anomaly | Threshold | Severity |
|---------|-----------|----------|
| CR drop | > 40% drop vs 7-day avg | HIGH |
| Cart abandonment spike | > 80% (vs 60% baseline) | HIGH |
| Funnel drop new bottleneck | New step with > 40% drop | MEDIUM |
| Mobile CR 50%+ lower than desktop | (recent change) | INVESTIGATE |

### Cost Anomalies

| Anomaly | Threshold | Severity |
|---------|-----------|----------|
| CPA spike | > 100% above target | HIGH |
| CPM spike | > 80% above 7-day avg | HIGH |
| Spend not delivering | > 1M spent, 0 conversions | URGENT |
| Frequency spike | > 4 (audience saturated) | MEDIUM |

### Tracking Anomalies

| Anomaly | Threshold | Severity |
|---------|-----------|----------|
| GA4 vs SePay > 30% discrepancy | (when normally < 15%) | HIGH |
| Pixel firing missing | All sessions, no Purchase event | CRITICAL |
| Custom Conversion 0 count | When previously had volume | INVESTIGATE |

## Warning Anomalies (Watchful Monitoring)

These don't auto-alert but appear in daily report:

| Signal | Trigger |
|--------|---------|
| Engagement degrading | > 20% drop vs 7-day avg |
| Scroll depth declining | > 15% drop on key pages |
| Form abandonment rising | > 10% increase |
| Cart abandonment trending up | > 5% increase WoW |
| Brand consistency drift | (from brand-check sweep) |

## Detection Logic

### Threshold-based
Simple: current value vs threshold.

```python
if current_value < threshold:
    trigger_alert(severity)
```

### Time-comparison
Compare to historical baseline.

```python
baseline = avg(last_7_days)
deviation_pct = ((current_value - baseline) / baseline) * 100

if abs(deviation_pct) > threshold:
    trigger_alert()
```

### Trend-based
Detect direction changes.

```python
# Compute trend
recent_trend = linear_regression(last_7_days)
current_trend = linear_regression(today_so_far)

if recent_trend.slope > 0 and current_trend.slope < threshold:
    # Was rising, now declining
    trigger_alert()
```

### Anomaly score (advanced)
Use statistical methods:

```python
def is_anomaly(value, historical):
    mean = statistics.mean(historical)
    std = statistics.stdev(historical)

    # Z-score
    z = (value - mean) / std

    return abs(z) > 3  # 3 standard deviations = anomaly
```

## False Positive Handling

### Suppress false positives

Use these conditions to AVOID false alerts:

#### Day-of-week
- Sunday traffic naturally lower
- Compare to same day last week, not absolute

#### Seasonality
- Tet: huge drops expected
- Pre-Black Friday: spikes
- Use month-over-month or year-over-year for accuracy

#### Sample size
- < 100 visitors = not enough data
- Don't alert on small numbers

#### Recent changes
- Just deployed? Expect tracking discrepancies for 24h
- Just launched new campaign? Expect CPA volatility for 3 days

### Smart suppression

```python
def should_alert(metric, value, baseline):
    # Check sample size
    if metric.sample_size < 100:
        return False  # Not statistical

    # Check day pattern
    today = day_of_week()
    same_day_baseline = baselines[today]

    # Check if outside normal weekday variance
    if abs(value - same_day_baseline) < same_day_variance * 2:
        return False  # Within normal range

    # Check for known events
    if is_holiday() or recent_deploy():
        return False  # Expected variance

    return True
```

## Alert Tiers

### Tier 1: AUTO-FIX
Pre-approved actions agent can execute:
- Pause ads if "Not delivering" status
- Restore pixel if removed by deploy
- Restart Apps Script if quota error

### Tier 2: HIGH ALERT
Immediate Telegram notification:
- Critical anomalies
- Revenue / payment issues
- Customer-facing problems

### Tier 3: MEDIUM ALERT
Daily report mention:
- Warning anomalies
- Trends developing
- Audience saturation building

### Tier 4: INFO
Weekly aggregation only:
- Minor deviations
- Long-term patterns

## Alert Format

### Critical alert example
```
🚨 CRITICAL ALERT

Time: 2026-05-18 14:23
Issue: Sales drop 67% in last hour
Baseline: 12 sales/hr (7-day same time avg)
Current: 4 sales/hr
Magnitude: -8 sales/hr

Likely causes:
1. Site issue (em checking...)
2. Payment issue
3. Ad campaign paused

Em đang investigate. Update trong 15 min.
```

### High alert example
```
🔴 HIGH ALERT

Daily Report 2026-05-18

CPA spike: 480K (target 200K = +140%)
- FB Ads: 520K (worst)
- TikTok Ads: 220K (normal)

Likely cause: FB creative fatigue (frequency 3.8)

Recommended action:
- Pause Ad #1 (fatigued)
- Launch 3 new creatives (briefs ready)

Approve auto-execute? (y/n)
```

### Medium alert example
```
🟡 Daily Report mention:

Engagement dropping 18% WoW. Trend developing.
Action: Em recommend reviewing top pages with Clarity.

(Not urgent — em will deep-dive in weekly review)
```

## Anomaly Categories Library

### Category A: Site Health
- Vercel deployment failed
- Page load > 5 seconds
- HTTP errors increasing
- DNS resolution issues

### Category B: Tracking Integrity
- Pixel script missing from page
- Custom Conversion 0 count
- Tracking discrepancy > 30%
- Event firing wrong page

### Category C: Marketing Performance
- CPA spike > 100%
- ROAS drop > 50%
- Creative fatigue (frequency > 4)
- Audience saturation

### Category D: Business Health
- Revenue drop > 50%
- Refund rate > 15%
- Customer support tickets spike
- Repeat purchase declining

### Category E: User Behavior
- Bot rate spike
- Bounce rate spike
- Mobile UX issues
- Geographic targeting drift

## Quarterly Threshold Review

Every quarter, review:

1. **Which alerts fired most?**
   - Real issues or false positives?

2. **Which issues went UNDETECTED?**
   - Anomaly slipped through — adjust threshold?

3. **Update thresholds**:
   - Tighten if too many false positives
   - Loosen if missing real issues

4. **Add new categories**:
   - New business model changes → new monitors

This makes detection more accurate over time.

## Integration with Anomaly Response

When alert fires:
1. Daily monitoring DETECTS anomaly
2. Auto-route to Anomaly Response workflow (see `anomaly-response` skill)
3. Investigation begins
4. User notified throughout

Daily monitoring is "smoke detector" → Anomaly Response is "fire fighter".
