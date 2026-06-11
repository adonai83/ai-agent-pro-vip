# API Token Setup Guide

Get API access tokens for Clarity, Facebook Ads, and TikTok Ads. (GA4 uses different approach — see `ga4-via-claude-chrome.md`.)

## Why Tokens Matter

Tokens give Claude read access to your analytics data. Without them:
- Claude can't pull FB Ads performance data
- Can't read Clarity insights
- Can't analyze TikTok campaigns
- Result: Generic advice, no real optimization

## Security First (READ THIS)

### Token storage rules
1. **Never** paste tokens directly in chat
2. **Never** commit tokens to git
3. Store in `.env` files (gitignored)
4. Or use Apps Script Properties (encrypted)
5. Or use password manager (1Password, Bitwarden)

### Token rotation
- Rotate every 90 days (best practice)
- Immediately if:
  - You shared a screenshot showing token
  - Someone left the team
  - You suspect compromise

### Permission scope
- Always grant MINIMUM permissions needed
- Read-only when possible
- No admin/billing access for analytics tokens

---

## 1. Microsoft Clarity API Token

### What it gives
- Read project insights programmatically
- Pull session counts, engagement metrics
- Access heatmap data (some)

### Setup steps

#### Step 1: Get Project ID (you already have from install)
- Clarity dashboard → Settings → Project Settings
- Note Project ID

#### Step 2: Generate API Key
- Clarity dashboard → Settings → Data Export
- Click "Generate API key"
- Copy token (looks like long base64 string)
- **Save to password manager immediately** — you can't see it again

#### Step 3: Test the token
Use curl or Postman to verify:

```bash
curl -X GET "https://www.clarity.ms/export-data/api/v1/project-live-insights?projectId=YOUR_PROJECT_ID" \
  -H "Authorization: Bearer YOUR_API_TOKEN"
```

Expected response: JSON with project insights.

#### Step 4: Store in Apps Script (recommended)
- Apps Script → Project Settings → Script Properties
- Add property:
  - Key: `CLARITY_API_TOKEN`
  - Value: [paste token]
- Save

### What Claude can access with this
- Daily session counts
- Engagement metrics
- Rage click counts
- Dead click counts
- Top pages

### Limitations
- Clarity API doesn't expose all dashboard data (heatmap visuals not API-accessible)
- For visual analysis: use Claude Chrome extension to view dashboard
- API rate limit: 10 calls/minute (more than enough)

---

## 2. Facebook Marketing API Token

### What it gives
- Read ad campaign performance
- Pull campaign/adset/ad level data
- Audience insights
- Custom audiences

### Setup steps (more complex than Clarity)

#### Step 1: Create Facebook App
- Visit https://developers.facebook.com
- My Apps → Create App
- App Type: Business
- Name: "AI Agent Kit Pro - Ads Reader"
- Skip wizard

#### Step 2: Add Marketing API
- App Dashboard → Add Product → Marketing API
- Setup wizard:
  - Select your Ad Account(s)
  - Permissions: `ads_read`, `ads_management` (for read-only analysis, just `ads_read`)
  - Click "Get Access Token"

#### Step 3: Get long-lived token
Default token expires in 1 hour. Convert to long-lived (60 days):

```bash
# Get short-lived token from Graph API Explorer first, then:
curl "https://graph.facebook.com/v18.0/oauth/access_token?grant_type=fb_exchange_token&client_id=YOUR_APP_ID&client_secret=YOUR_APP_SECRET&fb_exchange_token=YOUR_SHORT_LIVED_TOKEN"
```

Response includes `access_token` (long-lived, 60 days).

#### Step 4: Convert to permanent token (recommended)

For permanent access, create a System User:
- Business Manager → Settings → Users → System Users
- Add System User
- Generate token for System User
- Grant Ad Account access
- Permissions: `ads_read`
- This token never expires (unless revoked)

#### Step 5: Test the token

```bash
curl "https://graph.facebook.com/v18.0/me/adaccounts?access_token=YOUR_TOKEN"
```

Should return list of ad accounts you have access to.

#### Step 6: Get Ad Account ID
From the response, note your Ad Account ID (format: `act_1234567890`).

#### Step 7: Store securely
Apps Script Script Properties:
- `FB_ACCESS_TOKEN`: [paste long-lived token]
- `FB_AD_ACCOUNT_ID`: act_xxxxx

### What Claude can pull
- Campaign list, status, spend
- Ad Set performance (audience, placement)
- Ad-level metrics (CTR, CPC, CPA, ROAS)
- Creative analysis
- Frequency, reach

