# Microsoft Clarity Data Export API — Curl Library

Production-tested curl commands for Clarity data pulls.

## Pre-requisites

```bash
source ~/.cnt/.env.cnt
```

Required env vars:
```bash
CLARITY_API_TOKEN=eyJhbGc...
CLARITY_PROJECT_ID=wqt02lg94n
```

**Rate limit**: 10 calls/day. Use caching aggressively.

Base URL: `https://www.clarity.ms/export-data/api/v1/`

---

## 1. CORE INSIGHTS QUERIES

### Live insights (current state)
```bash
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=1" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" | jq .
```

### Full breakdown — 3 days
```bash
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=3&dimension1=Country&dimension2=Device&dimension3=Browser" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" | jq .
```

### Traffic source analysis
```bash
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=3&dimension1=Source" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" | jq .
```

### Per-page performance
```bash
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=3&dimension1=URL" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" | jq .
```

### Device + OS breakdown
```bash
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=7&dimension1=Device&dimension2=OS" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" | jq .
```

### Custom tag analysis (segments)
```bash
# After tagging users via clarity("set", "user_type", "buyer")
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=7&dimension1=user_type" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" | jq .
```

---

## 2. AVAILABLE DIMENSIONS

| Dimension | Description |
|-----------|-------------|
| `Country` | User country |
| `Device` | Desktop / Mobile / Tablet |
| `OS` | iOS / Android / Windows / etc. |
| `Browser` | Chrome / Safari / Firefox / etc. |
| `Source` | Referrer source |
| `URL` | Page path |
| `Channel` | Direct / Organic / Paid / Social |
| `Custom tags` | Any tag you set via `clarity("set", "tag_name", "value")` |

Combine up to 3 dimensions per call (`dimension1`, `dimension2`, `dimension3`).

---

## 3. AVAILABLE METRICS (in response)

| Metric | Description |
|--------|-------------|
| `Sessions` | Total sessions |
| `Pages per Session` | Average pages viewed |
| `Engagement Time` | Active time on site (seconds) |
| `Scroll Depth` | Average scroll % |
| `Rage Clicks` | Sessions with rapid repeated clicks |
| `Dead Clicks` | Clicks that didn't trigger action |
| `Excessive Scrolling` | Sessions with back-and-forth scrolling |
| `Quick Backs` | Bounce within 30 seconds |
| `Bot Sessions` | Filtered bot traffic |

---

## 4. RESPONSE FORMAT

Typical response structure:
```json
{
  "informationMessage": "...",
  "totalSessionCount": 234,
  "totalBotSessionCount": 12,
  "distinctUserCount": 198,
  "PagesPerSessionPercentage": [
    {"dimensions": ["Vietnam", "Mobile", "Chrome"], "value": "1.45"},
    ...
  ],
  "EngagementTime": [...],
  "ScrollDepth": [...],
  "RageClicks": [...],
  ...
}
```

Parse with `jq`:
```bash
RESPONSE=$(curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=3" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN")

# Total sessions
echo $RESPONSE | jq '.totalSessionCount'

# Bot rate
echo $RESPONSE | jq '(.totalBotSessionCount / .totalSessionCount * 100)'

# Top page by rage clicks
echo $RESPONSE | jq '.RageClicks | sort_by(.value | tonumber) | reverse | .[0]'
```

---

## 5. CACHING STRATEGY (CRITICAL)

Clarity API limit: 10 calls/day. Must cache aggressively.

### Daily fetch script
```bash
#!/bin/bash
# ~/.cnt/scripts/fetch-clarity-daily.sh

source ~/.cnt/.env.cnt

DATE=$(date +%Y-%m-%d)
OUTPUT_DIR=~/.cnt/data/$DATE
mkdir -p $OUTPUT_DIR

# Check if already fetched today
if [ -f "$OUTPUT_DIR/agent-clarity-fetched.flag" ]; then
  echo "✅ Already fetched today, skipping"
  exit 0
fi

# Fetch all dimensions in batch (counts as 1 call)
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=1&dimension1=URL&dimension2=Device&dimension3=Country" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" > $OUTPUT_DIR/agent-clarity-yesterday.json

# 7-day data
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=7&dimension1=URL&dimension2=Source" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" > $OUTPUT_DIR/agent-clarity-week.json

touch $OUTPUT_DIR/agent-clarity-fetched.flag
echo "✅ Clarity data cached"
```

Schedule:
```bash
# Once per day, 8 AM
0 8 * * * /home/Admin/.cnt/scripts/fetch-clarity-daily.sh
```

