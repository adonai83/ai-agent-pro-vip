# TikTok Marketing API — Curl Library (v1.3)

Production-tested curl commands for TikTok Ads automation.

## Pre-requisites

```bash
source ~/.cnt/.env.cnt
```

Required env vars:
```bash
TIKTOK_ACCESS_TOKEN=
TIKTOK_ADVERTISER_ID=
TIKTOK_PIXEL_ID=
TIKTOK_APP_ID=
TIKTOK_APP_SECRET=
TIKTOK_REFRESH_TOKEN=
```

Base URL: `https://business-api.tiktok.com/open_api/v1.3/`

---

## 1. READ COMMANDS (auto-execute OK)

### Get advertiser info
```bash
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/advertiser/info/?advertiser_ids=$TIKTOK_ADVERTISER_ID" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq .
```

### Get all campaigns
```bash
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/campaign/get/?advertiser_id=$TIKTOK_ADVERTISER_ID" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq .
```

### Get ad groups for campaign
```bash
CAMPAIGN_ID=YOUR_CAMPAIGN_ID
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/adgroup/get/?advertiser_id=$TIKTOK_ADVERTISER_ID&filtering=%7B%22campaign_ids%22%3A%5B%22$CAMPAIGN_ID%22%5D%7D" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq .
```

### Get yesterday's report (synchronous)
```bash
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/?advertiser_id=$TIKTOK_ADVERTISER_ID&report_type=BASIC&data_level=AUCTION_AD&dimensions=%5B%22ad_id%22%2C%22stat_time_day%22%5D&metrics=%5B%22spend%22%2C%22impressions%22%2C%22clicks%22%2C%22ctr%22%2C%22cpm%22%2C%22cpc%22%2C%22video_views%22%2C%22video_views_p100%22%2C%22conversion%22%2C%22cost_per_conversion%22%2C%22complete_payment%22%2C%22complete_payment_rate%22%5D&start_date=$(date -d yesterday +%Y-%m-%d)&end_date=$(date -d yesterday +%Y-%m-%d)" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq .
```

### Get 7-day report at ad group level
```bash
START_DATE=$(date -d "7 days ago" +%Y-%m-%d)
END_DATE=$(date -d yesterday +%Y-%m-%d)

curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/?advertiser_id=$TIKTOK_ADVERTISER_ID&report_type=BASIC&data_level=AUCTION_ADGROUP&dimensions=%5B%22adgroup_id%22%5D&metrics=%5B%22spend%22%2C%22impressions%22%2C%22clicks%22%2C%22ctr%22%2C%22cpm%22%2C%22video_views%22%2C%22video_views_p100%22%2C%22conversion%22%2C%22complete_payment%22%5D&start_date=$START_DATE&end_date=$END_DATE" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq .
```

### Get audience breakdown (age + gender)
```bash
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/report/audience/get/?advertiser_id=$TIKTOK_ADVERTISER_ID&start_date=$START_DATE&end_date=$END_DATE&dimensions=%5B%22ad_id%22%2C%22age%22%2C%22gender%22%5D&metrics=%5B%22spend%22%2C%22impressions%22%2C%22clicks%22%5D" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq .
```

### Get list of audiences
```bash
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/dmp/custom_audience/list/?advertiser_id=$TIKTOK_ADVERTISER_ID" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq .
```

### Get pixel events
```bash
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/pixel/list/?advertiser_id=$TIKTOK_ADVERTISER_ID" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq .
```

---

## 2. WRITE COMMANDS (require approval)

### Pause ad group
```bash
ADGROUP_ID=YOUR_ADGROUP_ID
curl -L -X POST "https://business-api.tiktok.com/open_api/v1.3/adgroup/status/update/" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"advertiser_id\": \"$TIKTOK_ADVERTISER_ID\",
    \"adgroup_ids\": [\"$ADGROUP_ID\"],
    \"operation_status\": \"DISABLE\"
  }"
```

### Resume ad group
```bash
curl -L -X POST "https://business-api.tiktok.com/open_api/v1.3/adgroup/status/update/" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"advertiser_id\": \"$TIKTOK_ADVERTISER_ID\",
    \"adgroup_ids\": [\"$ADGROUP_ID\"],
    \"operation_status\": \"ENABLE\"
  }"
```

### Update ad group budget
```bash
ADGROUP_ID=YOUR_ADGROUP_ID
NEW_BUDGET=350000  # 350K VND

curl -L -X POST "https://business-api.tiktok.com/open_api/v1.3/adgroup/update/" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"advertiser_id\": \"$TIKTOK_ADVERTISER_ID\",
    \"adgroup_id\": \"$ADGROUP_ID\",
    \"budget\": $NEW_BUDGET
  }"
```

### Create Spark Ad (boost organic post)
```bash
# Step 1: Get TikTok video auth code from creator
# Step 2: Create Spark Ad
curl -L -X POST "https://business-api.tiktok.com/open_api/v1.3/ad/create/" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"advertiser_id\": \"$TIKTOK_ADVERTISER_ID\",
    \"adgroup_id\": \"$ADGROUP_ID\",
    \"creatives\": [{
      \"ad_name\": \"Spark Ad - [post name]\",
      \"identity_type\": \"AUTH_CODE\",
      \"identity_id\": \"AUTH_CODE_FROM_CREATOR\",
      \"ad_format\": \"SINGLE_VIDEO\",
      \"tiktok_item_id\": \"ORIGINAL_TIKTOK_POST_ID\",
      \"landing_page_url\": \"https://yourdomain.com\",
      \"call_to_action\": \"SHOP_NOW\"
    }]
  }"
```

---

## 3. TOKEN MANAGEMENT (Auto-refresh)