### Limitations
- API rate limits: 200 calls/hour (more than enough for daily ops)
- Some metrics delayed 24-48 hours (recent ad spend)
- App may need review for production use (read-only usually skips review)

### Token rotation
- Long-lived: 60 days (auto-extends if used regularly)
- System User: permanent
- **Recommend System User** for permanent integration

---

## 3. TikTok Marketing API Token

### What it gives
- Read TikTok ad campaign data
- Performance metrics
- Audience insights
- Creative analysis

### Setup steps

#### Step 1: Apply for Developer Access
- Visit https://ads.tiktok.com/marketing_api/
- Click "Become a Developer"
- Apply with business info
- **Wait 5-10 business days** for approval (this is the slow part)

#### Step 2: After approval, create app
- Marketing API Developer Dashboard → My Apps → Create
- App name, description, redirect URL
- Get App ID and App Secret

#### Step 3: Generate access token via OAuth flow
- Use TikTok's authorization URL:
```
https://business-api.tiktok.com/portal/auth?app_id=YOUR_APP_ID&state=YOUR_STATE&redirect_uri=YOUR_REDIRECT_URI
```
- User logs in, grants permissions
- Redirect URL receives `auth_code`
- Exchange `auth_code` for access token:

```bash
curl -X POST "https://business-api.tiktok.com/open_api/v1.3/oauth2/access_token/" \
  -H "Content-Type: application/json" \
  -d '{
    "app_id": "YOUR_APP_ID",
    "secret": "YOUR_APP_SECRET",
    "auth_code": "AUTH_CODE_FROM_REDIRECT"
  }'
```

Response includes `access_token` (long-lived) and `advertiser_id`.

#### Step 4: Test
```bash
curl -X GET "https://business-api.tiktok.com/open_api/v1.3/advertiser/info/?advertiser_ids=ADV_ID" \
  -H "Access-Token: YOUR_ACCESS_TOKEN"
```

Should return advertiser info.

#### Step 5: Store securely
Apps Script Script Properties:
- `TIKTOK_ACCESS_TOKEN`: [paste]
- `TIKTOK_ADVERTISER_ID`: [paste]
- `TIKTOK_APP_ID`: [paste]
- `TIKTOK_APP_SECRET`: [paste]

### What Claude can pull
- Campaign performance
- Ad group / ad metrics
- VTR, CTR, CPC, CPA, ROAS
- Audience analysis
- Spark Ads performance

### Limitations
- Token expires (need refresh — TikTok provides refresh token)
- API approval process slow (5-10 business days)
- Some metrics delayed 24-48 hours

### Token refresh
TikTok tokens expire. Set up refresh logic:

```javascript
// Apps Script — auto-refresh TikTok token
function refreshTikTokToken() {
  const props = PropertiesService.getScriptProperties();
  const refreshToken = props.getProperty('TIKTOK_REFRESH_TOKEN');
  const appId = props.getProperty('TIKTOK_APP_ID');
  const appSecret = props.getProperty('TIKTOK_APP_SECRET');

  const response = UrlFetchApp.fetch('https://business-api.tiktok.com/open_api/v1.3/oauth2/refresh_token/', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({
      app_id: appId,
      secret: appSecret,
      refresh_token: refreshToken
    })
  });

  const data = JSON.parse(response.getContentText());
  if (data.data && data.data.access_token) {
    props.setProperty('TIKTOK_ACCESS_TOKEN', data.data.access_token);
    props.setProperty('TIKTOK_REFRESH_TOKEN', data.data.refresh_token);
  }
}

// Set trigger: run weekly
```

---

## Configuration Storage Best Practices

### Option 1: Google Apps Script (Recommended for VN solopreneur)

In Apps Script editor:
- File → Project Settings → Script Properties
- Add properties:

```
CLARITY_PROJECT_ID = xxxxxxxxxx
CLARITY_API_TOKEN = [token]
FB_ACCESS_TOKEN = [token]
FB_AD_ACCOUNT_ID = act_xxxxxxx
TIKTOK_ACCESS_TOKEN = [token]
TIKTOK_REFRESH_TOKEN = [token]
TIKTOK_ADVERTISER_ID = xxxxxxx
TIKTOK_APP_ID = xxxxxx
TIKTOK_APP_SECRET = [secret]
```

Access via:
```javascript
const token = PropertiesService.getScriptProperties().getProperty('FB_ACCESS_TOKEN');
```

