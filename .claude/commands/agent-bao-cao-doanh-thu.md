---
description: 💰 Báo cáo doanh thu + AOV + ROAS
argument-hint: [period]
---
Create revenue reports from order data.

<args>$ARGUMENTS</args>

## Periods
- `daily` - Today's orders and revenue
- `weekly` - This week's performance
- `monthly` - Monthly revenue report
- `custom [start] [end]` - Custom date range

## Input Methods

### Option 1: Manual (paste data)
Paste your SePay transaction data or Telegram bot order logs when prompted.
Agent will analyze: orders, revenue, AOV, conversion rate, trends.

### Option 2: Telegram Bot logs
If Deliver Agent's Telegram Bot is running, paste or forward order notification messages.
Agent parses: order ID, amount, product, customer, timestamp → auto-generates report.

### Option 3: Auto-collect (requires Apify MCP)
Scrape social metrics via Apify MCP to correlate content performance with sales data.

## Process
1. Activate Insights Agent
2. Collect data (manual paste from SePay/Telegram logs)
3. Use Revenue Report skill + KPI framework
4. Output: Revenue report with trends + weekly template

## Examples
- `/agent-revenue weekly` — This week's orders, revenue, and average order value
- `/agent-revenue monthly` — Full monthly report with growth trends and top products
- `/agent-revenue custom 01/01-31/01` — Custom date range report for January

## Tips
- Pull data from SePay transaction history or Telegram bot order logs
- Compare revenue vs ad spend for true ROI — revenue alone is misleading
- Track per-product revenue separately to identify winners and cut losers

## ✅ Next Step

After revenue report:
1. **`/agent-optimize [area]`** — Optimize phần CAC cao nhất / ROAS thấp nhất
2. **`/agent-fb-ads optimize`** — Scale winning ads (ROAS >2x), pause losers
3. **`/agent-weekly-review`** — Plan tuần sau dựa trên revenue data

→ **Full workflow chain**: `/agent-analytics` → **`/agent-revenue`** → `/agent-optimize` → `/agent-fb-ads optimize` → `/agent-weekly-review`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-revenue` giúp anh chị **generate revenue report** từ SePay transaction + Telegram order logs — track AOV, conversion rate, growth trend, top products.

Insights Agent sẽ output:
- **Total revenue** + so sánh period trước (WoW, MoM, YoY)
- **AOV (Average Order Value)** trend
- **Order count** + conversion rate (nếu có traffic data)
- **Top 5 products** by revenue
- **Refund rate** + lý do refund (nếu có)
- **ROAS** nếu cross với ad spend

### ⏱️ Thời gian

**10-20 phút** mỗi report — sau khi setup template lần đầu

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Daily check sáng (10 phút morning ritual)
- Weekly review (mỗi thứ 2)
- Monthly P&L close (đầu tháng)
- Sau khi launch campaign — đánh giá ROAS
- Trước khi quyết định scale ads / cut product

❌ **KHÔNG dùng khi:**
- Chưa có >10 đơn (data quá ít, không insight)
- Chỉ test, chưa launch thật

### 🚀 Step-by-step walkthrough

**Bước 1: Pick period**

```
/agent-revenue weekly
```

→ Periods:
- `daily` - hôm nay
- `weekly` - tuần này (so vs tuần trước)
- `monthly` - tháng này (so vs tháng trước)
- `custom 01/05-15/05` - custom range

**Bước 2: Provide data**

**Option A - SePay export:**
→ Vào SePay Dashboard → Transactions → Export CSV → paste

**Option B - Telegram bot logs:**
→ Forward 1 tuần message từ Telegram bot vào chat → agent auto-parse

**Option C - Google Sheet:**
→ Nếu Apps Script log vào Sheet, paste link Sheet → agent fetch

**Bước 3: Agent ask context**

> 🤖 Insights Agent: Em đã parse 47 transactions tuần này. Cần thêm:
> 1. Ad spend tuần này (để tính ROAS)?
> 2. Có refund nào không?
> 3. Track riêng theo product nào?
> 4. Goal weekly revenue?

**Bước 4: Agent generate report**

Output format:
```
💰 REVENUE REPORT: Tuần 21 (15/05 - 21/05)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 OVERVIEW:
- Total revenue: 38,720,000đ (+22% WoW)
- Orders: 47 (+15% WoW)
- AOV: 823,830đ (+6% WoW)
- Refund rate: 4.2% (2 refunds)

🏆 TOP PRODUCTS:
1. IELTS Speaking 7.0 (Pro): 18.2M (23 orders)
2. Bump: Sample Answers: 4.8M (24 orders)
3. Upsell: 1-1 Coaching: 12M (4 orders)