### Check token validity
```bash
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token_info/" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

### Refresh token (when expired)
```bash
curl -L -X POST "https://business-api.tiktok.com/open_api/v1.3/oauth2/refresh_token/" \
  -H "Content-Type: application/json" \
  -d "{
    \"app_id\": \"$TIKTOK_APP_ID\",
    \"secret\": \"$TIKTOK_APP_SECRET\",
    \"refresh_token\": \"$TIKTOK_REFRESH_TOKEN\"
  }"
# Response includes new access_token and refresh_token — save both
```

### Auto-refresh script (run weekly)
```bash
#!/bin/bash
# Save as: ~/.cnt/scripts/refresh-tiktok-token.sh

source ~/.cnt/.env.cnt

RESPONSE=$(curl -s -X POST "https://business-api.tiktok.com/open_api/v1.3/oauth2/refresh_token/" \
  -H "Content-Type: application/json" \
  -d "{
    \"app_id\": \"$TIKTOK_APP_ID\",
    \"secret\": \"$TIKTOK_APP_SECRET\",
    \"refresh_token\": \"$TIKTOK_REFRESH_TOKEN\"
  }")

NEW_ACCESS=$(echo $RESPONSE | jq -r '.data.access_token')
NEW_REFRESH=$(echo $RESPONSE | jq -r '.data.refresh_token')

if [ "$NEW_ACCESS" != "null" ]; then
  # Update .env.cnt
  sed -i "s|^TIKTOK_ACCESS_TOKEN=.*|TIKTOK_ACCESS_TOKEN=$NEW_ACCESS|" ~/.cnt/.env.cnt
  sed -i "s|^TIKTOK_REFRESH_TOKEN=.*|TIKTOK_REFRESH_TOKEN=$NEW_REFRESH|" ~/.cnt/.env.cnt
  echo "✅ TikTok token refreshed"
else
  echo "❌ Token refresh failed: $RESPONSE"
fi
```

---

## 4. ASYNC REPORT (for large data)

For reports > 100K rows, use async:

```bash
# Step 1: Create report task
TASK_ID=$(curl -L -X POST "https://business-api.tiktok.com/open_api/v1.3/report/task/create/" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"advertiser_id\": \"$TIKTOK_ADVERTISER_ID\",
    \"report_type\": \"BASIC\",
    \"data_level\": \"AUCTION_AD\",
    \"dimensions\": [\"ad_id\", \"stat_time_day\"],
    \"metrics\": [\"spend\", \"impressions\", \"clicks\"],
    \"start_date\": \"2026-05-01\",
    \"end_date\": \"2026-05-31\"
  }" | jq -r '.data.task_id')

echo "Task created: $TASK_ID"

# Step 2: Wait + check status
sleep 30
STATUS=$(curl -s "https://business-api.tiktok.com/open_api/v1.3/report/task/check/?advertiser_id=$TIKTOK_ADVERTISER_ID&task_id=$TASK_ID" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" | jq -r '.data.status')

# Step 3: Download when ready
if [ "$STATUS" == "SUCCESS" ]; then
  curl -L "https://business-api.tiktok.com/open_api/v1.3/report/task/download/?advertiser_id=$TIKTOK_ADVERTISER_ID&task_id=$TASK_ID" \
    -H "Access-Token: $TIKTOK_ACCESS_TOKEN" -o report.csv
fi
```

---

## 5. ERROR HANDLING

### Common errors

**"40105 - Access token is invalid"**
- Token expired. Run refresh.

**"40102 - Access denied"**
- Missing permissions. Re-authorize app with correct scopes.

**"40001 - Advertiser ID not found"**
- Wrong advertiser_id format (must be numeric only).

**"40016 - Daily request limit"**
- Rate limit hit. Wait 1 hour or use batch endpoints.

---

## 6. KEY METRICS REFERENCE (TikTok-specific)

| Metric Name | Description |
|-------------|-------------|
| `spend` | Total spend in VND |
| `impressions` | Times shown |
| `clicks` | Link clicks |
| `ctr` | Click-through rate (%) |
| `cpm` | Cost per 1000 impressions |
| `cpc` | Cost per click |
| `video_views` | Video views (3+ seconds) |
| `video_views_p100` | Views to 100% completion |
| `video_play_actions` | Video plays |
| `complete_payment` | Purchase events |
| `complete_payment_rate` | Purchase rate (%) |
| `cost_per_complete_payment` | CPA for purchases |
| `conversion` | Total conversions |
| `like` | Likes |
| `share` | Shares |
| `comment` | Comments |
| `follow` | Profile follows |
| `frequency` | Avg impressions per user |

---

## 7. DAILY AUTOMATION TEMPLATE

```bash
#!/bin/bash
# Save as: ~/.cnt/scripts/fetch-tiktok-daily.sh

source ~/.cnt/.env.cnt

DATE=$(date -d yesterday +%Y-%m-%d)
OUTPUT_DIR=~/.cnt/data/$DATE
mkdir -p $OUTPUT_DIR

# Yesterday's ad-level data
curl -L -X GET "https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/?advertiser_id=$TIKTOK_ADVERTISER_ID&report_type=BASIC&data_level=AUCTION_AD&dimensions=%5B%22ad_id%22%5D&metrics=%5B%22spend%22%2C%22impressions%22%2C%22clicks%22%2C%22ctr%22%2C%22cpm%22%2C%22video_views%22%2C%22video_views_p100%22%2C%22complete_payment%22%2C%22cost_per_complete_payment%22%5D&start_date=$DATE&end_date=$DATE" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN" > $OUTPUT_DIR/agent-tiktok-ads-yesterday.json

echo "✅ TikTok data saved to $OUTPUT_DIR"
```

Schedule via cron:
```bash
# Daily at 8 AM
0 8 * * * /home/Admin/.cnt/scripts/fetch-tiktok-daily.sh
```