### Cache TTL
- Yesterday's data: cache 24h (won't change)
- Live data: cache 6 hours (within rate limit)
- Long-range data: cache 1 day

---

## 6. ANALYSIS PATTERNS

### Find bot rate
```bash
RESPONSE=$(cat ~/.cnt/data/$DATE/agent-clarity-yesterday.json)

TOTAL=$(echo $RESPONSE | jq '.totalSessionCount')
BOTS=$(echo $RESPONSE | jq '.totalBotSessionCount')
BOT_RATE=$(echo "scale=2; $BOTS / $TOTAL * 100" | bc)

echo "Bot rate: $BOT_RATE%"
# Target: < 10%
# Warning: 10-25%
# Critical: > 25%
```

### Find pages with most rage clicks
```bash
echo $RESPONSE | jq '.RageClicks | sort_by(.value | tonumber) | reverse | .[0:5]'
```

### Find pages with low engagement (< 30s)
```bash
echo $RESPONSE | jq '.EngagementTime | map(select(.value | tonumber < 30))'
```

### Compare mobile vs desktop engagement
```bash
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=7&dimension1=Device" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" | \
  jq '.EngagementTime'
```

---

## 7. CROSS-REFERENCE WITH OTHER SOURCES

### Find ad campaigns sending bot traffic
```bash
# Get FB Ads landing page (UTM source = facebook)
# Compare with Clarity Source dimension

# Step 1: Get Clarity by Source
curl -s "https://www.clarity.ms/export-data/api/v1/project-live-insights?numOfDays=7&dimension1=Source" \
  -H "Authorization: Bearer $CLARITY_API_TOKEN" > /tmp/agent-clarity-sources.json

# Step 2: Filter Facebook sessions
jq '.[] | select(.dimensions | contains(["facebook"]))' /tmp/agent-clarity-sources.json

# Step 3: Calculate bot rate per source
# If facebook bot rate > 25% → audience targeting too broad
```

---

## 8. ERROR HANDLING

### Common errors

**"Unauthorized"**
- Token wrong or expired
- Regenerate at Clarity → Settings → Data Export

**"Rate limit exceeded"**
- 10 calls/day limit hit
- Wait until next day OR cache properly

**"Project not found"**
- Wrong project ID
- Verify: Clarity dashboard → Settings → Project Settings → Project ID

**Empty response**
- No data for date range (new site)
- Wait 24-48h after tracking install for data to populate

---

## 9. WATCH SESSION RECORDINGS (via UI, not API)

Clarity API doesn't expose recordings directly. To watch:

1. Login to Clarity dashboard
2. Recordings tab
3. Filter by:
   - Rage clicks (frustration)
   - Bouncers (< 30s sessions)
   - Converters (purchased)
   - Specific page
   - Custom tag (e.g., `user_type:buyer`)

4. Use Claude Chrome extension to navigate + summarize sessions automatically

---

## 10. INTEGRATION WITH AGENT

When Ads Agent runs `/agent-clarity audit`:

1. **Check cache first** (avoid wasted API calls):
   ```bash
   if [ -f "$OUTPUT_DIR/agent-clarity-yesterday.json" ]; then
     DATA=$(cat $OUTPUT_DIR/agent-clarity-yesterday.json)
   else
     # Fetch fresh
     DATA=$(curl -s "..." -H "...")
   fi
   ```

2. **Parse + analyze**:
   - Sessions vs target
   - Bot rate trend
   - Top friction pages
   - Engagement quality

3. **Generate report**:
   - Top 3 UX issues
   - Specific page fixes
   - Hypothesis-driven recommendations

4. **Cross-reference with GA4 + FB Ads**:
   - Where do bouncers come from?
   - Which traffic source has lowest engagement?

5. **Save**: `~/.cnt/data/$DATE/agent-clarity-insights.md`

---

## 11. KEY THRESHOLDS

| Metric | Good | Warning | Critical |
|--------|------|---------|----------|
| Bot rate | < 10% | 10-25% | > 25% |
| Mobile engagement | > 60s | 30-60s | < 30s |
| Scroll depth average | > 50% | 30-50% | < 30% |
| Rage clicks % | < 5% sessions | 5-15% | > 15% |
| Dead clicks % | < 10% sessions | 10-25% | > 25% |
| Quick backs | < 10% sessions | 10-25% | > 25% |
| Script errors | < 3% sessions | 3-10% | > 10% |

Use these to flag anomalies in daily reports.
