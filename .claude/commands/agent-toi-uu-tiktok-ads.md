---
description: 🎵 Tối ưu TikTok Ads + Spark Ads brief
argument-hint: [action]
---
Analyze TikTok Ads performance with TikTok-specific tactics: Spark Ads, creative fatigue cycles (faster than FB), trending audio strategy.

<args>$ARGUMENTS</args>

## Actions
- `optimize` - Daily optimization (Spark vs traditional, kill/scale)
- `weekly` - Weekly strategy + creative fatigue check
- `spark [post-url]` - Convert organic post to Spark Ad
- `creative-brief [count]` - Generate TikTok-native creative variations
- `trending-audio` - Find trending sounds for next campaign

## Process
1. Activate Ads Agent
2. Use TikTok Ads Optimizer skill
3. Parse pasted CSV from TikTok Ads Manager
4. Consider TikTok-specific factors: VTR, hook-in-1-second, native style
5. Output: Action list optimized for TikTok algo

## Examples
- `/agent-tiktok-ads optimize [paste CSV]` — Daily TikTok optimization
- `/agent-tiktok-ads spark [tiktok-post-url]` — Set up Spark Ad from organic
- `/agent-tiktok-ads creative-brief 5` — 5 TikTok-native ad variations
- `/agent-tiktok-ads trending-audio` — Current trending sounds for business niche

## Tips
- TikTok ads fatigue in 3-7 days (vs FB 14-21) — plan refresh cadence
- Hook in 1 SECOND (not 3 like FB) — first frame critical
- Native phone-shot beats polished commercial — counter-intuitive
- Spark Ads > traditional: boost organic content with 1k+ views for higher ROAS
- 80% watch with sound OFF — burned-in captions mandatory
- VN benchmarks: CPM <60k, VTR >50%, CTR >1%, CPA <250k

## ✅ Next Step

After TikTok campaign live:
1. **`/agent-clarity`** — Analyze heatmap của TikTok traffic vs FB traffic
2. **`/agent-daily-report`** — Daily check ROAS, VTR, CPA
3. **`/agent-weekly-review`** — Compare FB vs TikTok performance, allocate budget

→ **Full workflow chain**: `/agent-ad-creative` → `/agent-fb-ads` → **`/agent-tiktok-ads`** → `/agent-daily-report` → `/agent-clarity` → `/agent-weekly-review`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-tiktok-ads` giúp anh chị **optimize TikTok Ads với TikTok-specific tactics** — khác hẳn FB: Spark Ads, 1-second hook, native phone-shot, trending audio, fatigue cycle nhanh hơn.

Ads Agent sẽ analyze:
- **VTR (View-Through Rate)** — TikTok specific metric, target > 50%
- **Hook drop-off** (3-second view vs 6-second vs Complete)
- **Spark Ads vs Traditional** — Spark thường win 2-3x ROAS
- **Trending audio fit** — match audio to product
- **Creative fatigue** (3-7 ngày thay vì 14-21 như FB)

### ⏱️ Thời gian

**15-30 phút** mỗi lần optimize (recommend daily — TikTok fatigue nhanh)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Campaign chạy ≥ 24h (TikTok data stable sớm hơn FB)
- VTR drop > 20% so với baseline
- Có organic TikTok post 1k+ views → convert sang Spark Ad
- Muốn cross-platform: FB winner → adapt TikTok native
- Trending audio đang viral, muốn ride wave

❌ **KHÔNG dùng khi:**
- Pixel TikTok chưa setup (chạy `/agent-integration check` trước)
- Chưa có content native style — ad polish kiểu commercial sẽ flop
- Target audience > 45 tuổi (TikTok demographic skew young)

### 🚀 Step-by-step walkthrough

**Bước 1: Export CSV từ TikTok Ads Manager**

1. Vào TikTok Ads Manager → Campaign view
2. Columns: VTR, CPM, CTR, CPA, ROAS, Impressions, Clicks, Spend, 6s-views, Complete-rate
3. Date range: Last 3 days
4. Export → Copy CSV

**Bước 2: Paste vô command**

```
/agent-tiktok-ads optimize
[Paste CSV]
```

**Bước 3: Đọc output có TikTok-specific insights**

```
🎵 TIKTOK ADS OPTIMIZATION — 22/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💰 Total spend (3 ngày): 1.2M VND
📊 Total ROAS: 4.1x ✅
🎯 Avg VTR: 58% ✅ (benchmark > 50%)
👁️ Avg CPM: 45K ✅ (benchmark < 60K)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚀 SPARK ADS WINNING (2 ads)
✅ Spark Ad từ organic post @username
   - VTR: 72% | CTR: 1.4% | ROAS: 6.8x
   - Action: Scale 100K → 250K/ngày
   - Hint: Engagement organic vẫn growing → boost dual (paid + organic)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🛑 KILL (traditional ads)
