---
description: 📅 Báo cáo daily — pull data + anomaly check
argument-hint: [optional: standard / detailed / executive]
---
Daily routine: pull yesterday's data from all sources, generate report, send via Telegram.

<args>$ARGUMENTS</args>

## Actions
- `[no args]` — Standard daily report
- `detailed` — Full breakdown with funnel + per-channel
- `executive` — Bottom-line only (revenue, ROAS, key action)
- `setup` — Configure schedule + thresholds
- `pause` — Pause daily auto-run

## Process
1. Activate Orchestrator Agent
2. Use `daily-monitoring` skill
3. Parallel pull data:
   - GA4 (yesterday)
   - Clarity (yesterday)
   - FB Ads (yesterday)
   - TikTok Ads (yesterday)
   - SePay (yesterday revenue)
4. Compare metrics vs targets
5. Detect anomalies (> 50% deviation)
6. Generate standard report format
7. Send via Telegram (or other channel)
8. Save to plans/reports/

## Examples
- `/agent-daily-report` — Standard daily report
- `/agent-daily-report detailed` — Full detailed report
- `/agent-daily-report executive` — One-pager for quick scan
- `/agent-daily-report setup` — Configure 8:30 AM auto-run

## Auto-schedule
To run automatically every morning:
- Cron: `30 8 * * * /path/to/agent-daily-report-script.sh`
- Or use Claude `/loop 24h /agent-daily-report`
- Or Apps Script Time Trigger

## Tips
- Best run 8:30 AM (data ready, before workday)
- Report length: 10 sec scan (mobile-readable)
- Always ends with action item
- Anomalies escalate to Anomaly Response Workflow
- Save historical reports for trend analysis

## ✅ Next Step

After daily report:
1. **`/agent-anomaly-check`** — Investigate anomalies (CTR drop, CPA spike, etc.)
2. **`/agent-optimize [area]`** — Fix bottleneck identified in report
3. **`/agent-weekly-review`** — Run vào cuối tuần để aggregate 7 daily reports

→ **Full workflow chain**: **`/agent-daily-report`** → `/agent-anomaly-check` → `/agent-optimize` → `/agent-weekly-review` → `/agent-fb-ads optimize`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-daily-report` giúp anh chị **nắm tình hình business mỗi sáng trong 10 giây** — aggregate data từ 4 platforms (GA4, Meta Ads, TikTok Ads, Clarity + SePay revenue) vào 1 báo cáo mobile-readable, gửi qua Telegram.

Orchestrator Agent sẽ tự:
- **Pull data** parallel từ GA4 / FB Ads / TikTok Ads / Clarity / SePay
- **Compare** vs targets (revenue, ROAS, CPA, CTR baseline)
- **Detect anomalies** (deviation > 50% vs 7-day avg)
- **Highlight 1 action item** quan trọng nhất cho ngày
- **Send** report qua Telegram bot + save vào `plans/reports/`

### ⏱️ Thời gian

**2-3 phút** mỗi lần chạy (auto pull data, generate report)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Mỗi sáng 8:30 AM (data ngày hôm trước đã ready, trước giờ làm)
- Sau khi launch chiến dịch mới — cần track daily KPI
- Sau khi fix bug/anomaly — verify metric đã recover
- Trước cuộc họp team morning standup

❌ **KHÔNG dùng khi:**
- Cuối tuần aggregate 7 ngày (dùng `/agent-weekly-review` thay vào)
- Investigate vấn đề cụ thể (dùng `/agent-anomaly-check` thay vào)
- Tracking chưa setup xong (data sẽ rỗng — setup GA4 + FB Pixel trước)

### 🚀 Step-by-step walkthrough

**Bước 1: Setup auto-run lần đầu (chỉ làm 1 lần)**

```
/agent-daily-report setup
```

→ Agent ask anh chị config:
- Giờ chạy auto (default 8:30 AM)
- Channel gửi report (Telegram/Email/Notion)
- Threshold anomaly (default 50% deviation)
- Format (standard/detailed/executive)

**Bước 2: Sáng hôm sau — agent tự chạy hoặc anh chị trigger manually**

```
/agent-daily-report
```

Hoặc executive mode cho mobile scan:
```
/agent-daily-report executive
```

**Bước 3: Đọc report trong 10 giây (mobile-readable)**

Format standard:
```
📊 DAILY REPORT — 22/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━

