# 🚀 AI Agent Kit Pro PREMIUM — v2.0.0

> Bộ kit cao cấp nhất của Society Automation. Bao gồm:
> - **30 nhân viên AI** — research, content, sales, ads, brand, vận hành, B2B, chuyên biệt...
> - **4 Senior Strategic Personas** — Ads Lead, CRO Lead, Analyst, Growth Lead (suy nghĩ chiến lược)
> - **6 Senior Operations Personas** — Ads Ops, Content Ops, CS Lead, Data Ops, Email Ops, Finance (vận hành thực thi)
> - **6 Automation Workflows** — daily ops, weekly optimize, anomaly alert...
> - **Self-host Ads Dashboard** — Meta + TikTok + GA4 + Clarity tracking
> - **API integration guides** — Meta Ads, TikTok Ads, GA4, Google Sheets

---

## 🎯 Premium = Basic + Automation

Bộ Premium này KHÔNG thay thế Kit Pro Basic — nó **MỞ RỘNG** lên:

| Đặc tính | Kit Pro Basic (979K) | Kit Pro Premium (1.849K) |
|----------|---------------------|---------------------------|
| 30 nhân viên AI | ✅ | ✅ Vẫn có |
| 56 slash commands | ✅ | ✅ (gồm 6 automation) |
| 44 skills | ✅ | ✅ Vẫn có |
| 7 workflows | ✅ | ✅ + 6 advanced workflows |
| Senior AI personas | ❌ | ✅ 4 personas (Ads Lead, CRO Lead, Analyst, Growth Lead) |
| Ads Dashboard | ❌ | ✅ Self-host trên Vercel free |
| API integrations | ❌ | ✅ Meta + TikTok + GA4 + Sheets |
| Real-time monitoring | ❌ | ✅ Telegram alerts |
| Daily/Weekly/Monthly reports | ❌ | ✅ Auto-generate |

---

## 👨‍💼 4 SENIOR STRATEGIC PERSONAS

### 💰 Ads Lead — Media Buyer (10 năm exp)
- Scale/kill/test recommendations cho FB/TikTok Ads
- ROAS forecasting + budget optimization
- Creative fatigue detection

**Activate**: `/agent-ads-strategy [campaign-id]`

### 📊 CRO Lead — CRO Expert (8 năm exp)
- Funnel deep-dive (LP view → ATC → Purchase)
- Bottleneck identification
- A/B test design + statistical significance

**Activate**: `/agent-cro [funnel-url]`

### 🎯 Analyst — Performance Analyst (12 năm exp)
- Multi-channel attribution
- LTV prediction từ early signals
- Cohort analysis + retention curves

**Activate**: `/agent-analyst [date-range]`

### 🚀 Growth Lead — Growth Strategist (15 năm exp)
- 30/60/90-day growth playbook
- Channel diversification strategy
- Audience expansion blueprint

**Activate**: `/agent-growth [brand-name]`

---

## ⚙️ 6 SENIOR OPERATIONS PERSONAS

### 🎯 Ads Ops — Campaign Operations Manager (7 năm exp)
- Execute Ads Lead's strategy trên Meta/TikTok
- Real-time budget pacing + audience swaps
- Rollback ready cho mọi action

**Activate**: `/agent-ads-ops [action]`

### 🎨 Content Ops — Content Operations Manager (9 năm exp)
- Gen ad copy variations + creative briefs
- Schedule posts cross-platform (FB + IG + TikTok)
- Maintain creative library (winners/losers archive)

**Activate**: `/agent-content-ops [task]`

### 🐹 CS Lead — Customer Operations Lead (8 năm exp)
- Auto-respond Telegram inquiries
- Lifecycle touchpoints (Day 7/14/30)
- NPS analysis + churn intervention

**Activate**: `/agent-cs [phone]`

### 📊 Data Ops — Data Operations Engineer (11 năm exp)
- Pull data từ Meta + TikTok + GA4 + SePay
- Validate data quality + clean
- Maintain dashboards + Google Sheets

**Activate**: `/agent-data-ops [source]`

### 📧 Email Ops — Email Operations Manager (10 năm exp)
- Setup drip campaigns + behavioral triggers
- A/B test subject lines (95% confidence)
- Monitor deliverability + spam scores

**Activate**: `/agent-email-ops [sequence]`

### 💰 Finance — Finance Operations Lead (13 năm exp)
- Daily P&L reconciliation
- Cash flow forecasting 30/60/90 days
- Refund processing + tax tracking (VN)

**Activate**: `/agent-finance [period]`

---

## 🔄 STRATEGIC → OPERATIONS FLOW

```
Growth Lead đề chiến lược 90-day
   ↓
Ads Lead analyze ads performance
   ↓
Ads Ops execute scale/kill trên Meta/TikTok
   ↓
Content Ops refresh creative khi fatigue
   ↓
Data Ops pull data + validate quality
   ↓
Analyst validate attribution + LTV
   ↓
Email Ops email nurture customers
   ↓
CS Lead handle support + lifecycle
   ↓
Finance đối soát doanh thu + cash flow
   ↓
Loop: Growth Lead re-strategize tháng tới
```

