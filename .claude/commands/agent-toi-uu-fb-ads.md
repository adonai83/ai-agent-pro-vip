---
description: 📘 Tối ưu FB Ads — kill/scale/test cụ thể
argument-hint: [action]
---
Analyze FB Ads performance and recommend specific actions: kill losers, scale winners, test new variations.

<args>$ARGUMENTS</args>

## Actions
- `optimize` - Daily optimization report (kill/scale/test)
- `weekly` - Weekly strategy review with audience analysis
- `audit [campaign]` - Deep audit of specific campaign
- `creative-brief [count]` - Generate new creative variations based on winners
- `scale-check` - Are you ready to scale? Pre-scale audit

## Process
1. Activate Ads Agent
2. Use FB Ads Optimizer skill
3. Parse pasted CSV from FB Ads Manager export
4. Cross-reference with GA4 + Clarity if data available
5. Output: Specific action list with expected impact

## Examples
- `/agent-fb-ads optimize [paste CSV]` — Yesterday's optimization with kill/scale/test
- `/agent-fb-ads weekly` — Weekly strategy + audience saturation check
- `/agent-fb-ads creative-brief 5` — Generate 5 new ad variations from winners
- `/agent-fb-ads scale-check` — Can you 2x budget safely?

## Tips
- Export CSV from FB Ads Manager: Reports → Customize columns → Export
- Wait for statistical significance: 100+ clicks or 50k impressions before judging
- 3-day rule: New ads need 3 days before kill judgment
- Frequency > 3 = audience saturation, refresh creative or expand audience
- VN benchmarks: CPM <120k, CTR >1.5%, CPA <300k, ROAS >3x

## ✅ Next Step

After FB Ads campaign live:
1. **`/agent-tiktok-ads`** — Setup parallel TikTok campaign cho cross-platform reach
2. **`/agent-clarity`** — Watch session recordings of FB Ads visitors
3. **`/agent-daily-report`** — Monitor performance daily (CTR, CPA, ROAS)
4. **`/agent-weekly-review`** — Scale winners, pause losers sau 7 ngày

→ **Full workflow chain**: `/agent-ad-creative` → **`/agent-fb-ads`** → `/agent-tiktok-ads` → `/agent-daily-report` → `/agent-clarity` → `/agent-weekly-review`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-fb-ads` giúp anh chị **optimize Facebook Ads campaign** dựa trên data thật (CSV export từ Ads Manager) — không guess, không cảm tính, chỉ có decision rule: KILL / SCALE / TEST.

Ads Agent sẽ analyze:
- **Top 25% performers** (scale candidates)
- **Bottom 25%** (kill candidates)
- **Audience saturation** (frequency > 3 = refresh)
- **Creative fatigue** (CTR drop >30% = refresh)
- **Budget allocation** (recommend daily budget per ad set)
- **Specific actions** với expected impact (vd: "Kill #4 → save 200K/ngày → reallocate sang #2")

### ⏱️ Thời gian

**15-30 phút** mỗi lần optimize (recommend daily)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Campaign chạy > 3 ngày, có ≥ 100 clicks / ad
- Spend > 500K/ngày — cần optimize không thì lỗ
- Frequency > 3 → audience saturation
- ROAS < benchmark (< 3x) → cần intervention
- Trước khi scale 2x budget — chạy `/agent-fb-ads scale-check`

❌ **KHÔNG dùng khi:**
- Mới launch < 24h (data chưa stable)
- Ad chưa qua learning phase (50 conversions/tuần per ad set)
- Pixel chưa setup đúng (chạy `/agent-integration check` trước)

### 🚀 Step-by-step walkthrough

**Bước 1: Export CSV từ FB Ads Manager**

1. Vào Ads Manager → Campaign view
2. Customize columns: Add CPM, CTR, CPC, CPA, ROAS, Frequency, Spend, Clicks, Impressions
3. Date range: Last 3 days (cho daily optimize) hoặc Last 7 days (cho weekly)
4. Export → Excel/CSV → Mở → Copy all rows

**Bước 2: Paste CSV vô command**

```
/agent-fb-ads optimize
[Paste CSV data here]
```

→ Agent parse automatically + identify top/bottom performers

**Bước 3: Đọc decision report**

Output format:
```
🔥 FB ADS OPTIMIZATION — 22/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💰 Total spend (3 ngày): 1.5M VND
📊 Total ROAS: 3.8x ✅
🎯 Overall CPA: 285K ✅ (benchmark < 300K)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 SCALE (2 ad sets — high performer)
✅ Ad Set #2 "Speaking 7.0 - Pain Hook"
   - CTR: 2.8% | CPA: 180K | ROAS: 5.2x
   - Action: Scale budget từ 100K → 200K/ngày
   - Expected: +5 sales/ngày, ROAS still > 4x

