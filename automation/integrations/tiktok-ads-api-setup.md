# 🎵 TikTok Ads API Setup

> Connect dashboard với TikTok Ads để pull spend/revenue/conversions parallel với Meta.

## Why TikTok Ads API

- Cross-platform attribution (Analyst's framework)
- Ads Lead recommend scale/kill TikTok same as Meta
- Auto-pull data cho /auto-daily-ops report
- Data Ops ETL pipeline parallel data sources

## Bước 1: TikTok For Business Account

1. Vào https://business.tiktok.com → Sign up Vietnam
2. Verify business info
3. Tạo Ad Account (nếu chưa có)
4. Note Advertiser ID (format: `1234567890` digit string)

## Bước 2: TikTok Marketing API App

1. Vào https://business-api.tiktok.com → Sign in
2. Click **Become a Developer** → Apply
3. Wait 1-3 days approval (Vietnamese business OK)
4. After approved: Create new App
   - App name: "AI Agent Kit Pro Premium"
   - Description: "Multi-brand ads ops dashboard"
   - Scopes needed:
     - `ads_read` (pull campaign data)
     - `ads_management` (write actions: pause/scale)
     - `pixel_read` (Events API)

## Bước 3: Get Access Token

1. App dashboard → **Authorization** tab
2. Click **Generate Long-Term Token**
3. Token format: `eyJ...` (JWT format)
4. Long-term token: KHÔNG expire (recommend cho production)

→ Save token → `TIKTOK_ACCESS_TOKEN` env var.

## Bước 4: Get Advertiser ID

```bash
curl -X GET "https://business-api.tiktok.com/open_api/v1.3/oauth2/advertiser/get/" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN"
```

Response sẽ có `advertiser_id` array. Lấy ID đầu tiên.

→ Save → `TIKTOK_AD_ACCOUNT_ID` env var.

## Bước 5: Get Pixel Code (Conversions API)

1. TikTok Ads Manager → **Assets** → **Events**
2. Click pixel anh chị đang dùng
3. Pixel code format: `D87HLOBC77U3T4AK31B0` (20 chars)

→ Save → `TIKTOK_PIXEL_CODE` env var.

## Bước 6: Events API Token

1. Same pixel page → **Events API** tab
2. Generate Access Token (different from marketing token)

→ Save → `TIKTOK_EVENTS_API_TOKEN` env var.

## Bước 7: Test API

### Test 1 — List campaigns
```bash
curl -X GET "https://business-api.tiktok.com/open_api/v1.3/campaign/get/?advertiser_id=$TIKTOK_AD_ACCOUNT_ID&page_size=10" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN"
```

Should return campaigns list. Nếu error:
- `40105` — auth fail → token wrong
- `40001` — advertiser_id wrong
- `41201` — scopes insufficient → re-apply with full scopes

### Test 2 — Pull insights
```bash
curl -X GET "https://business-api.tiktok.com/open_api/v1.3/report/integrated/get/?advertiser_id=$TIKTOK_AD_ACCOUNT_ID&report_type=BASIC&data_level=AUCTION_CAMPAIGN&dimensions=[\"campaign_id\"]&metrics=[\"spend\",\"impressions\",\"clicks\",\"conversion\"]&start_date=2026-05-25&end_date=2026-06-01" \
  -H "Access-Token: $TIKTOK_ACCESS_TOKEN"
```

## Bước 8: Add to Vercel

```bash
echo "eyJ..." | vercel env add TIKTOK_ACCESS_TOKEN production --sensitive
echo "1234567890" | vercel env add TIKTOK_AD_ACCOUNT_ID production
echo "D87HLOBC77U3T4AK31B0" | vercel env add TIKTOK_PIXEL_CODE production
echo "eyK..." | vercel env add TIKTOK_EVENTS_API_TOKEN production --sensitive
```

Redeploy:
```bash
vercel deploy --prod
```

## API Reference Quick

### Endpoints
| Action | Endpoint |
|--------|----------|
| List campaigns | `GET /campaign/get/` |
| Pull insights | `GET /report/integrated/get/` |
| Update campaign | `POST /campaign/update/` |
| Pause/resume | `POST /campaign/status/update/` |
| Create LAL | `POST /dmp/custom_audience/create/` |

### Common Headers
```
Access-Token: $TIKTOK_ACCESS_TOKEN
Content-Type: application/json
```

### Date Range Format
```
start_date: "2026-05-25"
end_date: "2026-06-01"
```

## Vietnamese Market Tips

- ⏰ Best posting time VN: 12-14h + 19-22h
- 🌐 Region targeting: include `VN` + city codes
- 💰 Bid strategy: `LOWEST_COST_WITH_CAP` cho cost control
- 📱 Placement: Reels (TikTok app) > In-feed
- 🎯 Optimization goal: `CONVERSION` cho purchase tracking
- 📊 Attribution: 7-day click + 1-day view (matches Meta)

## Rate Limits

- Standard: 10 reqs/second
- Reports: 1 req/second
- Token: extends auto when used (long-term token)

## Troubleshoot

### "Token expired"
- Long-term token KHÔNG expire → re-generate trong app dashboard
- Standard token expires 24h → switch sang long-term

### "Advertiser not authorized"
- App needs to be ADDED to advertiser account
- Owner of advertiser invites app

### "Region not supported"
- Vietnamese accounts support full API
- Need approval from TikTok For Business VN team

## Cost

TikTok Marketing API: **FREE** (no per-call cost).
Pay only for ad spend.

---

🐹 Setup xong → Ads Lead analyze TikTok parallel với Meta. Analyst attribution cross-platform.