→ **End-to-end automation** không cần anh chị nhúng tay từng bước.

---

## 🤖 6 AUTOMATION COMMANDS

| Command | Trigger | Output |
|---------|---------|--------|
| `/auto-daily-ops` | Mỗi sáng 7AM | Telegram report + anomaly alert |
| `/auto-weekly-optimize` | Mỗi thứ 2 | Scale/kill/test decisions với confidence score |
| `/auto-monthly-report` | Mùng 1 mỗi tháng | PDF P&L + strategy next month |
| `/auto-anomaly-alert` | Real-time | Telegram alert khi spend +50% bất thường |
| `/auto-creative-refresh` | Khi Frequency >3 | 5 ad variations + brief gửi designer |
| `/auto-audience-expand` | Khi LAL ROAS drop | LAL 1%, 3%, 5% from buyer list |

→ Xem `automation/workflows/` cho execution guide từng workflow.

---

## 📊 SELF-HOST ADS DASHBOARD

Bộ Premium include **HTML dashboard hoàn chỉnh** (`automation/dashboards/ads-dashboard.html`):

- Multi-source: Meta Ads + TikTok Ads + GA4 + Clarity + SePay
- AI insights powered by Ads Lead persona
- Funnel visualization (Impressions → Purchase)
- ROAS tracking + forecast
- Anomaly detection real-time

**Deploy trong 10 phút** lên Vercel (free):

```bash
# 1. Vào automation/dashboards/
cd automation/dashboards

# 2. Deploy lên Vercel (cần Vercel CLI cài sẵn)
vercel deploy --prod

# 3. Config env vars (xem deploy-vercel.md)
```

→ Sau khi deploy, anh chị có dashboard riêng tại `your-brand.vercel.app/ads-dashboard?key=YOUR_KEY`.

---

## 🔌 API INTEGRATIONS

`automation/integrations/` chứa step-by-step guide cho:

1. **Meta Ads API** — read campaigns + write actions (pause, scale budget)
2. **TikTok Ads API** — same as Meta cho TikTok
3. **Google Analytics 4** — pull sessions, conversions, funnel data
4. **Google Sheets** — sync data 2-way (orders, reports)
5. **Telegram Bot** — notifications + commands từ phone

→ Mỗi guide có example code Vercel Function + env vars template.

---

## 🚦 GETTING STARTED — 30 PHÚT SETUP

### Bước 1: Verify Basic Kit hoạt động (5 phút)
```
/agents       # Show menu 56 commands
/agent-research dạy IELTS    # Test 1 command Basic
```

### Bước 2: Activate 1 Senior Persona (10 phút)
```
/agent-ads-strategy test-campaign
```
→ Xem Ads Lead analyze data + đưa recommendations.

### Bước 3: Deploy Ads Dashboard (15 phút)
- Đọc `automation/dashboards/deploy-vercel.md`
- Connect Meta Ads API (guide trong `automation/integrations/`)
- Test dashboard render với data thật

→ Done! Anh chị có 1 hệ thống ads ops tự động hoá.

---

## 📁 STRUCTURE OVERVIEW

```
AI Agent KIT Premium - v2.0.0/
├── PREMIUM-README.md            ← (you are here)
├── PREMIUM-SETUP-GUIDE.md        ← detailed setup steps
├── CLAUDE.md                      ← project instructions cho Claude Code
├── MAC-SETUP.md                   ← Mac-specific install
├── README.md / QUICK-START.md     ← Kit Pro Basic intro
│
├── .claude/                       ← Claude Code workspace
│   ├── agents/                    ← 9 basic + 4 senior personas
│   ├── commands/                  ← 35 basic + 6 automation = 41
│   └── skills/                    ← 37 basic + 12 automation = 49
│
├── automation/                    ← ★ NEW Premium content ★
│   ├── README.md
│   ├── dashboards/                ← HTML dashboards self-host
│   ├── integrations/              ← API setup guides
│   └── workflows/                 ← 6 advanced workflows
│
├── workflows/                     ← 7 basic workflows (Kit Pro)
├── bonuses/                       ← 2 playbooks (Kit Pro)
├── playbooks/                     ← 2 playbooks (Kit Pro)
└── brand-guide-example.md
```

---

## 🆘 SUPPORT

- 💬 Telegram: @AIAgentKitProBot (response 4h)
- 📧 Email: support@society-automation.com
- 📚 Docs: https://www.society-automation.com/start-here

---

## 📝 CHANGELOG

**v2.0.0** (2026-06-01) — Initial Premium release
- ✨ 4 Senior AI Personas (Ads Lead, CRO Lead, Analyst, Growth Lead)
- ✨ 6 Automation commands (daily/weekly/monthly/anomaly/creative/audience)
- ✨ 12 Automation skills
- ✨ Self-host Ads Dashboard (HTML + Vercel deploy guide)
- ✨ API integration guides (Meta, TikTok, GA4, Sheets, Telegram)
- ✨ 6 Advanced workflows

---

**Society Automation © 2026 · Built by Đức 🐹💖**
