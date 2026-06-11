# Facebook Marketing API — Curl Library (v22.0)

Production-tested curl commands for FB Ads automation. Copy/paste with your credentials.

## Pre-requisites

```bash
# Load credentials (one-time per session)
source ~/.cnt/.env.cnt

# Verify access
curl -s "https://graph.facebook.com/v22.0/me?access_token=$FB_ACCESS_TOKEN"
```

## Required env vars
```bash
FB_ACCESS_TOKEN=EAA...
FB_AD_ACCOUNT_ID=1802531600707961    # Without 'act_' prefix
FB_BUSINESS_ID=YOUR_BUSINESS_ID
FB_PIXEL_ID=901024806286083
FB_APP_ID=991550550479987
```

---

## 1. READ COMMANDS (auto-execute OK)

### Get all campaigns
```bash
curl -s "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/campaigns?fields=id,name,status,daily_budget,lifetime_budget,objective,buying_type&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Get campaign insights (last 7 days)
```bash
CAMPAIGN_ID=6980757613238
curl -s "https://graph.facebook.com/v22.0/$CAMPAIGN_ID/insights?date_preset=last_7d&fields=spend,impressions,reach,clicks,ctr,cpm,cpc,frequency,actions,action_values&level=adset&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Get ad set details
```bash
ADSET_ID=6980757613038
curl -s "https://graph.facebook.com/v22.0/$ADSET_ID?fields=id,name,status,daily_budget,bid_strategy,optimization_goal,targeting,promoted_object&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Get specific ad performance
```bash
AD_ID=YOUR_AD_ID
curl -s "https://graph.facebook.com/v22.0/$AD_ID/insights?date_preset=last_7d&fields=spend,impressions,clicks,ctr,cpc,actions,action_values,frequency&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Get demographic breakdown
```bash
CAMPAIGN_ID=6980757613238
curl -s "https://graph.facebook.com/v22.0/$CAMPAIGN_ID/insights?date_preset=last_7d&breakdowns=age,gender&fields=spend,impressions,clicks,ctr,actions&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Get placement breakdown
```bash
curl -s "https://graph.facebook.com/v22.0/$CAMPAIGN_ID/insights?date_preset=last_7d&breakdowns=publisher_platform,platform_position&fields=spend,impressions,clicks,ctr,actions&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Get device breakdown
```bash
curl -s "https://graph.facebook.com/v22.0/$CAMPAIGN_ID/insights?date_preset=last_7d&breakdowns=device_platform,impression_device&fields=spend,impressions,clicks,ctr&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Get hourly breakdown (find best time)
```bash
curl -s "https://graph.facebook.com/v22.0/$CAMPAIGN_ID/insights?date_preset=last_7d&breakdowns=hourly_stats_aggregated_by_advertiser_time_zone&fields=spend,impressions,actions&access_token=$FB_ACCESS_TOKEN" | jq .
```

### List active audiences
```bash
curl -s "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/customaudiences?fields=id,name,subtype,approximate_count_lower_bound,operation_status&limit=50&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Get pixel events (verify firing)
```bash
curl -s "https://graph.facebook.com/v22.0/$FB_PIXEL_ID/stats?fields=count,event,start_time&access_token=$FB_ACCESS_TOKEN" | jq .
```

---

## 2. WRITE COMMANDS (require approval)

### Pause ad set
```bash
ADSET_ID=6980757613038
curl -X POST "https://graph.facebook.com/v22.0/$ADSET_ID" \
  -d "status=PAUSED" \
  -d "access_token=$FB_ACCESS_TOKEN"
```

### Resume ad set
```bash
curl -X POST "https://graph.facebook.com/v22.0/$ADSET_ID" \
  -d "status=ACTIVE" \
  -d "access_token=$FB_ACCESS_TOKEN"
```

### Update daily budget (in VND, no decimal)
```bash
NEW_BUDGET=280000  # = 280K VND
curl -X POST "https://graph.facebook.com/v22.0/$CAMPAIGN_ID" \
  -d "daily_budget=$NEW_BUDGET" \
  -d "access_token=$FB_ACCESS_TOKEN"
```

