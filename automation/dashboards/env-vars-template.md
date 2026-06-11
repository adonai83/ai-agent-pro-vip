# 🔑 Env Vars Template — Premium Kit Deployment

Copy file này thành `.env.local` và fill values.

---

## Required (Core)

```bash
# === ACCESS CONTROL ===
ORDERS_VIEW_KEY=                  # Random 32-char hex, dashboard password
CRON_SECRET=                      # Random 48-char, cron-job.org auth

# === REDIS (Upstash) ===
KV_REST_API_URL=                  # From Vercel Marketplace > Upstash
KV_REST_API_TOKEN=                # Same

# === META ADS ===
META_ACCESS_TOKEN=                # System User long-lived token
META_AD_ACCOUNT_ID=               # Format: act_XXXXXXXXXX
META_PIXEL_ID=                    # Numeric pixel ID
META_CAPI_TOKEN=                  # Conversions API token

# === TELEGRAM ===
TELEGRAM_BOT_TOKEN=               # From @BotFather
TELEGRAM_CHAT_ID=                 # Personal hoặc group ID
```

---

## Optional (Premium features)

```bash
# === TIKTOK ADS ===
TIKTOK_ACCESS_TOKEN=              # From TikTok Marketing API
TIKTOK_AD_ACCOUNT_ID=             # advertiser_id
TIKTOK_PIXEL_CODE=                # From TikTok pixel events manager
TIKTOK_EVENTS_API_TOKEN=          # Events API token

# === GA4 ===
GA4_PROPERTY_ID=                  # 9-digit number, eg 287654321
GA4_SERVICE_ACCOUNT_JSON=         # Full JSON, single-line string

# === GOOGLE SHEETS (optional sync) ===
GOOGLE_SHEET_ID=                  # Spreadsheet ID
GOOGLE_SERVICE_ACCOUNT_JSON=      # Same format as GA4

# === RESEND (email) ===
RESEND_API_KEY=                   # From Resend dashboard
RESEND_FROM_EMAIL=                # Verified domain email
RESEND_FROM_NAME=                 # Brand name

# === SEPAY (Vietnamese payment) ===
SEPAY_API_TOKEN=                  # From SePay dashboard
SEPAY_PREFIX_AGENT=AGENT          # Override prefix patterns
SEPAY_PREFIX_NICHE=NICHE
SEPAY_PREFIX_NICST=NICST
SEPAY_PREFIX_DEAL=DEAL
SEPAY_PREFIX_DMLIT=DMLIT
```

---

## How to Generate Random Strings

```bash
# 32-char hex (cho ORDERS_VIEW_KEY)
openssl rand -hex 16

# 48-char base64 (cho CRON_SECRET)
openssl rand -base64 36

# Or Node.js
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
```

---

## Sync to Vercel

### Method 1: Vercel CLI (recommended)

```bash
# Add each var
echo "VALUE" | vercel env add VAR_NAME production

# Or batch from .env.local
while IFS='=' read -r key value; do
  [[ -z "$key" || "$key" == \#* ]] && continue
  echo "$value" | vercel env add "$key" production
done < .env.local
```

### Method 2: Vercel Dashboard

1. https://vercel.com/[team]/[project]/settings/environment-variables
2. Add Variable → paste KEY + VALUE → Production only
3. Save

### Method 3: Vercel Pull (sync local FROM Vercel)

```bash
vercel env pull .env.local
# Updates local file với latest production vars
```

---

## Security Best Practices

- ❌ NEVER commit `.env.local` to git (already in `.gitignore`)
- ❌ NEVER share env vars trong Slack/Telegram/email
- ✅ Use System User tokens (Meta) thay Personal User tokens
- ✅ Rotate `ORDERS_VIEW_KEY` mỗi 90 ngày
- ✅ Use Redis ACL nếu Upstash Pro plan
- ✅ Enable Vercel team SSO nếu agency model

---

## ⚠️ Sensitive Vars Cần Mark "Sensitive"

Khi add via Vercel CLI/Dashboard, mark sensitive cho:
- `META_ACCESS_TOKEN`
- `META_CAPI_TOKEN`
- `RESEND_API_KEY`
- `SEPAY_API_TOKEN`
- `TIKTOK_ACCESS_TOKEN`
- `GA4_SERVICE_ACCOUNT_JSON`
- `GOOGLE_SERVICE_ACCOUNT_JSON`
- `CRON_SECRET`

→ Sensitive = không hiện value sau khi save (chỉ replace mode).

CLI flag:
```bash
echo "VALUE" | vercel env add VAR_NAME production --sensitive
```

---

🐹 Setup xong env → deploy → dashboard ready.
