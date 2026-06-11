# GA4 Data API — Curl Library

Production-tested curl commands for GA4 data pulls. Uses gcloud service account auth (alternative to Claude Chrome extension).

## Setup Once

### 1. Create GCP Project + Enable Data API
```bash
# Visit https://console.cloud.google.com
# Create project → enable "Google Analytics Data API"
gcloud config set project YOUR_PROJECT_ID
gcloud services enable analyticsdata.googleapis.com
```

### 2. Create Service Account
```bash
# In GCP Console → IAM → Service Accounts → Create
# Or via CLI:
gcloud iam service-accounts create ga4-reader \
  --display-name="GA4 Data Reader"

# Get JSON key
gcloud iam service-accounts keys create ~/.cnt/agent-ga4-service-account.json \
  --iam-account=ga4-reader@YOUR_PROJECT.iam.gserviceaccount.com
```

### 3. Grant GA4 Property Access
```bash
# In GA4 dashboard: Admin → Property Access Management
# Add service account email: ga4-reader@YOUR_PROJECT.iam.gserviceaccount.com
# Role: Viewer (read-only)
```

### 4. Authenticate
```bash
export GOOGLE_APPLICATION_CREDENTIALS=~/.cnt/agent-ga4-service-account.json
gcloud auth application-default login

# Get access token (use in curl)
TOKEN=$(gcloud auth print-access-token)
```

### Required env vars
```bash
GA4_PROPERTY_ID=537348930
GA4_MEASUREMENT_ID=G-0KWG8XYNKB
GA4_SERVICE_ACCOUNT_KEY=~/.cnt/agent-ga4-service-account.json
```

---

## 1. CORE REPORTS

### Daily traffic snapshot
```bash
source ~/.cnt/.env.cnt
TOKEN=$(gcloud auth print-access-token)

curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "yesterday", "endDate": "yesterday"}],
    "dimensions": [{"name": "sessionSource"}, {"name": "sessionMedium"}],
    "metrics": [
      {"name": "sessions"},
      {"name": "totalUsers"},
      {"name": "conversions"},
      {"name": "totalRevenue"}
    ]
  }' | jq .
```

### 7-day traffic report
```bash
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "7daysAgo", "endDate": "yesterday"}],
    "dimensions": [{"name": "sessionSource"}, {"name": "sessionMedium"}],
    "metrics": [
      {"name": "sessions"},
      {"name": "totalUsers"},
      {"name": "newUsers"},
      {"name": "engagementRate"},
      {"name": "conversions"},
      {"name": "totalRevenue"}
    ],
    "orderBys": [{"metric": {"metricName": "totalRevenue"}, "desc": true}]
  }' | jq .
```

### Funnel: Landing → Purchase
```bash
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "7daysAgo", "endDate": "yesterday"}],
    "dimensions": [{"name": "eventName"}],
    "metrics": [{"name": "eventCount"}, {"name": "totalUsers"}],
    "dimensionFilter": {
      "filter": {
        "fieldName": "eventName",
        "inListFilter": {
          "values": ["page_view", "view_item", "begin_checkout", "add_payment_info", "purchase"]
        }
      }
    }
  }' | jq .
```

### Page performance
```bash
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "7daysAgo", "endDate": "yesterday"}],
    "dimensions": [{"name": "pagePath"}],
    "metrics": [
      {"name": "screenPageViews"},
      {"name": "userEngagementDuration"},
      {"name": "conversions"},
      {"name": "totalRevenue"}
    ],
    "orderBys": [{"metric": {"metricName": "screenPageViews"}, "desc": true}],
    "limit": 20
  }' | jq .
```

### Device + Country breakdown
```bash
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "7daysAgo", "endDate": "yesterday"}],
    "dimensions": [
      {"name": "deviceCategory"},
      {"name": "country"}
    ],
    "metrics": [
      {"name": "sessions"},
      {"name": "conversions"},
      {"name": "conversionRate"}
    ]
  }' | jq .
```

### E-commerce report
```bash
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "30daysAgo", "endDate": "yesterday"}],
    "dimensions": [{"name": "itemName"}],
    "metrics": [
      {"name": "itemsViewed"},
      {"name": "itemsAddedToCart"},
      {"name": "itemsCheckedOut"},
      {"name": "itemsPurchased"},
      {"name": "itemRevenue"}
    ]
  }' | jq .
```

### Attribution comparison
```bash
# First-touch vs Last-touch vs Data-driven
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "30daysAgo", "endDate": "yesterday"}],
    "dimensions": [
      {"name": "firstUserSource"},
      {"name": "sessionSource"}
    ],
    "metrics": [
      {"name": "sessions"},
      {"name": "conversions"},
      {"name": "totalRevenue"}
    ]
  }' | jq .
```

### User retention (cohort)
```bash
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "30daysAgo", "endDate": "yesterday"}],
    "dimensions": [{"name": "cohort"}, {"name": "cohortNthWeek"}],
    "metrics": [{"name": "cohortActiveUsers"}, {"name": "cohortTotalUsers"}],
    "cohortSpec": {
      "cohorts": [{
        "name": "30 days cohort",
        "dimension": "firstSessionDate",
        "dateRange": {"startDate": "30daysAgo", "endDate": "yesterday"}
      }],
      "cohortsRange": {
        "granularity": "WEEKLY",
        "startOffset": 0,
        "endOffset": 4
      }
    }
  }' | jq .
```