### Scale ad set budget (+30%)
```bash
ADSET_ID=6980757613038
CURRENT_BUDGET=$(curl -s "https://graph.facebook.com/v22.0/$ADSET_ID?fields=daily_budget&access_token=$FB_ACCESS_TOKEN" | jq -r .daily_budget)
NEW_BUDGET=$(echo "$CURRENT_BUDGET * 1.3" | bc | cut -d. -f1)

curl -X POST "https://graph.facebook.com/v22.0/$ADSET_ID" \
  -d "daily_budget=$NEW_BUDGET" \
  -d "access_token=$FB_ACCESS_TOKEN"
```

### Update targeting (age + gender + location)
```bash
ADSET_ID=6980757613038
curl -X POST "https://graph.facebook.com/v22.0/$ADSET_ID" \
  -d "access_token=$FB_ACCESS_TOKEN" \
  --data-urlencode 'targeting={
    "age_min":25,
    "age_max":65,
    "genders":[1,2],
    "geo_locations":{
      "countries":["VN"],
      "location_types":["home"]
    },
    "publisher_platforms":["facebook"],
    "facebook_positions":["feed","facebook_reels"],
    "device_platforms":["mobile"],
    "targeting_automation":{"advantage_audience":1}
  }'
```

### Duplicate ad set with new creative
```bash
ADSET_ID=6980757613038

# Step 1: Get current ad set
curl -s "https://graph.facebook.com/v22.0/$ADSET_ID?fields=name,daily_budget,bid_strategy,optimization_goal,billing_event,targeting,promoted_object,campaign_id&access_token=$FB_ACCESS_TOKEN" > /tmp/adset.json

# Step 2: Create duplicate (extract fields, POST new)
# Use copies endpoint:
curl -X POST "https://graph.facebook.com/v22.0/$ADSET_ID/copies" \
  -d "deep_copy=true" \
  -d "status_option=PAUSED" \
  -d "access_token=$FB_ACCESS_TOKEN"
```

### Create new ad with image + copy
```bash
CAMPAIGN_ID=6980757613238
ADSET_ID=6980757613038

# Step 1: Upload image
curl -X POST "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/adimages" \
  -F "filename=@image.jpg" \
  -F "access_token=$FB_ACCESS_TOKEN"
# → returns image hash

# Step 2: Create ad creative
curl -X POST "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/adcreatives" \
  -d "name=My Ad Creative" \
  -d "object_story_spec={\"page_id\":\"YOUR_PAGE_ID\",\"link_data\":{\"image_hash\":\"IMAGE_HASH\",\"message\":\"Ad copy here\",\"link\":\"https://yourdomain.com\",\"call_to_action\":{\"type\":\"SHOP_NOW\"}}}" \
  -d "access_token=$FB_ACCESS_TOKEN"
# → returns creative_id

# Step 3: Create ad
curl -X POST "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/ads" \
  -d "name=My New Ad" \
  -d "adset_id=$ADSET_ID" \
  -d "creative={\"creative_id\":\"CREATIVE_ID\"}" \
  -d "status=PAUSED" \
  -d "access_token=$FB_ACCESS_TOKEN"
```

---

## 3. BULK ANALYSIS COMMANDS

### Get yesterday's performance for all active ads
```bash
curl -s "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/insights?date_preset=yesterday&fields=ad_name,adset_name,campaign_name,spend,impressions,clicks,ctr,cpc,cpm,actions,frequency&level=ad&limit=100&access_token=$FB_ACCESS_TOKEN" | jq .
```

### Find ads with high frequency (saturated audience)
```bash
curl -s "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/insights?date_preset=last_7d&fields=ad_name,frequency,spend,actions&level=ad&access_token=$FB_ACCESS_TOKEN" | jq '.data[] | select(.frequency | tonumber > 3.5)'
```

### Find underperforming ads (CPA over target)
```bash
TARGET_CPA=300000  # 300K VND

curl -s "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/insights?date_preset=last_3d&fields=ad_name,spend,actions&level=ad&access_token=$FB_ACCESS_TOKEN" | \
  jq --argjson target $TARGET_CPA '.data[] |
    select(.actions != null) |
    {
      ad_name,
      spend: .spend | tonumber,
      purchases: (.actions[] | select(.action_type == "purchase") | .value | tonumber) // 0,
      cpa: ((.spend | tonumber) / ((.actions[] | select(.action_type == "purchase") | .value | tonumber) // 1))
    } |
    select(.cpa > $target)'
```