### Option 2: .env File (for Vercel/local)

`.env` (NEVER commit):
```bash
CLARITY_PROJECT_ID=xxxxxxxxxx
CLARITY_API_TOKEN=xxxxxxxxxx
FB_ACCESS_TOKEN=xxxxxxxxxx
FB_AD_ACCOUNT_ID=act_xxxxxxx
TIKTOK_ACCESS_TOKEN=xxxxxxxxxx
TIKTOK_ADVERTISER_ID=xxxxxxx
```

`.gitignore`:
```
.env
.env.local
.env.production
```

Access in Node.js:
```javascript
require('dotenv').config();
const token = process.env.FB_ACCESS_TOKEN;
```

### Option 3: Vercel Environment Variables

Vercel Dashboard → Project Settings → Environment Variables:
- Add each variable
- Choose: Production, Preview, Development scopes

In code:
```javascript
const token = process.env.FB_ACCESS_TOKEN;
```

### Option 4: 1Password / Bitwarden (manual access)

For one-off / manual integration:
- Store tokens in password manager
- Copy/paste when needed
- Best for testing, not production

---

## Testing Integration

After tokens configured, test from Apps Script:

```javascript
function TEST_clarityAccess() {
  const projectId = PropertiesService.getScriptProperties().getProperty('CLARITY_PROJECT_ID');
  const token = PropertiesService.getScriptProperties().getProperty('CLARITY_API_TOKEN');

  const response = UrlFetchApp.fetch(
    `https://www.clarity.ms/export-data/api/v1/project-live-insights?projectId=${projectId}`,
    {
      method: 'get',
      headers: { 'Authorization': `Bearer ${token}` }
    }
  );

  Logger.log(response.getContentText());
}

function TEST_fbAdsAccess() {
  const token = PropertiesService.getScriptProperties().getProperty('FB_ACCESS_TOKEN');
  const accountId = PropertiesService.getScriptProperties().getProperty('FB_AD_ACCOUNT_ID');

  const response = UrlFetchApp.fetch(
    `https://graph.facebook.com/v18.0/${accountId}/campaigns?fields=name,status&access_token=${token}`
  );

  Logger.log(response.getContentText());
}

function TEST_tiktokAdsAccess() {
  const token = PropertiesService.getScriptProperties().getProperty('TIKTOK_ACCESS_TOKEN');
  const advertiserId = PropertiesService.getScriptProperties().getProperty('TIKTOK_ADVERTISER_ID');

  const response = UrlFetchApp.fetch(
    `https://business-api.tiktok.com/open_api/v1.3/campaign/get/?advertiser_id=${advertiserId}`,
    {
      method: 'get',
      headers: { 'Access-Token': token }
    }
  );

  Logger.log(response.getContentText());
}
```

Run each TEST function. Check Logs (View → Logs) for response.

If all 3 return data (not errors) → integration working!

---

## Troubleshooting

### "401 Unauthorized"
- Token expired or wrong
- Re-generate token and retest

### "403 Forbidden"
- Missing permissions
- For FB: check Marketing API permissions granted
- For TikTok: check advertiser_id matches token

### "Rate limit exceeded"
- Too many calls in short time
- Add delays between calls
- Use batch endpoints when possible

### "Account not found"
- Wrong Ad Account ID / Advertiser ID
- For FB: must include `act_` prefix
- For TikTok: advertiser_id is numeric only

### "App not approved"
- For TikTok: wait for approval (5-10 days)
- For FB: most analytics features don't need app review

---

## Cost Summary

| Platform | API Cost | Notes |
|----------|----------|-------|
| Clarity API | **Free** | Generous limits |
| FB Marketing API | **Free** | Read-only doesn't need app review |
| TikTok Marketing API | **Free** | But slow approval (5-10 days) |
| **Total** | **0đ** | No paid tier needed for solopreneur scale |

---

## Setup Time Summary

| Task | Time |
|------|------|
| Clarity token | 10 min |
| FB token (System User) | 30 min |
| TikTok token (after approval) | 1 hour |
| TikTok approval wait | 5-10 business days |
| Storage configuration | 15 min |
| Testing all 3 | 30 min |
| **Total active time** | **~2.5 hours** |
| **Wall clock time** | **5-10 days (TikTok wait)** |

---

## Next Step

→ `ga4-via-claude-chrome.md` — Set up GA4 access via Claude Chrome extension (different approach)
→ `integration-readiness-gate.md` — Final gate protocol before running Ads Agent analysis