💰 Revenue: 8.4M VND (▲ 12% vs yesterday)
🎯 Orders: 12 (AOV 700K)
📈 ROAS: 4.2x (target 3x ✅)

🚦 Funnel:
- Traffic: 1,847 (FB 60% / TikTok 25% / Organic 15%)
- Landing CR: 3.8% (▼ 0.5% — cần check)
- Checkout CR: 18% ✅

🚨 Anomaly: Clarity dead-click rate ▲ 40% trên CTA
👉 Action: Run `/agent-anomaly-check conversion-drop`
```

**Bước 4: Action ngay theo recommendation cuối**

- Nếu có anomaly → chạy `/agent-anomaly-check [scope]`
- Nếu mọi thứ green → skip, focus task khác
- Nếu metric trending xấu 3 ngày liên tiếp → `/agent-optimize [area]`

**Bước 5: Save historical reports**

Tất cả reports auto-save vào `plans/reports/daily-{date}.md` để track trend.

### 💡 Real-world example

**Input:**
```
/agent-daily-report executive
```

**Output (executive mode):**
```
📊 22/05/2026 — EXECUTIVE SUMMARY

💰 Revenue: 8.4M (▲ 12% DoD, ▲ 28% WoW)
📈 ROAS: 4.2x | CPA: 165K | AOV: 700K

🎯 1 Action: FB Ad "Da-mua-nhieu-khoa-hoc" 
   ROAS 30x — anh chị scale +50% budget ngay sáng nay.

✅ Mọi thứ healthy. Không cần investigate gì.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Chưa setup GA4 + FB Pixel | Report rỗng, agent không pull được data | Setup tracking trước qua `/agent-payment-setup` + GA4 install |
| Chạy report quá sớm (trước 8 AM) | Data ngày hôm trước chưa ready (FB Ads delay 4-6h) | Set auto-run 8:30 AM hoặc trễ hơn |
| Bỏ qua anomaly section | Vấn đề tích luỹ, đến cuối tuần mới phát hiện đã muộn | LUÔN action theo recommendation ngay trong ngày |
| Đọc report nhưng không lưu | Mất data để compare trend dài hạn | Để default save `plans/reports/`, đừng delete |
| Chạy detailed mode mỗi ngày | Bị overwhelm, không scan nổi | Default standard hoặc executive cho daily, detailed chỉ weekly |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Report show "No data from GA4" | Check GA4 Measurement Protocol API key trong `.env`, verify Property ID đúng |
| Telegram không nhận report | Re-run `/agent-notification setup` để verify bot token + chat ID |
| Revenue mismatch với SePay dashboard | SePay webhook có thể delay — chạy lại sau 30 phút |
| Anomaly false positive (báo ▲ 50% mà thực tế bình thường) | Adjust threshold trong setup: `/agent-daily-report setup` → threshold = 70% |
| Report quá dài, mobile không đọc nổi | Switch sang executive mode: `/agent-daily-report executive` |

### 🎓 Pro tips

- **Schedule auto-run 8:30 AM** qua Apps Script Time Trigger — tỉnh dậy là có report
- **Pin Telegram chat** với bot — first thing morning routine
- **Track 3 metrics chính** mỗi sáng: Revenue, ROAS, 1 action item — đừng overthink
- **Compare DoD + WoW + MoM** — single-day có thể noisy, trend mới quan trọng
- **Add weather/holiday context** nếu cần — Sale spike có thể do payday/Tết, không phải skill

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-anomaly-check [scope]`** | Khi report show anomaly → investigate root cause ngay |
| **`/agent-optimize [area]`** | Khi 1 metric trend xấu 3+ ngày liên tiếp |
| **`/agent-weekly-review`** | Cuối tuần (CN 8 PM) aggregate 7 daily reports |
| **`/agent-fb-ads scale`** | Khi report show winning ad ROAS > 3x — scale budget |
| **`/agent-orchestrate`** | Nếu nhiều vấn đề cùng lúc, cần multi-agent workflow |

### 📐 Workflow integration

```
Daily Ops Routine (8:30 AM):
  /agent-daily-report  ← anh chị đang ở đây
       ↓
  [Có anomaly?] ──Yes──→ /agent-anomaly-check [scope]
       ↓ No                    ↓
       ↓                  /agent-optimize [area]
       ↓                       ↓
  [Continue day]   ←───────────┘
       ↓
  [End of week — Sunday 8 PM]
       ↓
  /agent-weekly-review (aggregate 7 daily reports)
```
