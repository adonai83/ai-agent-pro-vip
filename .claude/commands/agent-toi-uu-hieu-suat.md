---
description: ⚡ Đề xuất tối ưu cụ thể theo data
argument-hint: [area]
---
Diagnose issues and get actionable optimization advice.

<args>$ARGUMENTS</args>

## Areas
- `traffic` - Traffic and reach optimization
- `conversion` - Conversion rate optimization
- `revenue` - Revenue and AOV optimization
- `content` - Content performance optimization
- `full` - Full diagnostic across all areas

## Input Methods

### Option 1: Manual (paste data)
Provide metrics from platform insights, SePay logs, or analytics dashboards.

### Option 2: Auto-scrape (requires Apify MCP)
Provide social profile URLs — agent scrapes current metrics via Apify MCP, then diagnoses bottlenecks automatically.

## Process
1. Activate Insights Agent
2. Collect data (manual paste OR Apify MCP scrape)
3. Use Optimization Advisor skill + bottleneck diagnosis framework
4. Apply IF-THEN diagnostic playbook
5. Output: Prioritized action items with expected impact

## Examples
- `/agent-optimize funnel` — Diagnose drop-off points across your entire sales funnel
- `/agent-optimize content https://instagram.com/mybrand` — Scrape + identify top/bottom content
- `/agent-optimize full` — Full diagnostic across traffic, conversion, revenue, and content

## Tips
- Fix the biggest bottleneck first — the step with the highest drop-off rate
- If Apify MCP is configured, provide profile URLs for automated data collection
- Test one change at a time so you know what actually moved the needle
- Wait at least 7 days before evaluating optimization impact — short windows are noisy

## ✅ Next Step

After optimization recommendations:
1. **`/agent-sales-page review`** — Áp dụng recommendations vào sales page hiện tại
2. **`/agent-copy`** — Re-write specific sections drop-off cao nhất
3. **`/agent-weekly-review`** — Document changes + measure impact tuần tới

→ **Full workflow chain**: `/agent-analytics` → `/agent-revenue` → **`/agent-optimize`** → `/agent-sales-page review` → `/agent-weekly-review`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-optimize` giúp anh chị **diagnose bottleneck** trong funnel + đưa ra **actionable recommendations** prioritized theo expected impact.

Insights Agent sẽ apply IF-THEN diagnostic playbook:
- **Traffic**: reach thấp / CPM cao / CTR thấp
- **Conversion**: bounce cao / scroll depth ngắn / CTA không click
- **Revenue**: AOV thấp / refund cao / bump take rate thấp
- **Content**: engagement giảm / reach plateau / saved/share thấp

→ Output: **3-5 action items** sorted by impact + effort matrix.

### ⏱️ Thời gian

**20-40 phút** mỗi diagnostic — depending on data complexity

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Sau `/agent-analytics` + `/agent-revenue` thấy bất thường
- Conversion rate <2% (industry avg 2-5%)
- ROAS <2x (đang lỗ)
- Reach đang giảm WoW dù vẫn post đều
- Trước khi spend thêm ads scale

❌ **KHÔNG dùng khi:**
- Mới launch <7 ngày (chưa đủ data significant)
- Đang test new product (cần wait 14-30 ngày)

### 🚀 Step-by-step walkthrough

**Bước 1: Pick area**

```
/agent-optimize full
```

→ Areas:
- `traffic` - reach, CPM, CTR
- `conversion` - landing → checkout
- `revenue` - AOV, refund, LTV
- `content` - engagement, virality
- `full` - diagnostic toàn bộ

**Bước 2: Provide data**

→ Agent ask provide:
- Analytics report (paste hoặc link Sheet)
- Revenue report (`/agent-revenue` output)
- FB Ads dashboard screenshot/export
- Heatmap data (Clarity/Hotjar) nếu có

**Bước 3: Agent run IF-THEN diagnosis**

Ví dụ:
```
IF CTR < 1% AND CPM > 200K
THEN problem = ad creative (not audience)
ACTION = Test 3 hooks mới trong 7 ngày

IF Bounce rate > 70% AND scroll depth < 25%
THEN problem = hero không hook
ACTION = Re-write hero, add VSL 30s
```

**Bước 4: Agent generate prioritized action plan**

Output format:
```
🎯 OPTIMIZATION DIAGNOSIS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔴 CRITICAL (fix this week):
1. Hero bounce 73% — IMPACT: +30% conversion
   ACTION: Re-write headline + add VSL 30s
   EFFORT: 3h | TOOL: /agent-sales-page revise hero
   
2. CTR ads 0.8% (target 1.5%+) — IMPACT: -50% CPC
   ACTION: Test 3 new hooks (UGC + question + stat)
   EFFORT: 4h | TOOL: /agent-fb-ads creatives

