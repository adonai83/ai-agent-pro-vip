# 📊 GA4 Data API Setup

> Pull sessions/conversions/funnel data từ Google Analytics 4 cho dashboard.

## Why GA4

- Cross-channel attribution (Analyst's framework)
- Funnel analysis (CRO Lead's deep-dive)
- Real-time + historical data
- Free with high quota

## Bước 1: GA4 Property Setup

1. Vào https://analytics.google.com
2. Admin → **Create Property**
3. Choose "GA4"
4. Note **Property ID** (9-digit number, e.g., `287654321`)

→ Save → `GA4_PROPERTY_ID` env var.

## Bước 2: Enable Data API

1. Vào https://console.cloud.google.com
2. Create new project: "AI Agent Kit Pro Premium"
3. APIs & Services → **Library**
4. Search "Google Analytics Data API"
5. Click → **Enable**

## Bước 3: Create Service Account

1. APIs & Services → **Credentials**
2. **+ Create Credentials** → **Service Account**
3. Name: "AI Agent Kit Premium Data Reader"
4. Role: **Viewer** (sufficient cho read)
5. Click **Done**

## Bước 4: Generate Service Account Key

1. Click vào service account vừa tạo
2. **Keys** tab → **Add Key** → **Create New Key**
3. Format: **JSON**
4. Click **Create** → file `.json` downloads

→ Open file, copy ENTIRE JSON content as single line string.

→ Save → `GA4_SERVICE_ACCOUNT_JSON` env var.

## Bước 5: Grant Service Account Access trong GA4

1. GA4 Admin → **Account Access Management**
2. **+** → **Add users**
3. Email: service account email (format: `xxx@xxx.iam.gserviceaccount.com`)
4. Role: **Viewer**
5. Save

## Bước 6: Test API Call

```bash
# Using @google-analytics/data SDK (recommend)
npm install @google-analytics/data

# Or REST API direct
ACCESS_TOKEN=$(gcloud auth application-default print-access-token)
curl -X POST \
  "https://analyticsdata.googleapis.com/v1beta/properties/$GA4_PROPERTY_ID:runReport" \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "dateRanges": [{"startDate": "7daysAgo", "endDate": "today"}],
    "metrics": [{"name": "sessions"}, {"name": "conversions"}],
    "dimensions": [{"name": "country"}]
  }'
```

## Bước 7: Common Queries

### Pull 7-day sessions + conversions
```javascript
const response = await analyticsClient.runReport({
  property: `properties/${GA4_PROPERTY_ID}`,
  dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
  metrics: [
    { name: 'sessions' },
    { name: 'totalUsers' },
    { name: 'conversions' },
    { name: 'totalRevenue' },
  ],
  dimensions: [{ name: 'date' }],
});
```

### Pull funnel (LP → ATC → Purchase)
```javascript
const response = await analyticsClient.runReport({
  property: `properties/${GA4_PROPERTY_ID}`,
  dateRanges: [{ startDate: '30daysAgo', endDate: 'today' }],
  metrics: [{ name: 'eventCount' }],
  dimensions: [{ name: 'eventName' }],
  dimensionFilter: {
    filter: {
      fieldName: 'eventName',
      inListFilter: {
        values: ['page_view', 'view_item', 'add_to_cart', 'begin_checkout', 'purchase'],
      },
    },
  },
});
```

### Channel attribution
```javascript
const response = await analyticsClient.runReport({
  property: `properties/${GA4_PROPERTY_ID}`,
  dateRanges: [{ startDate: '7daysAgo', endDate: 'today' }],
  metrics: [
    { name: 'sessions' },
    { name: 'conversions' },
    { name: 'totalRevenue' },
  ],
  dimensions: [
    { name: 'sessionSource' },
    { name: 'sessionMedium' },
  ],
});
```

## Bước 8: Add to Vercel

```bash
echo "287654321" | vercel env add GA4_PROPERTY_ID production
# JSON full content:
cat service-account.json | vercel env add GA4_SERVICE_ACCOUNT_JSON production --sensitive
```

Redeploy:
```bash
vercel deploy --prod
```

## Quotas (Free Tier)

- Per project: 250,000 tokens/day
- Per property: 25,000 tokens/hour
- Per user: 50 reqs/second

→ Dashboard cache data 5 phút → safe with free quota.

## Custom Events Setup

If not yet configured:

1. GA4 Admin → **Events** → **Create Event**
2. Common events cần track:
   - `view_item` (LP view)
   - `add_to_cart` (ATC)
   - `begin_checkout`
   - `purchase`
3. Mark as **Conversion** in Conversions menu

GA4 Tag setup via Google Tag Manager:
```javascript
gtag('event', 'purchase', {
  transaction_id: 'TXN_123',
  value: 699000,
  currency: 'VND',
  items: [{
    item_id: 'kit-pro',
    item_name: 'AI Agent Kit Pro',
    price: 699000,
    quantity: 1,
  }],
});
```

## Vietnamese Market Tips

- ⏰ Default timezone: GMT+0 → change sang Asia/Ho_Chi_Minh
- 💰 Currency: VND (set trong property settings)
- 🌐 Filter by `country = 'Vietnam'` cho local insights
- 📱 Mobile traffic dominant → segment device category

## Troubleshoot

### "Permission denied"
- Service account chưa được grant access trong GA4
- Re-add với role Viewer

### "Quota exceeded"
- Cache aggressively (Redis 5-15 phút)
- Reduce dimension granularity
- Schedule pulls less frequent

### Empty results
- Property ID wrong (verify trong GA4 Admin)
- Date range too narrow
- Events not configured

## Cost

GA4 Data API: **FREE**. Pay only nếu vượt 250K tokens/day.

---

🐹 GA4 connect → CRO Lead audit funnel real-time. Analyst attribution model complete.
