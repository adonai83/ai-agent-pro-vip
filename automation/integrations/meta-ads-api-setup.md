# 📘 Meta Ads API Setup Guide

> Connect dashboard với Meta Ads để pull spend/revenue/conversions real-time.

---

## Bước 1: Create Meta Developer App (5 phút)

1. Vào https://developers.facebook.com/apps
2. Click **Create App** → Choose **Business** type
3. App name: "Society Automation Dashboard" (hoặc bất kỳ tên gì)
4. Email: email anh chị
5. Skip business verification (optional)

---

## Bước 2: Add Marketing API product (2 phút)

1. Dashboard app → **Add Products** → **Marketing API** → Set Up
2. Tab **Tools** → **Token Generator**
3. Select scopes:
   - ✅ `ads_read`
   - ✅ `ads_management` (cần cho `/auto-anomaly-alert` write actions)
   - ✅ `business_management`
4. Generate Token → Copy

---

## Bước 3: Extend Token (60 days)

Short-lived token chỉ valid 1-2h. Extend lên 60 ngày:

```bash
# Replace YOUR_SHORT_TOKEN + YOUR_APP_ID + YOUR_APP_SECRET
curl "https://graph.facebook.com/v22.0/oauth/access_token?grant_type=fb_exchange_token&client_id=YOUR_APP_ID&client_secret=YOUR_APP_SECRET&fb_exchange_token=YOUR_SHORT_TOKEN"
```

→ Response có `access_token` = long-lived token (60 ngày).

Save token này — đây là `META_ACCESS_TOKEN` env var.

---

## Bước 4: Find Ad Account ID (1 phút)

1. Meta Ads Manager → góc trên-trái show "Ad Account: act_XXXXXXXXXXXXX"
2. Copy `act_XXXXXXXXXXXXX` (có prefix `act_`)
3. Save → `META_AD_ACCOUNT_ID` env var

---

## Bước 5: Add System User (recommended for production)

Tokens trên Personal Account expire khi password change. System User token KHÔNG expire:

1. Business Manager: https://business.facebook.com/settings/system-users
2. Add System User → Name: "Dashboard System User"
3. Generate Token → Select app vừa tạo
4. Same scopes: ads_read + ads_management + business_management
5. Save token (KHÔNG expire)

→ Use System User token thay Personal token cho production.

---

## Bước 6: Test API Connection

```bash
# Replace YOUR_TOKEN + YOUR_AD_ACCOUNT
curl "https://graph.facebook.com/v22.0/act_YOUR_AD_ACCOUNT/campaigns?access_token=YOUR_TOKEN&fields=id,name,status&limit=5"
```

→ Should return list of campaigns. Nếu error:
- `(#100) Tried accessing nonexisting field` → typo ad account ID
- `(#190) The user has not authorized application` → token sai
- `(#10) Permissions denied` → cần thêm scope hoặc business verification

---

## Bước 7: Pixel ID (cho Conversions API)

1. Events Manager → Data Sources
2. Click pixel anh chị đang dùng
3. Settings → Pixel ID = `XXXXXXXXXXXXXXXX`
4. Save → `META_PIXEL_ID` env var

---

## Bước 8: Conversions API Token (cho server-side tracking)

1. Pixel Settings → **Conversions API** → **Generate access token**
2. Copy token → `META_CAPI_TOKEN` env var

→ Dùng cho server-side Purchase events (bypass ad blockers).

---

## Bước 9: Add tất cả vào Vercel

```bash
echo "EAAQxxxxxxxxxxxxxxx" | vercel env add META_ACCESS_TOKEN production
echo "act_12345678901234567" | vercel env add META_AD_ACCOUNT_ID production
echo "1887201785323385" | vercel env add META_PIXEL_ID production
echo "EAAQyyyyyyyyyyyyyy" | vercel env add META_CAPI_TOKEN production
```

Redeploy:
```bash
vercel deploy --prod
```

---

## ⚠️ Common Issues

### Token expired sau 60 ngày
- System User token KHÔNG expire — recommend dùng nó
- Hoặc setup cron renewal: chạy daily token refresh

### Rate limit (Error code 17)
- Meta limit: 200 calls/hour per user
- Dashboard caches data Redis 5 phút → safe trong hầu hết cases
- Nếu hit limit: tăng cache TTL lên 15-30 phút

### Permission denied (App Review)
- Một số APIs cần Meta App Review (production)
- Trong dev mode: token chỉ work với users là developer của app
- Add anh chị + team members vào Roles của app

---

## 🎯 Quick Verify

Sau khi setup xong, vào dashboard:
```
https://your-deployment.vercel.app/ads-dashboard?key=YOUR_KEY
```

→ Nên thấy:
- Stats real numbers (không phải mock)
- Date picker work
- Refresh button pull fresh data
- AI insights show Ads Lead recommendations

---

## 📚 References

- Meta Marketing API: https://developers.facebook.com/docs/marketing-apis
- Conversions API: https://developers.facebook.com/docs/marketing-api/conversions-api
- Token best practices: https://developers.facebook.com/docs/facebook-login/access-tokens

---

🐹 Setup xong? Vào dashboard test luôn — Ads Lead đã sẵn sàng analyze.