📈 TREND:
- T2-T4: 5-7 đơn/ngày (steady)
- T5: 12 đơn (campaign push)
- T6-CN: 8-10 đơn/ngày (good momentum)

💸 ROAS:
- Ad spend: 8.5M
- Revenue from ads: 32M
- ROAS: 3.76x ✅ (target 2.5x+)

⚠️ ATTENTION:
- Refund 2 đơn cùng lý do: "khó áp dụng" → cần fix onboarding
- AOV tăng 6% nhờ bump take rate cao (51%)

🎯 NEXT WEEK PLAN:
1. Scale winning ad set (CBO budget +30%)
2. Test add upsell #2 (Advanced Workshop 1.5M)
3. Fix onboarding Day 1 — add VSL setup tutorial
```

**Bước 5: Action**

→ Apply recommendations vào planning tuần sau.

### 💡 Real-world example

**Input:**
```
/agent-revenue monthly
```

**Conversation flow:**
```
Anh chị: /agent-revenue monthly

🤖 Insights Agent: Em pull data tháng 5/2026. Cần:
   1. Có Apps Script log vào Sheet không? (em fetch auto)
   2. Hay paste SePay CSV?
   3. Ad spend tháng này?

Anh chị: Có Sheet, link: docs.google.com/sheets/abc. Ad spend 34M

🤖 Insights Agent: [fetch Sheet] OK em phân tích...
   
   📊 MONTHLY REPORT - Tháng 5/2026
   
   - Revenue: 152M (+38% MoM)
   - Orders: 178 đơn
   - AOV: 854K
   - ROAS: 4.47x (cao hơn target 2.5x)
   
   🎯 KEY INSIGHTS:
   1. Tuần cuối tháng spike (campaign launch IELTS Speaking)
   2. Bump take rate 53% (đạt target 50%)
   3. Refund rate 3.1% (giảm từ 5% tháng trước)
   
   💡 RECOMMENDATIONS:
   - Tháng 6: Scale ad budget từ 1.1M/day → 1.5M/day
   - Launch 2nd product: "Writing Task 2 Mastery" (gap chưa cover)
   - Bonus VSL setup → maintain refund <3%
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Chỉ nhìn revenue, không tính ad spend | False positive — tưởng lời nhưng thực ra lỗ | Luôn tính ROAS = revenue / ad spend |
| Bỏ qua refund/chargeback | AOV thực thấp hơn 10-15% | Trừ refund khỏi revenue + track lý do |
| So sánh tháng có khác mùa | Tết, hè, lễ — revenue lệch không có ý nghĩa | Compare year-over-year cùng tháng năm trước |
| Không track per-product | Không biết product nào win, scale sai | Tag mỗi đơn với product code (memo) |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Số liệu SePay khác Telegram log | Có order manual chuyển khoản chưa qua SePay → reconcile bằng bank statement |
| Sheet bị duplicate row | Add idempotency check trong Apps Script (unique transaction_id) |
| ROAS thấp bất thường | Check pixel có sync với CAPI không (`/agent-integration`) → mất tracking đơn |
| Refund không log vào report | Add webhook handler cho refund event của SePay |

### 🎓 Pro tips

- **Daily check sáng** (5 phút) → spot vấn đề sớm trước khi tuần lỗ
- **Color-code Sheet** (xanh: ROAS>3x, vàng: 2-3x, đỏ: <2x) — visual nhanh
- **Track LTV** không chỉ first purchase — upsell 30 ngày là 40-60% AOV
- **Setup Looker Studio** dashboard auto-update từ Sheet — không cần copy paste
- **Compare cohort** (khách mua tuần A vs tuần B) — biết quality lead có giảm không

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-optimize`** | Fix bottleneck CAC cao / ROAS thấp |
| **`/agent-fb-ads optimize`** | Scale winning ads, pause losers |
| **`/agent-weekly-review`** | Plan tuần sau dựa trên revenue data |
| **`/agent-analytics`** | Cross-check organic content vs revenue |

### 📐 Workflow integration

```
Weekly Money Review (Mỗi thứ 2 sáng):
  /agent-analytics (organic data)
       ↓
  /agent-revenue  ← anh chị đang ở đây
       ↓
  /agent-optimize (find bottleneck)
       ↓
  /agent-fb-ads optimize (scale/cut ads)
       ↓
  /agent-weekly-review (plan tuần)
       ↓
  [Monday morning ritual - 1.5h]
```
