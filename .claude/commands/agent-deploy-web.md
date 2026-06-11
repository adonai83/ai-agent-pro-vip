---
description: 🚀 Deploy lên Vercel — 1 lệnh ra link sống
argument-hint: [method]
---
Deploy your landing page or website to a live URL.

<args>$ARGUMENTS</args>

## Methods
- `vercel` / `cli` - Deploy via Vercel CLI (recommended)
- `git` - Auto-deploy from GitHub repository
- `drag` - Drag & drop on Vercel dashboard

## Process
1. Activate Deliver Agent
2. Use Vercel Deployment skill
3. Guide through deployment steps
4. Output: Live URL + custom domain setup instructions

## Examples
- `/agent-deploy vercel` — Deploy current project to Vercel via CLI, get live URL
- `/agent-deploy git` — Set up auto-deploy from GitHub (deploy on every push)
- `/agent-deploy domain` — Guide through custom domain setup with DNS records

## Tips
- Make sure Node.js is installed before using Vercel CLI
- Free Vercel tier is sufficient for most landing pages
- Use `/agent-landing-page` first to build the page, then `/agent-deploy` to publish it

## ✅ Next Step

After deploying:
1. **`/tracking codes`** — Cài 4 pixels (GA4 + Meta + TikTok + Clarity) vào site đã deploy
2. **`/agent-integration`** — Verify pixel data sync + setup conversion API
3. **`/agent-analytics`** — Bắt đầu monitor traffic + conversions

→ **Full workflow chain**: `/agent-landing-page` → `/agent-payment-embed` → **`/agent-deploy`** → `/tracking codes` → `/tracking events` → `/agent-integration` → `/agent-analytics`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-deploy` giúp anh chị **publish landing page / sales page / webhook handler** lên Vercel để có **URL công khai** chia sẻ với khách hàng và Facebook Ads.

Deliver Agent sẽ hướng dẫn:
- Deploy qua **Vercel CLI** (recommended - 2 phút deploy)
- Auto-deploy qua **GitHub** (push code → tự deploy)
- **Drag & drop** ZIP lên dashboard (no CLI required)
- Setup **custom domain** (vd: `myshop.vn`)
- Configure env vars cho webhook + API tokens

### ⏱️ Thời gian

**5-15 phút** cho first deploy — sau đó re-deploy chỉ mất **30 giây**

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã build xong HTML qua `/agent-landing-page` → cần URL công khai
- Đã code webhook handler → cần host serverless function
- Muốn auto-deploy khi update code (qua Git)
- Cần custom domain để chạy ads professional

❌ **KHÔNG dùng khi:**
- Site cần backend phức tạp (DB, queue) → dùng Railway/Render thay vào
- Chỉ test local, chưa cần share — dùng `vercel dev` thay vì `vercel`

### 🚀 Step-by-step walkthrough

**Bước 1: Cài Vercel CLI**

```bash
npm i -g vercel
```

→ Nếu chưa có Node.js, install từ `nodejs.org` trước.

**Bước 2: Login Vercel**

```bash
vercel login
```

→ Email vào → nhận magic link → click confirm trong browser.

**Bước 3: Deploy lần đầu**

```
/agent-deploy vercel
```

→ Agent guide:
```bash
cd path/to/agent-landing-page
vercel
```

→ Vercel hỏi:
- Set up and deploy? **Y**
- Which scope? → chọn account anh chị
- Link to existing project? **N** (lần đầu)
- Project name? **myshop-landing**
- Directory? **./** (thư mục hiện tại)
- Override settings? **N**

→ Sau 30-60s, terminal show:
```
✅ Production: https://myshop-landing.vercel.app [copied to clipboard]
```

**Bước 4: Setup env vars (nếu có webhook)**

```bash
vercel env add SEPAY_WEBHOOK_SECRET production
# paste secret value
vercel env add TELEGRAM_BOT_TOKEN production
# paste token