❌ Polished commercial-style ad
   - VTR: 28% (way below benchmark)
   - User skip ở giây 2 — hook không stop scroll
   - Action: PAUSE → convert sang native style

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎵 TRENDING AUDIO ALERT
⚡ "Tell me you Speaking yếu" remix đang trend
   - Use cases: Hook-style content trong niche IELTS
   - Action: Brief creator quay variation dùng audio này
   - Window: 7-10 ngày trước trend cool down

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔄 CREATIVE FATIGUE WARNING
⚠️ Ad #1 chạy 5 ngày, VTR drop 35%
   - TikTok fatigue 5-7 ngày, anh chị đang ở cycle end
   - Action: Refresh creative TUẦN NÀY, không thì CPM tăng 50%
```

**Bước 4: Setup Spark Ad từ organic post**

```
/agent-tiktok-ads spark https://www.tiktok.com/@username/video/123456
```

Agent guide qua flow:
1. Get TikTok ID from creator
2. Authorize trong Ads Manager
3. Pick campaign objective (Conversions / Traffic)
4. Set budget + targeting

**Bước 5: Plan refresh cycle**

Schedule next creative refresh trong 5 ngày — không đợi VTR drop mới react.

### 💡 Real-world example

```
Anh chị: /agent-tiktok-ads creative-brief 5

🤖 Ads Agent: Em generate 5 TikTok-native ad briefs.
   Em cần context:
   1. Sản phẩm + giá?
   2. Có organic TikTok post 1k+ views không (Spark candidate)?
   3. Trending audio đang nghe gì trong niche?

Anh chị: 
   1. IELTS Speaking 7.0 — 1.49M
   2. Có 1 post 3.2k views với hook "Bạn không nói được vì..."
   3. "Tell me without telling me" remix

🤖 Ads Agent: 
   #1. SPARK ADAPT từ organic 3.2k views
   - Original hook đã proven → boost dual (paid + organic)
   - Add CTA caption burned-in: "Test FREE link bio"
   
   #2. TREND RIDE "Tell me without telling me"
   - 5 cảnh quick cuts (1.5s mỗi cảnh)
   - Cảnh 1: Học giáo trình dày
   - Cảnh 2: Viết essay tay đau
   - Cảnh 3: Im khi gặp Tây ở cafe
   - Hook out giây 5-6: "30 ngày fix Speaking"
   - Audio: Trending remix
   
   #3-5. [native POV / day-in-life / before-after]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Run polished commercial-style ad | VTR < 30%, CPM tăng vọt, ROAS thấp | Native phone-shot style — Quay trực tiếp bằng iPhone, không produce studio |
| Hook ở giây 3 (như FB) | Đã skip rồi, miss audience | Hook trong 1 GIÂY ĐẦU — first frame critical |
| Không có burned-in caption | 80% xem mute, miss message | Captions burned-in mandatory, font lớn, contrast cao |
| Để ad chạy 14 ngày như FB | Fatigue 5-7 ngày, last 7 ngày waste tiền | Schedule refresh max 7 ngày |
| Skip Spark Ads | Miss 2-3x ROAS opportunity | Always test Spark > traditional khi có organic 1k+ views |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| VTR thấp nhưng CTR cao | Hook tệ nhưng CTA work — refresh hook, keep body |
| VTR cao nhưng không convert | Hook hooks audience, nhưng product mismatch — check targeting + offer |
| Spark Ad authorization fail | Creator chưa enable Spark trong account settings — guide họ enable |
| Trending audio search không ra | Vào TikTok Creator Center → Trending → filter by VN region |

### 🎓 Pro tips

- **Hook test 5 hooks** trước khi commit full produce — `/agent-ad-creative hook-test 5` + run 24h test
- **Spark Ads beats traditional 70% time** — always check organic posts có 1k+ views trước khi produce traditional
- **Refresh creative cycle 5-7 ngày locked-in** — schedule reminder, không đợi drop mới react
- **VN benchmarks lock-in**: CPM <60K, VTR >50%, CTR >1%, CPA <250K
- **Trending audio window 7-10 ngày** — ride wave nhanh, miss timing = uneconomic

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-fb-ads`** | Compare cross-platform performance, allocate budget |
| **`/agent-ad-creative tiktok 5`** | Generate native variations |
| **`/agent-ad-creative cross-platform`** | Adapt FB winner sang TikTok format |
| **`/agent-clarity`** | Analyze TikTok traffic UX (often mobile-heavy) |
| **`/agent-weekly-review`** | Sunday review, plan next week creative pipeline |

### 📐 Workflow integration

```
TikTok Ads Daily Cycle (faster than FB):
  Day 1: Launch 3-5 variations
       ↓
  Day 2: /agent-tiktok-ads optimize (early signal)
       ↓
  Day 3-5: Scale winners, kill losers
       ↓
  Day 5-7: REFRESH CREATIVE (mandatory, fatigue limit)
       ↓
  /agent-ad-creative tiktok 3 (new variations)
       ↓
  Cycle restart Day 8
```