### Calculate total spend yesterday
```bash
curl -s "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/insights?date_preset=yesterday&fields=spend&access_token=$FB_ACCESS_TOKEN" | jq '.data[0].spend'
```

---

## 4. ERROR HANDLING

### Common errors

**"Invalid OAuth access token"**
```bash
# Regenerate token at:
# https://developers.facebook.com/tools/explorer/
# Permissions: ads_read, ads_management, read_insights, business_management
```

**"Application does not have permission for this action"**
```bash
# System User token recommended:
# Business Manager → Settings → Users → System Users
# Generate token → grant Ad Account access
```

**"Daily budget below minimum"**
```bash
# FB minimum: ~50K VND/day for most VN ad accounts
# Increase budget to at least 50,000
```

**"Đối tượng Advantage+ không thể đặt age_max < 65"**
```bash
# Sales objective forces age_max = 65
# Use age_range_min/max as suggestion via targeting_automation
```

**Rate limit hit**
```bash
# Wait 1 hour or use App Limit
# Check current usage:
curl -s -I "https://graph.facebook.com/v22.0/me?access_token=$FB_ACCESS_TOKEN" | grep X-App-Usage
```

---

## 5. DAILY AUTOMATION SCRIPT TEMPLATE

```bash
#!/bin/bash
# Daily FB Ads pull — runs 8:30 AM via cron

source ~/.cnt/.env.cnt

DATE=$(date -d yesterday +%Y-%m-%d)
OUTPUT_DIR=~/.cnt/data/$DATE
mkdir -p $OUTPUT_DIR

# Pull yesterday's data
curl -s "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/insights?date_preset=yesterday&fields=ad_name,adset_name,campaign_name,spend,impressions,clicks,ctr,cpc,cpm,actions,action_values,frequency&level=ad&limit=200&access_token=$FB_ACCESS_TOKEN" > $OUTPUT_DIR/agent-fb-ads-yesterday.json

# Pull 7-day data
curl -s "https://graph.facebook.com/v22.0/act_$FB_AD_ACCOUNT_ID/insights?date_preset=last_7d&fields=spend,actions,action_values&level=adset&access_token=$FB_ACCESS_TOKEN" > $OUTPUT_DIR/agent-fb-ads-week.json

echo "✅ FB Ads data saved to $OUTPUT_DIR"
```

---

## 6. INTEGRATION WITH AGENT

When Ads Agent runs `/agent-fb-ads optimize`, it should:

1. **Check token validity**:
   ```bash
   curl -s "https://graph.facebook.com/v22.0/me?access_token=$FB_ACCESS_TOKEN" | jq -e .id
   ```

2. **Check rate limit**:
   ```bash
   curl -s -I "https://graph.facebook.com/v22.0/me?access_token=$FB_ACCESS_TOKEN" | grep X-App-Usage
   ```

3. **Pull yesterday's insights** (auto-execute)

4. **Identify winners/losers** (using KPI thresholds — see `kpi-thresholds-decision-rules.md`)

5. **Recommend actions** (display to user)

6. **Wait for approval** before executing writes

7. **Execute approved actions**:
   ```bash
   # Pause loser
   curl -X POST "https://graph.facebook.com/v22.0/$LOSER_ADSET_ID" \
     -d "status=PAUSED&access_token=$FB_ACCESS_TOKEN"

   # Scale winner
   curl -X POST "https://graph.facebook.com/v22.0/$WINNER_ADSET_ID" \
     -d "daily_budget=$NEW_BUDGET&access_token=$FB_ACCESS_TOKEN"
   ```

8. **Verify changes**:
   ```bash
   curl -s "https://graph.facebook.com/v22.0/$ADSET_ID?fields=status,daily_budget&access_token=$FB_ACCESS_TOKEN"
   ```

9. **Save report**: `~/.cnt/data/$DATE/fb-optimization-report.md`

---

## 7. SECURITY BEST PRACTICES

- ✅ Store tokens in `~/.cnt/.env.cnt` (chmod 600)
- ✅ Use System User token (permanent) over user token (60-day expiry)
- ✅ Never paste tokens in chat — reference variable name only
- ✅ Use minimum permissions: `ads_read` for analysis, `ads_management` only when needed
- ❌ Never commit tokens to git
- ❌ Never expose tokens in logs/screenshots
- 🔄 Rotate quarterly (or immediately if exposed)