# Re-deploy để apply env vars
vercel --prod
```

**Bước 5: Custom domain (optional)**

```
/agent-deploy domain
```

→ Agent guide:
1. Mua domain (vd: GoDaddy, Namecheap, Mắt Bão)
2. Vercel Dashboard → Project → Settings → Domains
3. Add `myshop.vn` → Vercel show DNS records cần thêm
4. Vào DNS provider → add A record (`76.76.21.21`) + CNAME (`cname.vercel-dns.com`)
5. Wait 10-30 phút → Vercel auto-verify → SSL tự cấp

### 💡 Real-world example

**Input:**
```
/agent-deploy vercel
```

**Conversation flow:**
```
Anh chị: /agent-deploy vercel

🤖 Deliver Agent: Em deploy landing page lên Vercel. Confirm trước:
   1. Anh chị đã cài Node.js + Vercel CLI chưa? (Yes/No)
   2. HTML file đã sẵn sàng trong folder nào?
   3. Có cần env vars (SePay token, Telegram bot) không?

Anh chị: Yes, folder `landing-ielts-speaking`, có SePay + Telegram

🤖 Deliver Agent: Perfect. Em run commands:
   
   cd landing-ielts-speaking
   vercel login        # nếu chưa login
   vercel              # first deploy
   
   → Sau khi có URL preview, em add env vars:
   vercel env add SEPAY_API_TOKEN production
   vercel env add TELEGRAM_BOT_TOKEN production
   vercel --prod       # re-deploy production
   
   → URL final: https://landing-ielts-speaking.vercel.app
   
   Anh chị chạy commands trên → em hỗ trợ debug nếu có error.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Deploy mà chưa add env vars | Webhook fail "API token not found" | Add env vars trước → `vercel --prod` redeploy |
| Quên flag `--prod` | Deploy lên preview URL (random), không phải production | Luôn dùng `vercel --prod` cho production |
| Push lên Git có file `.env` | Token leak public | Add `.env` vào `.gitignore` ngay từ đầu |
| Custom domain không có SSL | Browser warn "Not Secure" | Wait 5-10 phút sau khi add → SSL Let's Encrypt tự cấp |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| `command not found: vercel` | Re-install: `npm i -g vercel` + check PATH |
| Build fail "Module not found" | Add `package.json` với dependencies → `vercel` re-install |
| Webhook 500 error sau deploy | Check Vercel Logs (Dashboard → Project → Logs) → fix env var thiếu |
| Domain chưa active sau 30 phút | Check DNS propagation tại `dnschecker.org` → wait thêm hoặc verify A record đúng |
| 404 trên route `/api/...` | Đảm bảo file trong folder `/api/` (Vercel convention) |

### 🎓 Pro tips

- **Setup Git auto-deploy** ngay từ đầu: push lên `main` → Vercel auto-deploy production trong 30s
- **Dùng preview deployment** để test thay đổi: push lên branch khác → Vercel gen preview URL → test xong mới merge
- **Enable Vercel Analytics** (free) — track Core Web Vitals + traffic không cần GA4
- **Set custom 404 page** trong `pages/404.html` — giữ traffic, redirect về home
- **Rollback nhanh** khi deploy lỗi: Dashboard → Deployments → click old deploy → "Promote to Production"

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/tracking codes`** | Inject 4 pixels (GA4 + Meta + TikTok + Clarity) vào site |
| **`/agent-integration`** | Verify pixel data sync + setup conversion API |
| **`/agent-analytics`** | Monitor traffic + conversions sau deploy |
| **`/agent-landing-page`** | Build HTML trước khi deploy |

### 📐 Workflow integration

```
Day 3 Launch Sequence:
  /agent-landing-page (build HTML)
       ↓
  /agent-payment-embed (embed VietQR)
       ↓
  /agent-deploy  ← anh chị đang ở đây
       ↓
  /tracking codes (inject pixels)
       ↓
  /tracking events (Purchase, Lead, AddToCart)
       ↓
  /agent-integration (verify sync với Meta CAPI)
       ↓
  /agent-analytics (start monitoring)
       ↓
  [Live - bắt đầu chạy ads]
```
