# 🚀 Deploy Ads Dashboard lên Vercel (Free)

> **Setup time**: 15 phút
> **Cost**: $0/tháng (Vercel free + Upstash free)
> **Result**: Dashboard `your-brand.vercel.app/ads-dashboard` riêng anh chị

---

## Bước 1: Vercel account (3 phút)

1. Vào https://vercel.com/signup
2. Sign up bằng GitHub / Email
3. Verify email
4. Skip team creation → Personal account OK

---

## Bước 2: Install Vercel CLI (2 phút)

```bash
npm install -g vercel
```

Verify:
```bash
vercel --version
# Should show v34+ or similar
```

Login:
```bash
vercel login
# → Mở browser xác nhận
```

---

## Bước 3: Prepare deploy folder (3 phút)

```bash
# Tạo project folder
mkdir my-ads-dashboard
cd my-ads-dashboard

# Copy dashboard HTML từ kit
cp ../automation/dashboards/ads-dashboard.html ./

# Tạo vercel.json config
cat > vercel.json << 'EOF'
{
  "buildCommand": null,
  "outputDirectory": ".",
  "rewrites": [
    { "source": "/", "destination": "/ads-dashboard.html" },
    { "source": "/ads-dashboard", "destination": "/ads-dashboard.html" }
  ]
}
EOF
```

---

## Bước 4: Setup env vars (5 phút)

Dashboard cần các env vars sau (config theo `env-vars-template.md`):

```bash
vercel env add META_ACCESS_TOKEN production
# → Paste token từ Meta Ads (xem meta-ads-api-setup.md)

vercel env add META_AD_ACCOUNT_ID production
# → Paste act_XXXXXXXXX

vercel env add ORDERS_VIEW_KEY production
# → Random 32-char string, dùng làm password access dashboard

vercel env add KV_REST_API_URL production
# → Setup Upstash Redis trước (next step)

vercel env add KV_REST_API_TOKEN production
# → Same as above
```

### Setup Upstash Redis (free)

```bash
vercel integration add upstash
# → Auto-create Redis database + inject env vars
```

→ Sau khi cài, KV_REST_API_URL và KV_REST_API_TOKEN tự động available.

---

## Bước 5: Deploy (2 phút)

```bash
vercel deploy --prod
```

→ Output: `https://my-ads-dashboard-xxxxx.vercel.app`

Test access:
```
https://my-ads-dashboard-xxxxx.vercel.app/ads-dashboard?key=YOUR_ORDERS_VIEW_KEY
```

---

## Bước 6: Custom domain (optional, 5 phút)

Nếu anh chị có domain riêng:

```bash
vercel domains add ops.yourdomain.com
# → Follow DNS instructions
```

→ Sau khi propagation (5-15 phút), access:
```
https://ops.yourdomain.com/ads-dashboard?key=YOUR_KEY
```

---

## ✅ Verify Deploy Working

1. Dashboard load với spinner → "Đang load FB data..."
2. Sau 3-5 giây, stats hiện ra (Spend, Revenue, ROAS...)
3. Funnel + charts render
4. AI insights section show recommendations từ Ads Lead persona

---

## ⚠️ Troubleshoot

### "Failed to fetch FB data"
- Check META_ACCESS_TOKEN còn hạn (Meta token expire sau 60 ngày)
- Regenerate token: https://developers.facebook.com/tools/explorer/
- Re-add token: `vercel env add META_ACCESS_TOKEN production`
- Redeploy: `vercel deploy --prod`

### Dashboard show "Unauthorized"
- Check `?key=YOUR_ORDERS_VIEW_KEY` đúng với env value
- Generate new key: `openssl rand -hex 16` rồi update env

### Stats empty / 0
- Verify META_AD_ACCOUNT_ID đúng format `act_xxxxxxxxxx`
- Check Meta Ads Manager có campaign active trong date range
- Try date preset "Last 30 days" thay vì "Today"

### Page slow >10s
- Upstash Redis quota maxed → upgrade hoặc clear cache
- Or: Meta API rate limit hit → wait 15 phút

---

## 🔄 Update Dashboard (sau khi anh chị customize)

```bash
# Sau edit ads-dashboard.html
vercel deploy --prod
```

→ Deploy ~30 giây.

---

## 🎯 Next Steps

Sau khi dashboard live:
- Setup `/auto-daily-ops` cron để mỗi sáng auto-pull data + alert
- Setup `/auto-anomaly-alert` real-time monitoring
- Share dashboard URL + key với team (Cowork mode)
- Customize dashboard theo brand (colors, logo, custom metrics)

---

🐹 Stuck? Inbox @AIAgentKitProBot — em hỗ trợ 4h.
