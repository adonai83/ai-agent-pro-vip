---
description: 🔥 Đọc Clarity heatmap + session recordings
argument-hint: [insight-type]
---
Read Microsoft Clarity data — heatmaps, scroll depth, rage clicks, dead clicks — and identify UX issues.

<args>$ARGUMENTS</args>

## Actions
- `heatmap` - Click heatmap interpretation
- `scroll` - Scroll depth + drop-off analysis
- `rage-clicks` - Identify frustration points
- `sessions [filter]` - Watch protocol for session recordings
- `audit [page]` - Full Clarity audit on specific page

## Process
1. Activate Ads Agent
2. Use Clarity Heatmap skill
3. Parse pasted Clarity data (screenshots or text export)
4. Output: UX issues + specific fixes

## Examples
- `/agent-clarity heatmap sales-page` — Interpret heatmap data for sales page
- `/agent-clarity rage-clicks` — Identify top UX frustration points
- `/agent-clarity sessions bouncers` — Watch protocol for users who bounced
- `/agent-clarity audit /checkout` — Full audit on checkout page

## Tips
- Don't watch random sessions — filter first (bouncers, rage clicks, conversion paths)
- Watch 10 sessions per page for pattern (1-2 = anecdote, 10+ = signal)
- Always segment mobile vs desktop — mobile UX issues invisible on desktop
- Compare bouncers vs converters — difference reveals friction

## ✅ Next Step

After Clarity heatmap analysis:
1. **`/agent-optimize sales-page`** — Apply fixes cho friction points đã identify
2. **`/agent-copy`** — Rewrite sections có rage clicks hoặc dead clicks
3. **`/agent-weekly-review`** — Document changes + measure impact

→ **Full workflow chain**: `/agent-fb-ads` → `/agent-tiktok-ads` → **`/agent-clarity`** → `/agent-optimize` → `/agent-weekly-review`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-clarity` giúp anh chị **đọc heatmap + session recordings của Microsoft Clarity** để identify UX friction — KHÔNG đoán, KHÔNG cảm tính, chỉ data-backed insights.

Ads Agent sẽ analyze:
- **Click heatmap** (where users actually click vs where you want)
- **Scroll depth** (drop-off points — bao nhiêu % users đọc đến CTA)
- **Rage clicks** (clicks liên tục = frustration)
- **Dead clicks** (click vào non-clickable elements)
- **Session patterns** (bouncer vs converter behavior comparison)

### ⏱️ Thời gian

**20-40 phút** per analysis (depending on data volume)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Có ≥ 100 sessions trong 7 ngày
- CTR cao nhưng conversion thấp (problem trên page, không phải ad)
- Trước khi rewrite sales page
- Identify cụ thể section nào drop-off nhiều nhất
- After deploy major changes — measure impact

❌ **KHÔNG dùng khi:**
- < 50 sessions (data quá ít, anecdotal)
- Clarity chưa setup (chạy `/agent-integration codes clarity` trước)
- Page mới deploy < 24h (data chưa stable)

### 🚀 Step-by-step walkthrough

**Bước 1: Vào Clarity dashboard**

1. Login clarity.microsoft.com
2. Select project + date range (last 7 ngày)
3. Navigate Heatmaps tab → Click heatmap

**Bước 2: Capture data**

Option A: Screenshot heatmap (full page, top + middle + bottom)
Option B: Export data text (Smart Insights → Copy)

**Bước 3: Paste vô command**

```
/agent-clarity heatmap sales-page
[Paste screenshot description hoặc text export]
```

Agent sẽ analyze + identify friction points.

**Bước 4: Đọc UX issue report**

```
🔍 CLARITY HEATMAP ANALYSIS — Sales Page
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 Session data: 342 sessions / 7 ngày
🖱️ Total clicks tracked: 1,890
😡 Rage clicks: 28 (concerning > 20)
☠️ Dead clicks: 45 (high)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚨 CRITICAL ISSUES (fix tuần này)

#1. Rage clicks on "Mua ngay" button (15 sessions)
   - Pattern: Click button → no visible feedback → click lại 3-5 lần
   - Root cause: Button có 1s loading, không show spinner
   - Fix: Add spinner + disable button khi loading
   - Expected impact: -15% bounce on checkout

#2. Dead clicks vô product image (38 sessions)
   - Users assume image clickable (lightbox expectation)
   - Fix: Add lightbox zoom hoặc make image truly clickable
   - Expected impact: +5-8% conversion (engagement signal)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📉 SCROLL DEPTH DROP-OFF

- 100% reach hero
- 78% reach pricing section ✅
- 52% reach testimonials ⚠️ (drop 26%)
- 31% reach FAQ
- 18% reach footer CTA