✅ Ad Set #5 "Mom-friendly schedule"
   - CTR: 2.1% | CPA: 220K | ROAS: 4.5x
   - Action: Duplicate sang lookalike 2-5%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🛑 KILL (3 ad sets — money pit)
❌ Ad Set #4 "Generic hook"
   - CTR: 0.6% | CPA: 580K | ROAS: 1.2x
   - Spent 500K, only 1 conversion
   - Action: PAUSE NOW → save 200K/ngày

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🧪 TEST (refresh creative)
⚠️ Ad Set #1 — Frequency 3.4 (saturation)
   - Action: Refresh visual + expand audience 1.5x

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📈 EXPECTED IMPACT (next 3 ngày):
- Save: 600K (kill 3 ad sets)
- Gain: +10-15 sales (scale 2 winners)
- New ROAS forecast: 4.5x (vs 3.8x current)
```

**Bước 4: Apply trên Ads Manager**

Click theo recommend list — anh chị có thể batch trong 5 phút.

**Bước 5: Document changes vô Weekly Report**

Reference lại sau 7 ngày — measure impact thật vs forecast.

### 💡 Real-world example

**Reference: TK2 account winning ad "Da-mua-nhieu-khoa-hoc" ROAS 30x**

```
Anh chị: /agent-fb-ads scale-check
[Paste 7 days CSV]

🤖 Ads Agent: Em check scale eligibility cho TK2 account.

   📊 Current state:
   - Best ad: "Da-mua-nhieu-khoa-hoc" — ROAS 30x, spent 5M/ngày
   - Frequency: 2.1 (safe, chưa saturation)
   - CPA stable trong 7 ngày
   
   ✅ SCALE GREEN LIGHT
   - Recommend: 5M → 7M/ngày (40% increase, không 100% — tránh shock algo)
   - Wait 3 ngày → re-check → nếu CPA stable → 7M → 10M
   
   ⚠️ WARNING:
   - Duplicate ad set fail trong account này (data của anh chị) — skip strategy đó
   - Reels Video uneconomic — không expand sang format đó
   - Pure stick với winning angle hiện tại
   
   📋 Anomaly check:
   - Day 5-6 có CPM spike +25% — verify không phải tracking error trước scale
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Kill ad sau 1 ngày data | Premature judgment, kill winner sớm | Wait 3 ngày min + 100 clicks min |
| Scale 100% trong 1 ngày | Algo shock, performance crash | Max 20-40% increase per scale, wait 3 ngày |
| Ignore frequency > 3 | Audience burnout, CPM tăng vọt | Refresh creative + expand audience khi freq > 3 |
| Compare ads không cùng objective | Apple vs Orange, sai decision | Filter same objective (Conversions vs Traffic) |
| Không có pixel setup → ROAS = 0 | Agent recommend bừa | Run `/agent-integration check` trước khi optimize |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| CSV format không parse được | Export lại từ Ads Manager với English column names |
| Agent recommend kill ad đang win | Anh chị verify thấy nhầm? Provide thêm context (cold vs retargeting) |
| ROAS column trống | Pixel chưa fire Purchase event — chạy `/agent-integration check` |
| Không có Frequency data | Add column "Frequency" vô Customize columns trước khi export |

### 🎓 Pro tips

- **Daily optimize 7-8 PM** — đủ data của ngày, kịp apply cho 24h tiếp
- **Weekly strategy Sunday 8 PM** — plan tuần mới với insights tuần cũ
- **Always run `/agent-integration check` trước scale-check** — pixel data trustable mới scale được
- **VN benchmarks lock-in**: CPM <120K, CTR >1.5%, CPA <300K, ROAS >3x — bất kỳ ad nào tệ hơn 2 trong 4 metric → kill
- **Save winning audience** (lookalike, interests) vô Saved Audiences — reuse cho campaign sau

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tiktok-ads`** | Setup parallel TikTok campaign, allocate budget FB vs TikTok |
| **`/agent-ad-creative`** | Refresh creative khi frequency > 3 |
| **`/agent-clarity`** | Watch session recordings của FB traffic — UX issue ở đâu |
| **`/agent-weekly-review`** | Comprehensive review cuối tuần |
| **`/agent-integration check`** | Verify pixel + CAPI trước khi spend tiếp |

### 📐 Workflow integration

```
FB Ads Daily Cycle:
  [Morning] Check Ads Manager overview
       ↓
  /agent-fb-ads optimize [paste CSV]  ← anh chị đang ở đây
       ↓
  Apply kill/scale/refresh actions
       ↓
  /agent-clarity (nếu CTR thấp, check UX)
       ↓
  /agent-ad-creative (nếu cần refresh visual)
       ↓
  [Sunday 8 PM] /agent-weekly-review (full review)
```