🟡 IMPORTANT (next week):
3. Bump take rate 32% (target 50%) — IMPACT: +15% AOV
   ACTION: Re-position bump (no-brainer 25% giá main)
   EFFORT: 1h | TOOL: /agent-offer bump

4. Mobile checkout abandonment 65% — IMPACT: +25% conv
   ACTION: Single-page checkout, sticky CTA
   EFFORT: 2h | TOOL: /agent-landing-page mobile-optimize

🟢 NICE-TO-HAVE (this month):
5. Email open rate 18% (avg 25%) — IMPACT: +5% upsell
   ACTION: Subject line A/B test
   EFFORT: 1h | TOOL: /agent-copy email-subject

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
💰 Total expected impact: +60-80% revenue trong 30 ngày
⏱️ Total effort: ~11h
```

**Bước 5: Execute top 1-2 actions**

→ Fix 1-2 items lớn nhất trước, đo impact, rồi tới items tiếp theo.

### 💡 Real-world example

**Input:**
```
/agent-optimize conversion
```

**Conversation flow:**
```
Anh chị: /agent-optimize conversion

🤖 Insights Agent: Em diagnose conversion funnel. Cần:
   1. Landing page URL?
   2. Traffic 30 ngày qua (số visitors)?
   3. Số đơn 30 ngày?
   4. Có Clarity/Hotjar heatmap không?

Anh chị: 
   1. mybrand.vn/ielts-speaking
   2. 12,500 visitors
   3. 87 orders
   4. Có Clarity

🤖 Insights Agent: 
   Conversion rate hiện tại: 0.7% (industry avg 2-3%)
   → Mất ít nhất 200 đơn/tháng vì conversion thấp
   
   Em pull Clarity heatmap... [scrape]
   
   🔴 Tìm thấy 3 leak point:
   
   1. Hero scroll-past 78% (visitor không đọc gì)
      → Hero quá generic, không hook trong 3 giây đầu
      ACTION: Re-write headline với "đau cụ thể"
              + VSL 30s pain agitation
      EXPECTED: bounce 73% → 50%, +50% scroll-past

   2. Pricing section click QR 12% (avg 40%)
      → CTA bị overshadow bởi feature list dài
      ACTION: Move pricing lên trên fold 2, simplify
              copy 1 sentence "X cho Y trong Z ngày"
      EXPECTED: click QR 12% → 30%

   3. FAQ accordion bị broken trên mobile
      → 65% traffic là mobile, không expand được
      ACTION: Fix JS click handler, test mobile
      EXPECTED: thêm 3-5% conversion từ FAQ readers
   
   → Total expected: 0.7% → 2.2% conversion = +210% orders
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Fix tất cả cùng lúc | Không biết action nào move needle | Fix 1 item/tuần, đo impact 7 ngày, rồi tiếp |
| Skip data validation | Recommendation dựa trên data sai → lỗ thêm | Verify data từ 2 nguồn (SePay + Telegram) trước khi optimize |
| Optimize quá sớm (<7 ngày data) | Noise lớn hơn signal → conclusion sai | Wait tối thiểu 14 ngày cho data significant |
| Bỏ qua effort vs impact | Spend 10h fix item +1% conversion thay vì 1h fix +20% | Always sort by IMPACT / EFFORT ratio |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Không có heatmap data | Setup Microsoft Clarity (free) → wait 7 ngày → re-run |
| Conversion data đã có nhưng vẫn 0% | Pixel chưa fire đúng → chạy `/agent-integration verify` |
| Recommendations quá generic | Provide thêm context: niche, audience, budget |
| Fix xong nhưng conversion không tăng | Wait 14 ngày + ensure traffic source giống nhau (apple-to-apple) |

### 🎓 Pro tips

- **Apply 80/20 rule**: 1 fix lớn nhất thường gen 60-80% impact
- **A/B test** thay vì replace toàn bộ — split traffic 50/50, keep winner
- **Document changes** vào changelog Notion — biết action nào move needle
- **Measure 7 ngày sau mỗi fix** — short-term noise có thể mislead
- **Combine với competitor benchmark** — chạy `/agent-competitor` để biết "good conversion" thực ra là bao nhiêu

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-sales-page review`** | Apply recommendations vào sales page |
| **`/agent-copy`** | Re-write specific section có drop-off cao |
| **`/agent-weekly-review`** | Document changes + measure impact tuần tới |
| **`/agent-analytics`** | Re-run sau 7-14 ngày để đo impact |

### 📐 Workflow integration

```
Monthly Deep Optimize (Cuối tháng):
  /agent-analytics (organic)
       ↓
  /agent-revenue (money flow)
       ↓
  /agent-optimize  ← anh chị đang ở đây
       ↓
  /agent-sales-page review (apply fixes)
       ↓
  /agent-copy (re-write sections)
       ↓
  /agent-weekly-review (track impact)
       ↓
  [Loop: 7-14 ngày sau re-run /agent-optimize]
```