🎯 Insight: 26% drop giữa pricing → testimonials
   Root cause: Pricing có "$1.49M" — users sốc giá, bỏ đi
   Fix: Insert social proof IMMEDIATE sau price (testimonial + scarcity)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔥 HEATMAP HOTSPOTS

#1. FAQ section "Có hoàn tiền không?" — 67 clicks
   - High intent signal — users worry refund
   - Fix: Move money-back guarantee UP, above pricing

#2. Bonus stack section — 45 clicks
   - Users zoom in vô bonuses
   - Fix: Expand bonus details, add visual cards

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📺 MOBILE vs DESKTOP

- Mobile (68% traffic): Bounce rate 42%
- Desktop (32% traffic): Bounce rate 28%

🚨 Mobile UX broken
   - Hero CTA below fold (mobile)
   - Pricing table not responsive
   - Fix urgent: Mobile-first redesign
```

**Bước 5: Watch session recordings để verify**

```
/agent-clarity sessions bouncers
```

Filter sessions:
- Where user bounced
- Watch 5-10 sessions
- Document pattern (not anecdote)

**Bước 6: Plan fixes với priority**

Critical → important → nice-to-have
Apply via `/agent-optimize sales-page` hoặc `/agent-copy`.

### 💡 Real-world example

```
Anh chị: /agent-clarity audit /checkout

🤖 Ads Agent: Em analyze checkout page với 156 sessions tuần qua.

   🚨 TOP ISSUE: Field "Phone number" rage clicks
   - Pattern: 23 sessions click field → typing → backspace → retry
   - Root cause: Format mask không clear
     (User type 0901234567 → bị reject → confused)
   - Fix: 
     ✅ Add placeholder "0xxx-xxx-xxx"
     ✅ Auto-format khi typing
     ✅ Error message in real-time, not on submit
   - Expected: -30% checkout abandonment

   📉 DROP-OFF: 41% users skip "Address" field
   - Optional field nhưng required visually (red asterisk)
   - Fix: Remove red asterisk OR move thành Step 2

   📱 MOBILE-SPECIFIC: CTA "Pay 1.49M" bị cut bottom
   - Mobile viewport > 6.1 inch CTA below safe area
   - Fix: Sticky bottom CTA on mobile
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Watch random sessions | Anecdotal evidence, sai decision | Filter first: bouncers, rage clicks, conversion paths |
| Watch 1-2 sessions rồi conclude | Pattern không reliable | Min 10 sessions per page để detect pattern |
| Không segment mobile vs desktop | Mobile issue invisible trên desktop | Always split mobile/desktop analysis |
| Compare bouncer alone (không có converter baseline) | Không biết friction nào unique của bouncer | Compare bouncer vs converter — difference = friction |
| Fix issue mà không measure impact | Không biết fix đúng không | A/B test fix, measure trước/sau 7 ngày |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Heatmap data trống | Clarity chưa fire — verify `/agent-integration codes clarity` đã deploy |
| Sessions không record | Anti-tracking extension blocks — test với incognito |
| Mobile sessions ít | Clarity cần update SDK — re-deploy code |
| Rage clicks số liệu khác mỗi lần | Date range khác nhau, lock 7 ngày fixed window |

### 🎓 Pro tips

- **Watch 10 sessions of BOUNCERS + 10 sessions of CONVERTERS** — difference reveals real friction
- **Filter by referrer (FB Ads vs TikTok vs Organic)** — UX issue khác mỗi channel
- **Tag sessions với GA4 client ID** — cross-reference Clarity + GA4 + SePay cùng user journey
- **Run analysis trước/sau mỗi major deploy** — measure impact A/B
- **Don't trust 1 metric alone** — Rage click + scroll drop + dead click TOGETHER tell story

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-optimize sales-page`** | Apply fixes từ insights |
| **`/agent-copy`** | Rewrite sections có rage clicks / dead clicks |
| **`/agent-sales-page`** | Re-architect page nếu drop-off > 40% |
| **`/agent-integration codes clarity`** | Re-deploy nếu data quality issue |
| **`/agent-weekly-review`** | Include Clarity insights trong weekly report |

### 📐 Workflow integration

```
UX Optimization Cycle:
  /agent-fb-ads optimize (identify CTR cao, conversion thấp)
       ↓
  /agent-clarity heatmap [page]  ← anh chị đang ở đây
       ↓
  Watch 10 bouncer + 10 converter sessions
       ↓
  /agent-copy rewrite (sections có friction)
       ↓
  /agent-tracking-codes preview (test fix)
       ↓
  /agent-tracking-codes production
       ↓
  Wait 7 ngày → /agent-clarity audit lại (measure impact)
```