---

## 2. REAL-TIME REPORT

### Realtime users
```bash
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runRealtimeReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dimensions": [{"name": "country"}, {"name": "city"}],
    "metrics": [{"name": "activeUsers"}]
  }' | jq .
```

---

## 3. CUSTOM EVENTS

### Specific event counts
```bash
EVENT_NAME=purchase

curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d "{
    \"dateRanges\": [{\"startDate\": \"yesterday\", \"endDate\": \"yesterday\"}],
    \"dimensions\": [{\"name\": \"eventName\"}],
    \"metrics\": [{\"name\": \"eventCount\"}],
    \"dimensionFilter\": {
      \"filter\": {
        \"fieldName\": \"eventName\",
        \"stringFilter\": {\"value\": \"$EVENT_NAME\"}
      }
    }
  }" | jq .
```

---

## 4. MEASUREMENT PROTOCOL (Server-Side Events)

For server-side tracking when client-side fails:

```bash
# Get API Secret from: GA4 → Admin → Data Streams → Web → Measurement Protocol API Secrets

API_SECRET=YOUR_API_SECRET
CLIENT_ID=$(uuidgen)  # Or use stored client_id

curl -X POST "https://www.google-analytics.com/mp/collect?measurement_id=$GA4_MEASUREMENT_ID&api_secret=$API_SECRET" \
  -H "Content-Type: application/json" \
  -d "{
    \"client_id\": \"$CLIENT_ID\",
    \"events\": [{
      \"name\": \"purchase\",
      \"params\": {
        \"transaction_id\": \"TX123\",
        \"currency\": \"VND\",
        \"value\": 699000,
        \"items\": [{
          \"item_id\": \"aakp-001\",
          \"item_name\": \"AI Agent Kit Pro\",
          \"price\": 699000,
          \"quantity\": 1
        }]
      }
    }]
  }"
```

---

## 5. ERROR HANDLING

### Common errors

**"PERMISSION_DENIED"**
- Service account doesn't have GA4 Property access
- Re-add service account email in GA4 Admin → Property Access Management

**"Token has been expired or revoked"**
```bash
gcloud auth application-default login --no-launch-browser
```

**"INVALID_ARGUMENT: The metric ... is not allowed for the dimension"**
- Some metrics incompatible with dimensions
- Check compatibility: https://ga-dev-tools.google/agent-ga4/dimensions-metrics-explorer/

**Rate limit (quota)**
- GA4 free tier: 250K tokens/property/day
- Reduce report complexity or split into smaller calls

---

## 6. DAILY AUTOMATION SCRIPT

```bash
#!/bin/bash
# ~/.cnt/scripts/fetch-ga4-daily.sh

source ~/.cnt/.env.cnt
export GOOGLE_APPLICATION_CREDENTIALS=$GA4_SERVICE_ACCOUNT_KEY
TOKEN=$(gcloud auth print-access-token)

DATE=$(date -d yesterday +%Y-%m-%d)
OUTPUT_DIR=~/.cnt/data/$DATE
mkdir -p $OUTPUT_DIR

# Acquisition report
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "yesterday", "endDate": "yesterday"}],
    "dimensions": [{"name": "sessionSource"}, {"name": "sessionMedium"}],
    "metrics": [
      {"name": "sessions"},
      {"name": "conversions"},
      {"name": "totalRevenue"}
    ]
  }' > $OUTPUT_DIR/agent-ga4-acquisition.json

# Funnel report
curl -s "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "yesterday", "endDate": "yesterday"}],
    "dimensions": [{"name": "eventName"}],
    "metrics": [{"name": "eventCount"}],
    "dimensionFilter": {
      "filter": {
        "fieldName": "eventName",
        "inListFilter": {"values": ["page_view", "view_item", "begin_checkout", "purchase"]}
      }
    }
  }' > $OUTPUT_DIR/agent-ga4-funnel.json

echo "✅ GA4 data saved to $OUTPUT_DIR"
```

Schedule:
```bash
# Daily 8 AM
0 8 * * * /home/Admin/.cnt/scripts/fetch-ga4-daily.sh
```

---

## 7. INTEGRATION WITH AGENT

When Ads Agent runs `/agent-ga4 daily`:

1. **Check service account valid**:
   ```bash
   gcloud auth print-access-token
   ```

2. **Pull yesterday's report** (auto-execute, cached 1 hour)

3. **Parse + analyze**:
   - Total sessions vs target
   - Conversion rate vs target
   - Top sources
   - Funnel drop-offs

4. **Save to cache**: `~/.cnt/data/$DATE/agent-ga4-{report}.json`

5. **Generate insights** using parsed data

6. **Cross-reference with FB Ads + Clarity** (see `cross-source-reconciliation.md`)

---

## 8. ALTERNATIVE: CLAUDE CHROME EXTENSION

If service account setup too complex, use Claude Chrome extension instead:

- Pros: No GCP setup, 15-min install
- Cons: Slower, less reliable for batch reports
- See: `ga4-via-claude-chrome.md` in same folder

**Recommend service account for power users running daily automated reports.**
