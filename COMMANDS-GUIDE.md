# 📖 AI Agent Kit Pro — Master Commands Guide

> Tài liệu tổng hợp hướng dẫn chi tiết step-by-step cho các command (full **56 commands** · gõ `/agents` để xem menu đầy đủ 30 nhân viên AI).
>
> **Cách dùng**: Ctrl+F (hoặc Cmd+F) search theo tên command (vd: `/agent-research`) hoặc theo agent (vd: "Brand Agent").

---

## 🗺️ Nhanh: Index theo Agents (core 9 dưới đây — 21 nhân viên cao cấp xem `/agents` + `.claude/agents/`)

### 🎯 Offer Agent (Research + Đóng gói)
- [`/agent-research`](#research-md) — Market research + niche validation
- [`/agent-competitor`](#competitor-md) — Competitor analysis + gap finding
- [`/agent-offer`](#offer-md) — Offer packaging với value stack

### 🧲 Attraction Agent (Funnel + Content)
- [`/agent-funnel`](#funnel-md) — Funnel architecture design
- [`/agent-content`](#content-md) — Multi-platform content creation
- [`/agent-lead-magnet`](#lead-magnet-md) — Lead magnet builder

### 💎 Conversion Agent (Sales + Copy)
- [`/agent-sales-page`](#sales-page-md) — Sales page blueprint 17 sections
- [`/agent-copy`](#copy-md) — Copywriting 6 frameworks (PAR/Cascade/ARC...)
- [`/agent-objection`](#objection-md) — Objection handling

### 📦 Deliver Agent (Payment + Delivery)
- [`/agent-payment-setup`](#payment-setup-md) — SePay VietQR setup
- [`/agent-notification`](#notification-md) — Telegram bot notification
- [`/agent-deploy`](#deploy-md) — Vercel deployment
- [`/agent-landing-page`](#landing-page-md) — Deployable HTML landing page
- [`/agent-payment-embed`](#payment-embed-md) — Embed VietQR payment
- [`/agent-delivery`](#delivery-md) — Auto-delivery digital product

### 📊 Insights Agent (Analytics + Revenue)
- [`/agent-analytics`](#analytics-md) — Social media analytics
- [`/agent-revenue`](#revenue-md) — Revenue reporting
- [`/agent-optimize`](#optimize-md) — Performance optimization

### 🎨 Brand Agent PRO (Brand Identity)
- [`/agent-brand`](#brand-md) — Brand discovery + setup
- [`/agent-voice`](#voice-md) — Brand voice generation
- [`/agent-visual`](#visual-md) — Visual identity (palette + typography)
- [`/agent-brand-check`](#brand-check-md) — Brand audit

### 🚀 Ads Agent PRO (Paid Ads)
- [`/agent-ad-creative`](#ad-creative-md) — FB + TikTok ad creatives
- [`/agent-fb-ads`](#fb-ads-md) — Facebook Ads optimization
- [`/agent-tiktok-ads`](#tiktok-ads-md) — TikTok Ads optimization
- [`/agent-clarity`](#clarity-md) — Microsoft Clarity heatmap analysis
- [`/agent-weekly-review`](#weekly-optimize-md) — Weekly ads review

### 📡 Tracking Agent PRO (4 Pixels)
- [`/agent-tracking-codes`](#tracking-codes-md) — Install 4 pixels
- [`/agent-tracking-codes`](#tracking-deploy-md) — Safe deploy flow
- [`/agent-tracking-event`](#tracking-event-md) — Config funnel events
- [`/agent-integration`](#integration-md) — Sync 4 platforms + CAPI
- [`/agent-ga4`](#ga4-md) — GA4 advanced analysis
- [`/agent-tracking-audit`](#tracking-audit-md) — Quarterly tracking audit

### 👑 Orchestrator Agent MASTER (Multi-agent)
- [`/agent-daily-report`](#daily-report-md) — Daily automated report
- [`/agent-weekly-review`](#weekly-review-md) — Weekly review + plan
- [`/agent-anomaly-check`](#anomaly-check-md) — Anomaly investigation
- [`/agent-orchestrate`](#orchestrate-md) — Master agent routing

---

## 📚 Detailed Guides — All 37 Commands

---

<a id="ad-creative-md"></a>

## 📋 /agent-ad-creative

---
description: Generate ad creative variations based on winning patterns
argument-hint: [platform] [count]
---
Generate ad creative variations (hooks, copy, visual briefs) based on data-proven winning patterns.

<args>$ARGUMENTS</args>

## Actions
- `[platform] [count]` - Generate N variations for platform (FB / TikTok / IG)
- `from-winner [ad-id]` - Generate variations from an existing winning ad
- `hook-test [count]` - Generate ONLY hooks for fast A/B test (same body)
- `cross-platform [original]` - Adapt FB winner to TikTok or vice versa

## Process
1. Activate Ads Agent
2. Use Ads Creative Generator skill
3. Load winning patterns from FB/TikTok optimizer
4. Load brand voice + visual rules
5. Output: Multi-variation creative brief (ready to produce)

## Examples
- `/agent-ad-creative tiktok 5` — Generate 5 TikTok ad briefs
- `/agent-ad-creative facebook 3` — 3 FB ad variations
- `/agent-ad-creative hook-test 10` — 10 hooks only for fast test
- `/agent-ad-creative cross-platform "Ad #1 Pain Hook"` — Adapt FB winner to TikTok

## Tips
- Generate 5+ variations per concept — let data pick winner, not gut
- One variable per test: same hook + 5 visuals, OR same visual + 5 hooks (not both)
- Match angle to awareness: pain hooks for unaware, comparison for solution-aware
- Platform-native style > polished: TikTok wants phone-shot, FB tolerates more polish
- Read-aloud test: if hook awkward spoken, it won't work as voice-over
- Always include Vietnamese cultural reference (family, scaling, regional)

## ✅ Next Step

After building ad creatives:
1. **`/agent-fb-ads`** — Setup FB Ads campaign với creatives vừa build (5 variations)
2. **`/agent-tiktok-ads`** — Setup TikTok Ads campaign với creatives vừa build (3 variations)
3. **`/agent-integration`** — Verify Conversion API ready trước khi spend tiền

→ **Full workflow chain**: `/agent-content` → **`/agent-ad-creative`** → `/agent-fb-ads` → `/agent-tiktok-ads` → `/agent-clarity` → `/agent-weekly-review`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-ad-creative` giúp anh chị **generate 3-10 ad creative variations** (hooks, copy, visual briefs) dựa trên winning patterns đã proven — tránh "guess and hope", chạy data-driven test ngay từ ngày đầu.

Ads Agent sẽ produce:
- **Hook variations** (đa dạng angle: pain / desire / curiosity / comparison)
- **Body copy** (PAS, AIDA, hoặc framework match awareness level)
- **Visual brief** (shot list, props, captions burned-in)
- **CTA variations** (CTA mạnh, soft, urgency-based)
- **Adapt format** cho FB Feed / Reels / TikTok / IG Story

### ⏱️ Thời gian

**10-20 phút** generate, +30-60 phút produce visual sau

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Anh chị mới launch campaign, cần 5 variations để A/B test
- Có 1 winning ad → muốn refresh trước khi fatigue
- Cross-platform: FB winner → adapt TikTok
- Hook test fast (10 hooks cùng 1 body) trước khi commit production

❌ **KHÔNG dùng khi:**
- Chưa research target audience (chạy `/agent-research` + `/agent-competitor` trước)
- Chưa biết offer (chạy `/agent-offer` trước)
- Chưa setup pixel (chạy `/agent-integration` trước, không thì optimize được)

### 🚀 Step-by-step walkthrough

**Bước 1: Confirm anh chị đã có context**

Trước khi run, anh chị cần có sẵn:
- Tên sản phẩm + giá VND
- Target audience (age, gender, pain point)
- 1-2 winning angle từ research/agent-competitor

**Bước 2: Gõ command với platform + count**

```
/agent-ad-creative facebook 5
```

→ Agent sẽ ask:
- Sản phẩm gì? Giá bao nhiêu?
- Target audience cụ thể (vd: "Mom 28-40 có con 0-3 tuổi")
- Pain point #1 cần đánh mạnh?
- Có winning ad cũ không (paste link/agent-copy)?

**Bước 3: Agent generate 5 variations theo angle khác nhau**

Output format:
```
🎨 5 FB AD VARIATIONS — Khoá học Speaking IELTS 7.0
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

#1. PAIN HOOK (cho unaware audience)
Hook: "Mất 4 năm học IELTS, Speaking vẫn 5.5..."
Body: PAS framework — Problem → Agitate → Solution
CTA: "Tải lộ trình miễn phí"
Visual: Selfie + caption burned-in, phone-shot

#2. DESIRE HOOK (cho problem-aware)
Hook: "Speaking 7.0 trong 30 ngày — không học thuộc lòng"
...
```

**Bước 4: Pick 3 variations để produce visual**

Recommendation: Pick angles khác nhau, không pick 3 variations cùng angle.

**Bước 5: Hand-off cho video editor / designer**

Brief có đủ shot list + caption + duration để team produce.

**Bước 6: Launch test với equal budget**

5 variations × 100K/ngày × 3 ngày = 1.5M test budget → đủ data pick winner.

### 💡 Real-world example

**Input:**
```
/agent-ad-creative tiktok 3
```

**Conversation:**
```
Anh chị: /agent-ad-creative tiktok 3

🤖 Ads Agent: Em sẽ generate 3 TikTok ad briefs. Em cần 4 info:
   1. Sản phẩm + giá?
   2. Target audience (age + pain)?
   3. Có winning FB ad muốn adapt sang TikTok không?
   4. Trending audio đang nghe nhiều gì (nếu biết)?

Anh chị: 
   1. IELTS Speaking 7.0 — 1.49M
   2. Sinh viên năm 3-4, muốn job MNC, Speaking yếu
   3. Có — FB ad "Mất 4 năm học IELTS Speaking vẫn 5.5"
   4. Trend "Tell me without telling me"

🤖 Ads Agent: Perfect. Em adapt 3 variations:
   
   #1. TREND ADAPT — "Tell me you Speaking yếu without telling me"
   Hook (1 giây): Cảnh selfie với caption "Tell me you Speaking yếu..."
   Body: 5 cảnh quick cuts — học giáo trình, viết câu trả lời, im lặng khi gặp Tây...
   Hook out: "Anh chị có nhận ra mình không? 30 ngày fix"
   CTA: "Test trình độ FREE"
   
   #2. POV STORYTELLING — Pain story 60s
   ...
   
   #3. SPARK AD ADAPT từ FB Pain Hook
   ...
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Generate 1 variation rồi launch | Không A/B test được, không biết angle nào win | Min 3 variations, ideal 5 |
| 5 variations cùng 1 angle | Test variant nhỏ, miss insight lớn | Mix: 2 pain + 2 desire + 1 social proof |
| Hook quá dài (>3 giây trên TikTok) | VTR thấp, CPM cao | Hook ≤ 1 giây TikTok, ≤ 3 giây FB |
| Copy không phù hợp awareness level | CTR thấp, không convert | Match: unaware → pain, aware → solution comparison |
| Skip visual brief, chỉ lấy copy | Designer guess sai concept | Đọc visual brief kỹ + duyệt với designer trước produce |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Variations bị generic, không có Vietnamese cultural reference | Re-prompt: "Add reference về scaling family, BBT, Tết, mùa thi đại học" |
| Hook không phù hợp platform | Specify rõ: "Hook for TikTok (1 giây, native)" hoặc "Hook for FB Feed (cho phép 3 giây)" |
| Output chỉ có hooks, không có body | Re-run: "Full ad brief, including hook + body + CTA + visual" |
| Cross-platform adapt không tự nhiên | Provide context: "Original FB ad target unaware, TikTok cần native vibe" |

### 🎓 Pro tips

- **Generate 10 hooks** trong 1 lần (`/agent-ad-creative hook-test 10`) → A/B test hooks 3 ngày → pick top 2 → produce full ad
- **Read-aloud test** mọi hook — nếu đọc lên awkward, không work khi làm voiceover
- **Always include Vietnamese cultural ref** (Tết, gia đình, scaling, regional) — beats generic hook 2-3x CTR
- **Save winning hooks vào "Hook Bank"** — reuse vô 3-5 campaigns tiếp với product khác
- **Refresh creative trước khi fatigue** — FB fatigue 14-21 ngày, TikTok 3-7 ngày → schedule refresh cycle

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-fb-ads`** | Sau khi có 5 creatives → setup FB campaign A/B test |
| **`/agent-tiktok-ads`** | Sau khi có TikTok native variations → launch Spark Ads |
| **`/agent-integration`** | Trước khi launch — verify pixel + Conversion API ready |
| **`/agent-copy`** | Nếu cần rewrite body copy bằng framework cụ thể (PAS, AIDA, BAB) |

### 📐 Workflow integration

```
Ads Sprint Day 1-2:
  /agent-content [content cũ]  ← reference winning organic content
       ↓
  /agent-ad-creative [platform] [count]  ← anh chị đang ở đây
       ↓
  /agent-integration check (verify pixel)
       ↓
  /agent-fb-ads optimize (launch test)
       ↓
  /agent-tiktok-ads optimize (parallel test)
       ↓
  /agent-clarity (after 3 ngày test data)
       ↓
  /agent-weekly-review (scale winner)
```

---

<a id="analytics-md"></a>

## 📋 /agent-analytics

---
description: Analyze social media performance
argument-hint: [platform]
---
Analyze social media insights and performance.

<args>$ARGUMENTS</args>

## Platforms
- `facebook` / `fb` - Facebook Page insights
- `instagram` / `ig` - Instagram insights
- `tiktok` - TikTok analytics
- `youtube` / `yt` - YouTube Studio analytics
- `all` - Cross-platform summary

## Input Methods

### Option 1: Manual (paste data)
Paste your platform insights data when prompted. Agent will analyze:
- Reach, impressions, engagement rate
- Top/bottom performing content
- Audience growth trends
- Week-over-week comparison

### Option 2: Auto-scrape (requires Apify MCP)
Provide profile URL — agent scrapes data automatically:
- Facebook: `apify/facebook-posts-scraper`
- Instagram: `apify/instagram-post-scraper` + `apify/instagram-reel-scraper`
- YouTube: `streamers/youtube-scraper`
- TikTok: `clockworks/free-tiktok-scraper`

## Process
1. Activate Insights Agent
2. Collect data (manual paste OR Apify MCP scrape)
3. Use Social Analytics skill + KPI framework
4. Output: Performance report + recommendations

## Examples
- `/agent-analytics fb` — Analyze Facebook Page insights (paste data or provide URL)
- `/agent-analytics ig https://instagram.com/mybrand` — Auto-scrape Instagram via Apify
- `/agent-analytics all` — Cross-platform summary comparing FB, IG, TikTok, YouTube
- `/agent-analytics tiktok https://tiktok.com/@mybrand` — Scrape + analyze TikTok profile

## Tips
- If Apify MCP is configured, just provide the profile URL — no manual paste needed
- Focus on engagement rate over follower count; engaged small audiences convert better
- Review weekly to spot trends, optimize monthly to make meaningful changes

## ✅ Next Step

After running analytics:
1. **`/agent-revenue [period]`** — Cross-reference analytics với revenue để xem channel nào convert
2. **`/agent-optimize [area]`** — Tìm bottleneck cụ thể cần fix dựa trên insights
3. **`/agent-clarity insights`** — Deep-dive heatmap để hiểu user behavior

→ **Full workflow chain**: **`/agent-analytics`** → `/agent-revenue` → `/agent-optimize` → `/agent-weekly-review` → `/agent-fb-ads optimize`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-analytics` giúp anh chị **analyze social media performance** trên FB / IG / TikTok / YouTube — hiểu content nào work, content nào fail, để tối ưu strategy tuần sau.

Insights Agent sẽ analyze:
- **Reach, impressions, engagement rate** từng platform
- **Top 5 best performing posts** + **Bottom 5 worst**
- **Audience growth trends** (week-over-week, month-over-month)
- **Best posting time + content format** cho audience của anh chị
- **Cross-platform comparison** (platform nào convert tốt nhất)

### ⏱️ Thời gian

**15-30 phút** mỗi lần phân tích (manual paste) hoặc **5 phút** nếu dùng Apify MCP auto-scrape

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Weekly review (mỗi thứ 2) — check tuần qua content nào win
- Sau khi launch campaign — đánh giá performance vs target
- Trước khi planning content tháng mới — học pattern thắng
- Khi reach/engagement giảm bất thường — find root cause

❌ **KHÔNG dùng khi:**
- Chỉ mới có <100 followers (data quá ít để có insight)
- Chỉ chạy ads, không có organic content (dùng `/agent-fb-ads optimize` thay vào)

### 🚀 Step-by-step walkthrough

**Bước 1: Chọn platform**

```
/agent-analytics fb
```

→ Hoặc multi-platform:
```
/agent-analytics all
```

**Bước 2: Provide data**

**Option A - Manual paste:**
→ Vào Meta Business Suite → Insights → Export CSV → paste vào chat
→ Agent parse + analyze

**Option B - Auto-scrape (cần Apify MCP):**
```
/agent-analytics ig https://instagram.com/mybrand
```
→ Agent gọi Apify scraper → fetch posts 30 ngày gần nhất → analyze auto

**Bước 3: Agent ask context**

> 🤖 Insights Agent: Em đã pull 28 posts. Để phân tích sâu hơn:
> 1. Goal của anh chị là gì? (Awareness / Engagement / Leads / Sales)
> 2. Target audience? (Age, gender, interest)
> 3. Đang chạy ads song song không?
> 4. Niche content? (Education / Entertainment / Mix)

**Bước 4: Agent run analysis**

Output format:
```
📊 ANALYTICS REPORT: Instagram @mybrand (30 ngày)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📈 OVERVIEW:
- Total reach: 145,000 (+18% WoW)
- Engagement rate: 4.2% (above 3% avg)
- Follower growth: +1,250

🏆 TOP 3 POSTS:
1. "5 lỗi IELTS Speaking" - Reach 28K, ER 8.1%
2. "Trước/sau 30 ngày" - Reach 22K, ER 7.3%
3. "Workout học từ vựng" - Reach 18K, ER 6.8%

📉 BOTTOM 3 POSTS:
1. "Chúc mừng sinh nhật" - Reach 2K, ER 1.1%
2. "Quote inspiration" - Reach 3K, ER 1.5%
3. "Behind the scenes" - Reach 3.5K, ER 1.8%

💡 INSIGHTS:
- Tactical/before-after content win (avg ER 7.4%)
- Inspiration/quote content fail (avg ER 1.5%)
- Best time post: 19h-21h thứ 3-5

🎯 RECOMMENDATIONS:
1. Tăng tactical content lên 70% mix
2. Cut quote/inspiration posts
3. Schedule chính tại 20h thứ 3-5
```

**Bước 5: Action**

→ Apply recommendations vào content calendar tuần tới.

### 💡 Real-world example

**Input:**
```
/agent-analytics tiktok https://tiktok.com/@mybrand
```

**Conversation flow:**
```
Anh chị: /agent-analytics tiktok https://tiktok.com/@mybrand

🤖 Insights Agent: Em scrape TikTok @mybrand qua Apify. 
   [30s scrape]
   
   Đã pull 45 videos 30 ngày. Em hỏi:
   1. Goal? (Awareness/Sales)
   2. Niche?
   3. Đang chạy TikTok Ads chưa?

Anh chị: Sales (course IELTS), education niche, không ads

🤖 Insights Agent: 
   📊 TIKTOK ANALYSIS @mybrand
   
   - Total views: 850K (+45% MoM)
   - Avg ER: 6.8%
   - Best video: 320K views "IELTS hack"
   
   🏆 TOP PATTERN:
   - Videos <30s win (avg 45K views)
   - "Hack/Tip" hook outperform "Story" 3x
   - Caption với "Lưu lại" CTA boost share 2x
   
   ⚠️ CẢNH BÁO:
   - 3 video liên tiếp dùng cùng audio → bị ghost
   - Hashtag #fyp đã saturated → switch niche tags
   
   → Plan tuần tới: 5 video hack <30s, 2 audio mới mỗi tuần.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Chỉ nhìn reach, bỏ qua engagement | Reach cao nhưng không convert → vẫn fail | Engagement rate quan trọng hơn reach |
| So sánh week-over-week mà bỏ qua mùa | "Giảm" có thể do Tết/hè, không phải content lỗi | Compare year-over-year với cùng tuần năm trước |
| Bỏ qua bottom posts | Mất bài học "đừng làm gì" | Phân tích bottom 5 để cut loại nội dung không work |
| Analyze 1 lần xong quên action | Insight chỉ có giá trị khi apply | Convert insights → 3 action items cụ thể tuần tới |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Apify scrape fail | Profile có thể private → switch sang manual paste |
| Data quá ít (<10 posts) | Pull 90 ngày thay vì 30 để có sample size lớn hơn |
| Engagement rate <1% | Audience cũ không match niche → cần re-target hoặc rebrand |
| Không có "best time" pattern | Posting time hiện tại quá scatter — set lịch cố định 2-3 slot/tuần để có data |

### 🎓 Pro tips

- **Run weekly mỗi sáng thứ 2** — habit consistent → spot trend sớm
- **Cross-reference với revenue** (`/agent-revenue`) — channel reach cao nhưng revenue thấp = đang đầu tư sai
- **Save report vào Notion** — track progression 6-12 tháng
- **Setup Apify MCP** ngay từ đầu — auto-scrape mỗi tuần, save 80% time
- **Benchmark với competitor** — chạy `/agent-competitor` xong analytics đối thủ → so sánh ER

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-revenue`** | Cross-check analytics vs revenue để biết channel convert |
| **`/agent-optimize`** | Tìm bottleneck cụ thể cần fix dựa trên insights |
| **`/agent-clarity insights`** | Deep-dive heatmap nếu có Microsoft Clarity setup |
| **`/agent-content`** | Plan content tuần tới dựa trên top performing pattern |

### 📐 Workflow integration

```
Weekly Review (Mỗi thứ 2):
  /agent-analytics  ← anh chị đang ở đây
       ↓
  /agent-revenue (cross-ref)
       ↓
  /agent-optimize (find bottleneck)
       ↓
  /agent-weekly-review (plan tuần)
       ↓
  /agent-content (build content theo insight)
       ↓
  [Monday morning ritual - 1h]
```

---

<a id="anomaly-check-md"></a>

## 📋 /agent-anomaly-check

---
description: Emergency anomaly investigation — diagnose root cause, propose fix, notify
argument-hint: [optional: metric or scope]
---
Investigate anomalies (sales drop, traffic spike, cost surge). Systematic diagnosis + fix.

<args>$ARGUMENTS</args>

## Actions
- `[no args]` — Auto-detect + investigate any active anomaly
- `[metric]` — Investigate specific metric (e.g., "anomaly-check revenue")
- `sales-drop` — Sales dropped, find why
- `traffic-drop` — Traffic dropped
- `cpa-spike` — CPA spiked
- `conversion-drop` — CR dropped
- `quality-drop` — Engagement / bot rate degraded
- `site-broken` — Site issue

## Process
1. Activate Orchestrator Agent
2. Use `anomaly-response` skill
3. SCOPE phase: define exactly what's wrong (5 min)
4. HYPOTHESIZE phase: list likely causes ordered by likelihood (5 min)
5. INVESTIGATE phase: verify each hypothesis using specialist agents
6. ROOT CAUSE phase: pinpoint specific issue
7. FIX phase: apply solution (auto if obvious + pre-approved, else propose)
8. VERIFY phase: confirm metric recovered
9. POST-MORTEM phase: document for prevention
10. Notify via Telegram + save report

## Examples
- `/agent-anomaly-check` — Auto-detect + investigate
- `/agent-anomaly-check sales-drop` — Investigate revenue drop specifically
- `/agent-anomaly-check cpa-spike` — Find why CPA jumped
- `/agent-anomaly-check site-broken` — Vercel / Apps Script issue

## Auto-trigger
Anomaly Response can auto-trigger when:
- KPI deviates > 50% from baseline
- Multiple alarms simultaneously
- Critical threshold breached

## Tips
- Severity matters: Critical (revenue NOW) vs High (today) vs Medium (this week)
- Auto-fix only for OBVIOUS issues (rollback, resume, restore)
- Always verify fix worked (no false recoveries)
- Post-mortem helps prevent recurrence
- Document timeline for accuracy

## ✅ Next Step

After anomaly investigation:
1. **`/agent-optimize [area]`** — Fix root cause của anomaly (sales page / ads / tracking)
2. **`/agent-daily-report`** — Re-run report sau khi fix để verify resolved
3. **`/agent-orchestrate`** — Escalate complex anomalies cần multi-agent workflow

→ **Full workflow chain**: `/agent-daily-report` → **`/agent-anomaly-check`** → `/agent-optimize` → `/agent-daily-report` (verify) → `/agent-weekly-review`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-anomaly-check` là **emergency response** của anh chị khi metric quan trọng deviation bất thường — CTR drop, CPA spike, conversion missing, traffic crash. Agent diagnose root cause, propose fix, verify recovery.

Orchestrator Agent dùng framework 7 phases:
1. **SCOPE** — Define chính xác cái gì wrong
2. **HYPOTHESIZE** — List nguyên nhân khả thi (ordered by likelihood)
3. **INVESTIGATE** — Verify từng hypothesis qua specialist agents
4. **ROOT CAUSE** — Pinpoint vấn đề cụ thể
5. **FIX** — Auto-apply (nếu obvious) hoặc propose
6. **VERIFY** — Confirm metric đã recover
7. **POST-MORTEM** — Document để prevent recurrence

### ⏱️ Thời gian

**10-30 phút** (depending on severity)
- Critical (revenue NOW): 10 phút auto-fix
- High (today): 20 phút investigate + fix
- Medium (this week): 30 phút deep dive

### 📋 Khi nào dùng

✅ **Dùng khi:**
- `/agent-daily-report` show anomaly section có alarm
- Revenue drop > 30% so với hôm trước
- CPA spike > 50% so với baseline
- CTR/CR sụt đột ngột
- Site bị down hoặc payment fail
- Multiple alarms cùng lúc

❌ **KHÔNG dùng khi:**
- Single-day fluctuation normal (< 20% deviation — đợi 2 ngày confirm trend)
- Planned change (anh chị vừa launch creative mới — đợi 48h learning phase)
- Holiday/weekend natural drop

### 🚀 Step-by-step walkthrough

**Bước 1: Trigger investigation theo scope cụ thể**

Auto-detect mọi anomaly active:
```
/agent-anomaly-check
```

Hoặc target metric cụ thể:
```
/agent-anomaly-check sales-drop      # Revenue giảm
/agent-anomaly-check traffic-drop    # Traffic giảm
/agent-anomaly-check cpa-spike       # CPA tăng
/agent-anomaly-check conversion-drop # CR giảm
/agent-anomaly-check site-broken     # Site issue
```

**Bước 2: SCOPE phase (5 phút) — agent ask anh chị qualify**

```
🤖 Orchestrator: Em detected revenue drop 35% hôm qua. Em hỏi nhanh:

1. Drop bắt đầu lúc nào? (đột ngột hay từ từ?)
2. Channel nào ảnh hưởng nhất? (FB / TikTok / Organic?)
3. Có change gì gần đây không? (creative, landing, price, ad set?)
4. Severity: Critical (cần fix NOW) / High (today) / Medium (this week)?
```

**Bước 3: HYPOTHESIZE phase (5 phút) — agent list nguyên nhân**

```
🤖 Orchestrator: Em list 5 hypothesis theo thứ tự likelihood:

1. [70%] FB Ad fatigue — creative chạy 14+ ngày, CTR drop
2. [60%] Landing page broken — Clarity dead-click rate ▲ 40%
3. [40%] Pixel tracking lost — GA4 events mismatch với FB
4. [30%] Audience saturation — frequency > 4.5
5. [20%] Competitor launch — Maya/NCT vừa drop giá

→ Em investigate hypothesis #1 + #2 trước (likelihood cao nhất).
```

**Bước 4: INVESTIGATE phase (10 phút) — agent verify từng cái**

Agent dùng specialist agents để check:
- FB Ads Agent → verify CTR/frequency/creative fatigue
- Funnel Agent → verify landing page load + Clarity heatmap
- Tracking Agent → verify Pixel + GA4 events firing

**Bước 5: ROOT CAUSE + FIX phase**

```
🤖 Orchestrator: ✅ ROOT CAUSE confirmed:

Hypothesis #2 win: Landing page broken
- Clarity dead-click rate ▲ 40% trên CTA "Mua ngay"
- Sepay payment iframe load fail trên mobile Chrome
- Issue bắt đầu sau khi anh chị update landing 18/05

🔧 FIX (auto-apply nếu approve):
1. Rollback landing về version cũ (16/05)
2. Re-deploy qua Vercel
3. Test SePay flow manual

Approve auto-fix? [yes/no]
```

**Bước 6: VERIFY phase (sau 30 phút)**

Agent re-check metric sau 30 phút:
```
🤖 Orchestrator: ✅ VERIFY passed:
- Landing rollback successful
- SePay test order completed (200 OK)
- Clarity dead-click rate dropped to baseline
- 3 orders đã processed trong 20 phút sau fix

🎯 Anomaly RESOLVED. Revenue đang recover.
```

**Bước 7: POST-MORTEM (5 phút)**

Agent generate document:
```
📝 POST-MORTEM — Revenue Drop 21/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━━
Timeline: 18/05 update landing → 19/05 revenue drop start → 21/05 detect
Root cause: SePay iframe broken trên mobile Chrome (CSP header issue)
Fix: Rollback v3 → v2 + add Chrome mobile to test checklist
Prevention: Add automated SePay flow test trước mỗi deploy
```

### 💡 Real-world example

**Input:**
```
/agent-anomaly-check cpa-spike
```

**Conversation flow:**
```
🤖 Orchestrator: CPA spike confirmed: 165K → 380K (▲ 130%).

SCOPE: Bắt đầu 19/05, ảnh hưởng FB Ads (TikTok normal).
HYPOTHESIZE: 
  #1 [80%] Audience overlap (3 ad sets target cùng LAL)
  #2 [50%] Creative fatigue (winning ad chạy 21 ngày)

INVESTIGATE:
  ✅ Audience overlap = 67% (FB show overlap > 30% là cao)
  ✅ Winning ad frequency = 5.2 (saturation)

ROOT CAUSE: Audience overlap → ads tự bid against nhau
FIX: Merge 3 ad sets → 1 CBO campaign + refresh creative

Approve? [yes/no]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Panic + change 5 thứ cùng lúc | Không biết cái nào fix được, agent không learn được | LUÔN follow framework: 1 hypothesis → 1 fix → verify |
| Skip SCOPE phase, đoán nguyên nhân | Fix sai chỗ, vấn đề tái diễn | Bắt buộc qualify 4 câu trước khi hypothesize |
| Auto-fix khi chưa hiểu rõ | Rollback nhầm, mất data ngày trước đó | Auto-fix CHỈ cho obvious issues (rollback, restart) |
| Không VERIFY sau fix | False recovery — metric tưởng recover nhưng vẫn drop | Re-check sau 30 phút minimum |
| Skip POST-MORTEM | Lỗi tái diễn 2-3 tuần sau | Document EVERY anomaly, build playbook |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Agent không detect được anomaly | Lower threshold: `/agent-anomaly-check setup --threshold 30%` |
| Multiple anomalies cùng lúc, không biết priority | Reply Critical vs High vs Medium — agent prioritize Critical trước |
| Root cause confidence < 50% | Agent sẽ propose A/B test thay vì fix vội — đợi data |
| Fix không recover metric | Re-run với hypothesis tiếp theo: `/agent-anomaly-check --next-hypothesis` |
| Post-mortem quá general | Add detail: `/agent-anomaly-check --post-mortem detailed` |

### 🎓 Pro tips

- **Severity matters** — Critical = revenue NOW, fix ngay không qualify nhiều; Medium = qualify kỹ
- **Don't auto-fix everything** — Save auto-fix cho 3 cases: rollback, restart service, restore config
- **Document timeline chính xác** — When started / detected / fixed — post-mortem mới valuable
- **Build anomaly playbook** sau 5-10 cases — common patterns trong business của anh chị
- **Pre-set auto-rules** sau 2 tháng — agent tự fix recurring issues (vd: ad fatigue → auto refresh)

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-optimize [area]`** | Fix root cause của anomaly (sales page / ads / tracking) |
| **`/agent-daily-report`** | Re-run report sau khi fix để verify resolved |
| **`/agent-orchestrate`** | Escalate complex anomalies cần multi-agent workflow |
| **`/agent-weekly-review`** | Add anomaly vào weekly summary để track pattern |
| **`/agent-fb-ads diagnose`** | Nếu anomaly là FB Ads-specific |

### 📐 Workflow integration

```
Anomaly Response Flow:
  /agent-daily-report → detect anomaly
       ↓
  /agent-anomaly-check [scope]  ← anh chị đang ở đây
       ↓
  SCOPE → HYPOTHESIZE → INVESTIGATE
       ↓
  ROOT CAUSE confirmed
       ↓
  [Auto-fix obvious?] ──Yes──→ Apply fix
       ↓ No                         ↓
  /agent-optimize [area]            VERIFY (sau 30 phút)
       ↓                            ↓
  Manual fix execute       Metric recovered?
       ↓                       ↓ Yes      ↓ No
  VERIFY  ←────────────────────┘     /agent-anomaly-check --next-hypothesis
       ↓
  POST-MORTEM document
       ↓
  /agent-daily-report (resume normal ops)
```

---

<a id="brand-check-md"></a>

## 📋 /agent-brand-check

---
description: QA check existing content against brand guideline
argument-hint: [content or url]
---
Check if content matches established brand guideline — voice, visual, message, channel.

<args>$ARGUMENTS</args>

## Actions
- `[content]` - Quick check (30 seconds) — top 3 issues + rewrite suggestion
- `full [content]` - Full audit (5 min) — all 4 axes scored + detailed rewrite
- `sweep [folder]` - Audit batch of content (10-50 pieces) — identify drift patterns

## Process
1. Activate Brand Agent
2. Use Content-Brand Sync skill
3. Load brand guideline (single source of truth)
4. Check content on 4 axes: voice, visual, message, channel
5. Output: Score 1-10 + issues + rewrite

## Examples
- `/agent-brand-check "Bài FB post here..."` — Quick check on a post
- `/agent-brand-check full "[sales page copy]"` — Full audit before publishing
- `/agent-brand-check sweep last-30-days` — Audit recent content for drift patterns

## Tips
- Run BEFORE publishing — easier to fix in draft than post-launch
- Score 7+ = ship-ready, 5-6 = needs edits, <5 = rewrite
- Look for systemic drift — if 30%+ content drifts, brand guideline may need update
- Don't just flag — always provide rewrite suggestion

## ✅ Next Step

After brand audit:
1. **`/agent-content`** — Tạo content đợt mới đã apply brand đúng
2. **`/agent-copy`** — Re-write sections bị flag drift
3. **`/agent-voice`** — Refine brand voice guide nếu phát hiện systematic drift

→ **Full workflow chain**: `/agent-brand` → `/agent-voice` → `/agent-visual` → **`/agent-brand-check`** → `/agent-content` → `/agent-sales-page`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-brand-check` là **QA tool** giúp anh chị audit content trước khi publish — đảm bảo mọi piece content match brand guideline trên 4 axes: **voice, visual, message, channel**.

Brand Agent sẽ score 1-10 + identify issues + provide rewrite.

3 modes:
- **Quick check** (30s): Top 3 issues + 1 rewrite — dùng cho daily content
- **Full audit** (5 min): All 4 axes scored + detailed rewrite — dùng cho sales page launch
- **Sweep** (10 min for 10-50 pieces): Identify drift PATTERN — dùng quarterly review

Khác `/agent-voice audit` (chỉ check voice) — `/agent-brand-check` covers 4 axes (voice + visual + message + channel).

### ⏱️ Thời gian

- **Quick check**: 30 giây
- **Full audit**: 5 phút
- **Sweep batch**: 10-15 phút cho 10-50 pieces

### 📋 Khi nào dùng

✅ **Dùng khi:**
- BEFORE publish — quick check 30s mỗi post
- Sales page launch — full audit
- Quarterly brand review — sweep last 30/90 days
- Team member viết content — verify match brand
- Notice brand drift — sweep để identify pattern

❌ **KHÔNG dùng khi:**
- Chưa có brand guideline (chạy `/agent-brand full` trước)
- Chỉ check 1 yếu tố cụ thể (dùng `/agent-voice audit` hoặc `/agent-visual` thay)
- Cần generate content mới (dùng `/agent-content` hoặc `/agent-copy` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Verify brand guideline đã có**

Pre-requisite: chạy `/agent-brand full` xong → có brand guideline document với:
- Voice: tone + do's/don'ts
- Visual: palette + typography
- Message: positioning + values
- Channel: per-platform adjustments

**Bước 2: Pick mode**

| Tình huống | Mode |
|-----------|------|
| Sắp publish 1 FB post | `/agent-brand-check "[paste post]"` (quick) |
| Sales page sắp launch | `/agent-brand-check full "[paste copy]"` |
| Quarterly review 30-90 ngày content | `/agent-brand-check sweep last-30-days` |

**Bước 3: Run command với content**

```
/agent-brand-check "Anh chị ơi! BÙNG NỔ! Khoá học HOT nhất 2026 đây! 
              Đăng ký ngay 🔥🔥🔥💯💯⭐⭐ — giảm SỐC 90%!"
```

**Bước 4: Agent score + identify issues**

Output (quick mode):
```
🔍 BRAND CHECK — QUICK
━━━━━━━━━━━━━━━━━━━━━━

📊 Score: 3/10 (Major drift — needs rewrite)

❌ TOP 3 ISSUES:

1. VOICE DRIFT: 4 hype words violate "no hype" rule
   - "BÙNG NỔ", "HOT", "SỐC", "💯"
   → Brand voice: confident + data-backed, không hype

2. EMOJI SPAM: 5 emoji exceed "max 2 per post" rule
   - 🔥🔥🔥💯💯⭐⭐
   → Reduce to 1-2 functional emoji

3. CLAIM WITHOUT EVIDENCE: "HOT nhất 2026"
   - Generic superlative, no proof
   → Brand rule: claim must have data

🔄 REWRITE:
"Anh chị — em mở batch tháng 5, 10 slots.
Mentee tháng 4 thu trung bình 28M.
Slot batch trong comment 👇"

📊 Score after rewrite: 8/10 ✓
```

**Bước 5: Apply rewrite + verify**

Copy rewrite version → publish.

### 💡 Real-world example

**Full audit input:**
```
/agent-brand-check full "[paste sales page copy 2000 chữ]"
```

**Output:**
```
🔍 BRAND CHECK — FULL AUDIT
━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 OVERALL SCORE: 6.5/10 (Needs edits before launch)

━━━ AXIS 1: VOICE (Score 6/10) ━━━
✅ Confident tone ✓
✅ Specific numbers (8 instances) ✓
❌ Section 3 (Problem): 2 hype words "BÙNG NỔ"
❌ Section 5 (Offer): "tốt nhất thị trường" — claim without evidence
🔄 Section 3 rewrite: [provided]
🔄 Section 5 rewrite: [provided]

━━━ AXIS 2: VISUAL (Score 8/10) ━━━
✅ Palette hex match brand guideline ✓
✅ Typography Manrope + Be Vietnam Pro ✓
❌ Hero section: yellow text on white bg — fail WCAG
🔄 Fix: change yellow to brand black

━━━ AXIS 3: MESSAGE (Score 6/10) ━━━
✅ Positioning clear (Sage archetype) ✓
❌ Tagline drift: copy mentions "khám phá" (Explorer archetype) 
   thay vì "framework" (Sage)
🔄 Replace 3 instances of "khám phá" → "framework"

━━━ AXIS 4: CHANNEL (Score 7/10) ━━━
✅ Long-form appropriate cho sales page ✓
❌ FB-style "P/S" trên sales page — không phù hợp
🔄 Remove 2 instances "P/S"

📋 ACTION ITEMS BEFORE LAUNCH:
[ ] Rewrite section 3 (provided)
[ ] Rewrite section 5 (provided)
[ ] Fix hero yellow contrast
[ ] Replace 3 "khám phá" → "framework"
[ ] Remove 2 "P/S"

📊 Estimated score after fixes: 8.5/10 ✓ Ship-ready
```

**Sweep mode example:**
```
/agent-brand-check sweep last-30-days
```

**Output:**
```
🔍 BRAND DRIFT SWEEP — LAST 30 DAYS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Analyzed: 32 posts (FB 18 + IG 8 + LinkedIn 6)

📊 OVERALL DRIFT: 38% (HIGH — needs intervention)

🔥 TOP DRIFT PATTERNS:

1. HYPE WORDS (15/32 posts — 47%)
   Most frequent: "BÙNG NỔ", "HOT", "SỐC"
   → Action: Refresher với team, audit weekly

2. EMOJI SPAM (10/32 — 31%)
   Avg emoji per post: 4.2 (rule: max 2)
   → Action: Update content template, limit auto-add

3. CLAIM WITHOUT EVIDENCE (8/32 — 25%)
   Examples: "tốt nhất", "số 1", "chuyên gia hàng đầu"
   → Action: Train team replace claim → specific number

4. CHANNEL MISMATCH (6/32 — 19%)
   LinkedIn posts dùng "P/S" + emoji moderate (FB style)
   → Action: Channel-specific template trong Notion

💡 RECOMMENDATION:
- Voice guide may need REFINEMENT (drift consistent với patterns)
- Mandatory `/agent-brand-check` BEFORE publish (block direct publish)
- Quarterly team training session on voice
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Chỉ check 1 post → conclude drift toàn bộ | Sample size quá nhỏ, judgement sai | Sweep minimum 10+ posts để identify pattern |
| Skip `/agent-brand-check` trước publish | Drift accumulate, audit dump sau 30 ngày | Mandatory: quick check 30s trước MỌI publish |
| Không apply rewrite được agent suggest | Audit useless, content vẫn drift | Apply rewrite + re-audit để confirm fix |
| Sweep mà không identify ACTION ITEMS | Insights không actionable | Sweep luôn end với "Top 3 actions to fix" |
| Score 7+ mà không ship | Perfectionism delay launch | Ship-ready threshold: 7/10. <5 = rewrite, 5-6 = edits, 7+ = ship |
| Drift = blame team, không refine voice guide | Recurring drift | Nếu drift >30% consistent → voice guide có thể quá strict/vague, refine |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Score luôn <5 mặc dù content "đúng feel" | Voice guide có thể quá strict — refine `/agent-brand voice` với less rigid do's/don'ts |
| Sweep output không actionable | Re-run với specific scope: "last 30 days FB only" thay vì "all content" |
| Audit conflicts với gut feel | Brand guideline có thể outdated — refresh `/agent-brand full` nếu >6 tháng |
| Team không follow audit recommendations | Embed audit step vào workflow (Notion template + mandatory checkbox trước publish) |

### 🎓 Pro tips

- **Quick check trước MỌI publish** — 30s spent saves 30 min apologizing for off-brand post
- **Sweep quarterly** — every 3 months audit last 90 days, identify drift pattern
- **Voice guide evolution** — nếu drift >30% consistent, có thể guide cần refine (audience evolved)
- **Team workflow integration** — embed `/agent-brand-check` mandatory bước trong Notion publish template
- **Ship-ready threshold**: 7/10 = ship, đừng wait perfect 10/10 (paralysis)
- **Save drift patterns** — top 3 drift mỗi quarter → train team specific

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-brand full`** | Pre-requisite — setup brand guideline trước |
| **`/agent-voice audit`** | Chỉ check voice axis (subset of `/agent-brand-check`) |
| **`/agent-content`** | Tạo content batch mới đã apply learnings từ audit |
| **`/agent-copy`** | Re-write sections bị flag drift |
| **`/agent-voice`** | Refine brand voice guide nếu systematic drift |

### 📐 Workflow integration

```
Brand QA Pipeline:
  /agent-brand full      (setup - 1 lần)
       ↓
  Content creation (/agent-content, /agent-copy, /agent-sales-page)
       ↓
  /agent-brand-check "[content]"    ← anh chị đang ở đây (per piece)
       ↓
  Apply rewrite if score <7
       ↓
  Publish
       ↓
  /agent-brand-check sweep (quarterly review)
       ↓
  Refine /agent-brand voice if drift >30%
```

---

<a id="brand-md"></a>

## 📋 /agent-brand

---
description: Build brand guideline — DNA, visual identity, voice — for your business
argument-hint: [step or full]
---
Build complete brand guideline for your business or run a specific step.

<args>$ARGUMENTS</args>

## Actions
- `full` - End-to-end brand build (discovery + visual + voice + sync)
- `discovery` - Phase 1: extract brand DNA only
- `visual` - Phase 2: visual identity only (needs discovery done)
- `voice` - Phase 3: brand voice only (needs discovery done)

## Process
1. Activate Brand Agent
2. Use Brand Discovery, Visual Identity, Brand Voice, Content-Brand Sync skills as needed
3. Output: Complete brand guideline document
4. Update other agents' context with brand rules

## Examples
- `/agent-brand full` — Complete brand build from zero in 1 session (60-90 min)
- `/agent-brand discovery` — Just extract brand DNA (15 min) — start here if new brand
- `/agent-brand visual` — Color palette + typography + logo direction (30 min)
- `/agent-brand voice` — Tone, vocabulary, channel-specific voice (30 min)

## Tips
- Run `discovery` FIRST — without brand DNA, visual/agent-voice work is guesswork
- Be specific in answers — "innovative + modern" mean nothing, "irreverent + data-obsessed" is usable
- Pick ONE archetype primary (max 2) — multi-archetype = confused brand
- After complete build, run `/agent-brand-check` regularly to prevent drift

## ✅ Next Step

After setting up brand:
1. **`/agent-voice [channel]`** — Define tone + vocabulary per platform (FB/IG/LinkedIn)
2. **`/agent-visual palette`** — Build color palette + typography từ brand DNA
3. **`/agent-brand-check`** — Audit existing content có match brand không

→ **Full workflow chain**: **`/agent-brand`** → `/agent-voice` → `/agent-visual` → `/agent-brand-check` → `/agent-content` → `/agent-sales-page`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-brand` giúp anh chị **build brand guideline foundational** — DNA, visual identity, voice — trước khi viết bất cứ content/agent-copy nào.

Brand Agent sẽ extract qua 3 phase:
- **Phase 1: Discovery** — Brand DNA (purpose, values, archetype, positioning)
- **Phase 2: Visual** — Color palette, typography, logo direction, mood board
- **Phase 3: Voice** — Tone, vocabulary, do's & don'ts, channel-specific voice

Output là **brand guideline document** (single source of truth) — mọi agent khác (Conversion, Attraction, Insights) sẽ reference document này để giữ consistency.

Khác biệt với DIY: agent dùng framework **Brand Archetype 12 types** (Hero, Sage, Outlaw, Magician...) — không phải "pick màu đẹp + chọn font hay".

### ⏱️ Thời gian

- **Discovery only**: 15-20 phút
- **Visual only**: 20-30 phút (cần discovery xong)
- **Voice only**: 25-30 phút (cần discovery xong)
- **Full build**: 60-90 phút end-to-end

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Brand mới hoàn toàn, chưa có identity
- Brand cũ "drift" — mỗi post tone khác nhau, không recognizable
- Sắp launch sản phẩm mới cần positioning
- Hire designer nhưng cần brief rõ ràng
- Audit existing brand cũ + refresh

❌ **KHÔNG dùng khi:**
- Chỉ cần 1 logo concept (dùng `/agent-visual logo` thay)
- Chỉ audit 1 piece content (dùng `/agent-brand-check` thay)
- Chưa có business model rõ ràng (chạy `/agent-research` + `/agent-offer` trước)

### 🚀 Step-by-step walkthrough

**Bước 1: Quyết định scope**

| Tình huống | Command |
|-----------|---------|
| Brand mới, full build | `/agent-brand full` (60-90 min) |
| Đã có visual nhưng voice yếu | `/agent-brand voice` (30 min) |
| Đã có voice + DNA nhưng cần visual | `/agent-brand visual` (30 min) |
| Discovery only để think về brand | `/agent-brand discovery` (15 min) |

**Bước 2: Chuẩn bị input trước khi run**

Brand Agent sẽ ask:
- Tên brand + tagline (nếu có)
- 3-5 sản phẩm/service chính
- Target audience (đã có từ `/agent-research`)
- 3 brand anh chị admire + lý do
- 3 brand muốn tránh + lý do
- Adjective describe brand (vd: "playful + smart + honest")

**Bước 3: Run command**

```
/agent-brand full
```

**Bước 4: Trả lời 8-12 câu Discovery questions**

Sample questions:
> 🤖 Brand Agent: Em build brand DNA. 12 câu (10-15 phút):
> 1. Anh chị start brand này vì lý do gì (besides money)?
> 2. Mission statement 1 dòng?
> 3. 3 values quan trọng nhất?
> 4. Brand archetype gần nhất: Hero / Sage / Outlaw / Magician / 
>    Lover / Jester / Caregiver / Ruler / Creator / Innocent / 
>    Explorer / Everyman?
> 5. Positioning: chỗ đứng khác đối thủ là gì?
> [...]

→ Trả lời cụ thể, KHÔNG generic ("good quality" / "innovative" — useless)

**Bước 5: Agent generate Phase 2 - Visual Identity**

Output:
```
🎨 VISUAL IDENTITY — [Brand Name]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎨 PRIMARY COLORS (3):
- Brand Black: #0A0A0A (90% usage)
- Energy Yellow: #FFD60A (CTA only)
- Trust Blue: #0066FF (links, hover)

🌈 SECONDARY (5):
- [hex codes + use case]

🔤 TYPOGRAPHY:
- Headings: Manrope Bold (Vietnamese-friendly)
- Body: Be Vietnam Pro Regular
- Display: Space Grotesk (hero only)

🎯 LOGO DIRECTION: Wordmark, no symbol
- Geometric sans-serif
- All lowercase
- Custom 'a' với hidden detail [...]
```

**Bước 6: Agent generate Phase 3 - Brand Voice**

Output:
```
🎤 BRAND VOICE — [Brand Name]
━━━━━━━━━━━━━━━━━━━━━━━━━━━

📣 TONE: Confident but humble, data-backed, no fluff
   
✅ DO:
- "247 học viên đạt 7.0+" (specific number)
- "Em build cái này vì..." (transparent reasoning)
- Question-led headlines

❌ DON'T:
- "Bùng nổ!", "Sốc!", "Tuyệt vời!" (hype words)
- Emoji spam 🔥💯⭐ (max 1-2 per post)
- "Chuyên gia hàng đầu" (claim without proof)

📱 CHANNEL VOICE:
- Facebook: storytelling + emoji moderate
- LinkedIn: data-backed + zero emoji
- TikTok: punchy + slang OK
- Email: conversational + warm
```

**Bước 7: Save output thành brand guideline document**

Save vào Notion/Drive — mọi command tương lai (`/agent-content`, `/agent-copy`, `/agent-sales-page`) sẽ reference document này.

### 💡 Real-world example

**Input:**
```
/agent-brand full
```

Cho brand: coaching freelance copywriting cho người Việt 25-35 tuổi.

**Conversation:**
```
Anh chị: /agent-brand full

🤖 Brand Agent: Build full brand cho [tên brand]. Em ask 12 câu discovery.

Q1: Brand name + tagline (nếu có)?
Anh chị: "Copy Mastery VN" — chưa có tagline

Q2: Anh chị start vì lý do gì besides money?
Anh chị: "Em từng đi làm copywriter agency 5 năm - thấy hệ thống 
        đào tạo VN cho copywriter freelance còn thiếu. Em muốn 
        build framework để người mới có thể skip 2-3 năm trial-error"

Q3: Mission 1 dòng?
Anh chị: "Help Vietnamese copywriters earn 30M+/tháng trong 6 tháng"

[Q4-12...]

🤖 Brand Agent: Perfect. Em phân tích:

   💎 BRAND DNA
   - Archetype: Sage (teacher/mentor) primary + Hero secondary
   - Positioning: "The data-backed path to copywriter freelance success"
   - Values: Specificity, Transparency, Results-first
   - Voice: Confident teacher, không hype, evidence-led

   [Phase 2 Visual + Phase 3 Voice tiếp theo...]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Pick 3+ archetype primary | Confused brand, không recognizable | MAX 2 archetype (1 primary + 1 supporting) |
| Adjective generic ("innovative, modern") | Visual + voice không actionable | Specific: "irreverent + data-obsessed + slightly arrogant" |
| Skip discovery phase, jump thẳng visual | Visual không có purpose, dễ drift | DISCOVERY FIRST — luôn |
| Copy brand admire 100% | Lose differentiation | Học framework, không copy execution |
| Không save guideline document | Mỗi content/agent-copy tương lai inconsistent | Save Notion/Drive — single source of truth |
| Skip Vietnamese diacritical font check | Khách thấy lỗi ơ/ô/ư/đ | Mandatory: test font với "Việt Nam" full diacritic |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Output Phase 1 too generic | Re-run với detail hơn ở Q3-5 (values + archetype + positioning) |
| Visual không feel "anh chị" | Re-run `/agent-visual palette` với explicit mood reference (vd "Apple-clean nhưng warm hơn") |
| Voice output cứng nhắc | Add: "voice should be 70% professional + 30% playful" hoặc paste 2-3 sample post của anh chị |
| Brand drift sau 1-2 tháng | Chạy `/agent-brand-check sweep last-30-days` quarterly |

### 🎓 Pro tips

- **Discovery > Visual > Voice** — order matters, không skip
- **1 primary archetype** — Hero, Sage, Outlaw... pick 1, support max 1
- **"Brand admire" exercise** — list 3 brand anh chị love → analyze WHY → extract pattern cho brand mình
- **Save Notion brand book** — link mọi command tương lai về document này
- **Quarterly audit** với `/agent-brand-check sweep` — prevent drift trước khi too late
- **Vietnamese-friendly fonts mandatory**: Be Vietnam Pro, Manrope, Inter, Roboto (không phải Playfair, Lobster — break diacritic)

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-voice [channel]`** | Refine voice per platform (FB / LinkedIn / TikTok) |
| **`/agent-visual [element]`** | Refine specific element (palette / typography / logo) |
| **`/agent-brand-check`** | Audit existing content có match brand không |
| **`/agent-content`** | Tạo content đợt mới với brand guidelines applied |
| **`/agent-sales-page`** | Sales page sẽ pull brand voice + visual automatic |

### 📐 Workflow integration

```
Brand Foundation Phase (run 1 lần, reference forever):
  /agent-research [ngách]
       ↓
  /agent-offer [sản phẩm]
       ↓
  /agent-brand full          ← anh chị đang ở đây
       ├── Phase 1: Discovery (15 min)
       ├── Phase 2: Visual (30 min)
       └── Phase 3: Voice (30 min)
       ↓
  [Save brand guideline document]
       ↓
  /agent-brand-check (quarterly audit)
       ↓
  /agent-content, /agent-copy, /agent-sales-page → all reference brand
```

---

<a id="clarity-md"></a>

## 📋 /agent-clarity

---
description: Interpret Microsoft Clarity heatmaps and session insights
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

---

<a id="competitor-md"></a>

## 📋 /agent-competitor

---
description: Competitor analysis and gap identification
argument-hint: [competitor name/url]
---
Analyze competitors and find market gaps.

<args>$ARGUMENTS</args>

## Actions
- `[name/url]` - Analyze specific competitor
- `matrix` - Create competitor comparison matrix
- `gaps` - Run gap analysis framework

## Process
1. Activate Offer Agent
2. Use Competitor Analysis skill
3. Apply landscape mapping + gap analysis
4. Output: Competitor matrix + gap opportunities

## Examples
- `/agent-competitor https://example.com` — Deep-dive analysis of a specific competitor's offer, pricing, and positioning
- `/agent-competitor matrix skincare Vietnam` — Build comparison matrix of top skincare brands in Vietnam market
- `/agent-competitor gaps online coaching` — Find unserved segments in the online coaching space

## Tips
- Focus on top 3-5 competitors — more than that dilutes the analysis
- Look for unserved customer segments, not just product gaps
- Combine with `/agent-offer` to position your offer directly against discovered gaps

## ✅ Next Step

After running this command:
1. **`/agent-offer [sản phẩm]`** — Đóng gói value stack dựa trên gap đã tìm được, định vị khác biệt với đối thủ
2. **`/agent-brand setup`** — Định hình brand identity (tên, màu, voice) khác biệt với competitors

→ **Full workflow chain**: `/agent-research` → `/agent-competitor` → **`/agent-offer`** → `/agent-brand setup` → `/agent-sales-page` → `/agent-copy` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-competitor` giúp anh chị **deep-dive vào 1-5 đối thủ chính** trong ngách đã chọn — tìm ra **gap** mà họ chưa làm tốt để định vị offer khác biệt.

Offer Agent sẽ analyze:
- **Offer structure** (sản phẩm chính + bonus + giá)
- **Positioning** (tagline, target customer, USP)
- **Sales page tactics** (hook, social proof, urgency, guarantee)
- **Pricing strategy** (charm pricing, tier structure, AOV)
- **Weakness** (cái họ thiếu = gap cho anh chị)

Đây là bước **bắt buộc** giữa `/agent-research` và `/agent-offer` — không có competitor analysis thì anh chị sẽ build offer "đại trà", dễ bị copy ngược.

### ⏱️ Thời gian

**20-40 phút** (depending vào số competitor — 1 competitor: 10 phút, 5 competitors: 40 phút)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Vừa xong `/agent-research`, có 3-5 competitor names từ output
- Muốn pivot offer hiện tại nhưng không biết khác biệt thế nào
- Trước khi định giá sản phẩm mới (cần benchmark thị trường)
- Khi launch chiến dịch lớn, cần biết đối thủ làm gì để counter
- Update quarterly khi thị trường thay đổi

❌ **KHÔNG dùng khi:**
- Chưa research ngách (làm `/agent-research` trước)
- Đã có offer + đã có khách → focus build (`/agent-sales-page`, `/agent-copy`)
- Phân tích quá 5 competitors (dilute insight, waste time)

### 🚀 Step-by-step walkthrough

**Bước 1: Chuẩn bị danh sách competitor**

Từ output `/agent-research`, anh chị đã có 3 top players. Ví dụ với ngách IELTS online:
- Maya (790K Combo)
- Wesuccess (789K Speaking)
- NCT Academy (799K Full)

**Bước 2: Gõ command với URL hoặc tên cụ thể**

```
/agent-competitor https://maya.vn/combo-ielts
```

Hoặc batch:
```
/agent-competitor matrix IELTS online VN
```

→ Command `matrix` sẽ tự pull 3-5 top players và build comparison table luôn.

**Bước 3: Agent ask qualify questions**

> 🤖 Offer Agent: Em cần thêm context để analyze chính xác:
> 1. Anh chị target band khách hàng nào? (entry / mid / premium)
> 2. Anh chị có sản phẩm hiện tại để so sánh không? Nếu có, giá bao nhiêu?
> 3. Anh chị quan tâm angle nào nhất? (pricing / offer / sales tactic / positioning)

**Bước 4: Agent run gap analysis framework**

Agent sẽ apply:
- **Offer teardown** (parse từng phần của offer competitor)
- **Pricing benchmark** (xác định price band của ngách)
- **Sales page audit** (tactics nào họ dùng — urgency, scarcity, social proof)
- **Gap mapping** (cái họ KHÔNG có = cơ hội cho anh chị)

**Bước 5: Đọc matrix + chọn 1-2 gap để exploit**

Output format:

```
🥊 COMPETITOR ANALYSIS: IELTS Online VN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

| Đối thủ | Giá | Core offer | Bonus | Gap (cơ hội) |
|---------|-----|------------|-------|--------------|
| Maya    | 790K | 4 kỹ năng | 100 đề | Không có 1-1 mentor |
| Wesuccess | 789K | Speaking only | App practice | Không có community |
| NCT     | 799K | Full + Live | Workbook | Không có 7-day money back |

🎯 3 GAPS LỚN NHẤT:
1. ⭐ Không ai có 1-1 mentor speaking weekly → premium positioning
2. Không ai có community 500+ học viên active → social proof gap
3. Không ai có 30-day band guarantee → risk reversal gap

→ Recommendation: Build offer với 1-1 mentor weekly + community + 
   guarantee → định vị "premium" tại price band 1.5-2M (gấp 2 đối thủ).
```

### 💡 Real-world example

**Input:**
```
/agent-competitor matrix dropshipping course VN
```

**Conversation flow:**
```
Anh chị: /agent-competitor matrix dropshipping course VN

🤖 Offer Agent: Em sẽ analyze top 3-5 dropshipping courses tại VN.
   3 câu qualify nhanh:
   1. Anh chị target newbie hay intermediate seller?
   2. Có budget ads để demo case study không?
   3. Anh chị quan tâm sản phẩm digital (course) hay full service?

Anh chị:
   1. Newbie hoàn toàn (chưa từng bán online)
   2. Có, 5M test ads/tháng
   3. Course + community

🤖 Offer Agent: Hiểu rồi. Em analyze...
   [thinking 5-10s]
   
   🥊 MATRIX dropshipping VN:
   - Dropship Mastery VN: 2.9M - chuyên Shopee
   - eCom Pro: 4.9M - Amazon FBA
   - Quoc Khanh DS: 1.5M - TikTok Shop only
   
   GAP: Không ai dạy MULTI-PLATFORM (Shopee + TikTok + FB) cho newbie 
   với guarantee. Anh chị có thể build "Newbie Multi-Platform 
   Dropship 30 ngày" giá 999K (undercut #3, value gấp #1).
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Phân tích 10+ competitors | Insight loãng, không actionable, mất 3-4 tiếng | Stick to 3-5 top players (Pareto: 20% competitor = 80% market) |
| Chỉ focus vào giá | Bỏ lỡ gap về offer structure/positioning | Analyze 4 dimensions: offer / pricing / positioning / tactics |
| Copy gap mà không match background | Build sản phẩm mình không deliver được | Cross-check gap với expertise của anh chị trước khi commit |
| Skip gap analysis → vào `/agent-offer` luôn | Offer "đại trà", mất differentiator | Always extract 2-3 gaps cụ thể trước khi `/agent-offer` |
| Đối thủ là global brand (vd: Coursera) | Benchmark sai vì khác market | Chỉ analyze competitor VN hoặc Asia có context tương tự |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Agent báo "Cannot access URL" | Copy nội dung sales page paste vào prompt, hoặc đưa tên + ngách để agent infer |
| Output thiếu pricing detail | Add: `/agent-competitor [url] focus pricing` để agent zoom vào pricing |
| Gap recommendation không feasible | Re-run với constraint: `/agent-competitor [url] solo founder budget under 5M` |
| Quá ít competitor trong ngách (chỉ 1-2) | Đó là **blue ocean signal** — focus định vị first-mover thay vì gap |

### 🎓 Pro tips

- **Buy 1 sản phẩm của top competitor** để xem post-purchase flow của họ — đây là gap lớn nhất ai cũng bỏ qua
- **Screenshot sales page competitor** vào folder reference — agent có thể analyze trực tiếp từ screenshot
- **Track giá quarterly** — nhiều brand tăng/giảm giá theo mùa, anh chị cần biết để timing launch
- **Đừng copy positioning** — đối thủ "premium" thì anh chị "fast/cheap"; đối thủ "fast" thì anh chị "premium/personal"
- **Check social proof velocity** — đếm review/comment trong 30 ngày gần nhất → biết họ đang grow hay decay

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-offer [sản phẩm]`** | Sau gap analysis → đóng gói offer khác biệt |
| **`/agent-research [ngách]`** | Nếu phát hiện ngách quá saturated → research ngách khác |
| **`/agent-brand setup`** | Sau khi xác định positioning → build brand identity differentiate |
| **`/agent-sales-page`** | Khi biết tactics competitor → counter trên sales page của mình |

### 📐 Workflow integration

```
Offer Research Workflow (Day 1):
  /agent-research [ngách]
       ↓
  /agent-competitor [3-5 đối thủ]  ← anh chị đang ở đây
       ↓
  /agent-offer [sản phẩm khác biệt từ gap]
       ↓
  /agent-brand setup
       ↓
  [End Day 1 - Ready để build sales page]
```

---

<a id="content-md"></a>

## 📋 /agent-content

---
description: Create social media content for any platform
argument-hint: [platform] [type]
---
Generate content for social media platforms.

<args>$ARGUMENTS</args>

## Platforms
- `facebook` / `fb` - Facebook posts
- `instagram` / `ig` - Instagram posts, carousels, reels
- `tiktok` - TikTok video scripts
- `youtube` - YouTube Shorts scripts

## Content Types
- `post` - Text/image post
- `carousel` - Multi-slide carousel
- `reel` / `video` - Video script
- `story` - Story content
- `batch` - Batch create 5-7 posts for the week

## Process
1. Activate Attraction Agent
2. Use Content Creation skill
3. Apply platform-specific templates + hook formulas
4. Output: Ready-to-post content with captions + hashtags

## Examples
- `/agent-content fb post` — Generate a Facebook post with hook, body, and CTA
- `/agent-content ig carousel` — Create a multi-slide Instagram carousel with captions
- `/agent-content tiktok batch` — Batch-create 5-7 TikTok video scripts for the week
- `/agent-content youtube shorts` — Write short-form YouTube video scripts with hooks

## Tips
- Batch create 1 week at a time — consistency beats perfection
- Repurpose across platforms: 1 carousel = 1 TikTok script = 1 FB post
- Hook in the first 3 seconds for video; first line for text posts

## ✅ Next Step

After creating content batch:
1. **`/agent-lead-magnet [type]`** — Build lead magnet để capture emails từ traffic content thu hút được
2. **`/agent-ad-creative [platform] [count]`** — Convert organic content thắng nhất thành ad creative paid
3. **`/agent-brand-check`** — Audit content có match brand guideline không trước khi publish

→ **Full workflow chain**: `/agent-funnel` → **`/agent-content`** → `/agent-lead-magnet` → `/agent-ad-creative` → `/agent-fb-ads` → `/agent-analytics`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-content` giúp anh chị **batch-create content social media** đa nền tảng — Facebook, Instagram, TikTok, YouTube Shorts — với hook formulas đã proven và caption ready-to-post.

Attraction Agent sẽ generate:
- **Hook** (3 giây đầu giữ chân — quan trọng nhất)
- **Body** (value/story/case study)
- **CTA** (call-to-action rõ ràng dẫn về funnel)
- **Caption + hashtags** tối ưu theo platform
- **Visual brief** (mô tả image/video cần shoot)

Đây là content **TOFU** — thu hút traffic mới vào funnel. Anh chị không cần "viral" 1 lần, anh chị cần **consistency** 5-7 post/tuần.

### ⏱️ Thời gian

- **Single post**: 5-10 phút
- **Batch 5-7 posts (tuần)**: 30-60 phút
- **Multi-platform repurpose**: 60-90 phút

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Setup content calendar 1 tuần/tháng (batch creation)
- Cần content fresh cho 1 platform cụ thể (TikTok hook đang trend)
- Repurpose 1 idea thành 4 platform (FB post + IG carousel + TikTok + YouTube Short)
- Test 5-10 hook variations cho 1 topic để A/B
- Sau khi xong funnel design — cần content fill TOFU

❌ **KHÔNG dùng khi:**
- Chưa có offer (content quảng bá cái gì?)
- Chưa biết funnel hướng về đâu (content sẽ không có CTA rõ)
- Muốn paid ad creative (dùng `/agent-ad-creative` thay vì content organic)

### 🚀 Step-by-step walkthrough

**Bước 1: Xác định platform + type**

Cú pháp: `/agent-content [platform] [type]`

Ví dụ:
```
/agent-content fb post
/agent-content ig carousel
/agent-content tiktok batch
/agent-content youtube shorts
```

**Bước 2: Agent ask để hiểu offer + audience**

> 🤖 Attraction Agent: Em tạo content. 4 câu qualify:
> 1. Sản phẩm anh chị bán: gì? (link offer document nếu có)
> 2. Target audience: tuổi/giới/job/pain point chính?
> 3. Tone: chuyên gia / bạn bè / inspirational / hài hước?
> 4. Goal content: educate / entertain / sell / build trust?

**Bước 3: Chọn content angle (nếu batch)**

Khi batch, agent sẽ propose 5-7 angle:
- Listicle ("5 lỗi/sai lầm/cách...")
- Story ("Em từ 0 đến X trong Y ngày")
- Case study ("Học viên A đạt B nhờ C")
- Myth-buster ("Bạn nghĩ X, thật ra Y")
- Behind-the-scenes
- Quick tip
- Personal opinion / hot take

**Bước 4: Agent generate content + caption**

Output format:

```
📱 CONTENT: FB POST #1 (Listicle)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🪝 HOOK (line 1):
"5 lỗi 90% học viên IELTS mắc khi luyện Speaking tại nhà
(em đã coach 500 người, đây là pattern em thấy nhiều nhất)"

📖 BODY:
1. Học từ vựng list mà không speak ra → quên trong 24h
2. Cố tránh lỗi → trở nên ngập ngừng (band 5.5 trở xuống)
3. Học accent Mỹ/Anh "chuẩn" → ép quá → bị unnatural
4. Practice 1 mình thay vì có feedback → fossilized mistakes
5. Skip phần 1 (intro) → giám khảo first impression mất

📢 CTA:
👉 Em đã build free PDF "50 câu hỏi Speaking band 7.0 + answer
   template" — comment "EM MUỐN" để em inbox link nha anh chị.

#️⃣ HASHTAGS:
#IELTS #IELTSSpeaking #IELTSband7 #luyentienganh #IELTSonline

🎨 VISUAL BRIEF:
- Carousel 5 slide (mỗi slide 1 lỗi)
- Slide 1: Big text "5 LỖI 90% HỌC IELTS GẶP"
- Slide 2-6: Mỗi slide 1 lỗi + icon ❌
- Slide 7: CTA + QR code link bio
```

**Bước 5: Edit + schedule post**

- Adjust theo brand voice
- Schedule qua Meta Business Suite / Buffer / Later
- Track engagement → top performer → repurpose qua platform khác

### 💡 Real-world example

**Input:**
```
/agent-content tiktok batch
```

**Conversation flow:**
```
Anh chị: /agent-content tiktok batch (cho khoá freelance Upwork dev VN)

🤖 Attraction Agent: 4 câu qualify:
   1. Sản phẩm: Upwork mastery cho dev VN, 2.99M
   2. Audience: dev 22-30, lương 15-25M, muốn tăng income $2K+
   3. Tone: friend-to-friend, không pose chuyên gia
   4. Goal: build trust + thu hút inbox follower

Anh chị: Đúng vậy.

🤖 Attraction Agent: Em batch 5 TikTok script 30-45s mỗi cái...

   📱 TIKTOK #1: Story hook
   Hook 0-3s: "$3,000 đầu tiên trên Upwork em mất 4 tháng, biết
              cái này thì 4 tuần là đủ"
   Body 3-30s: Show screen Upwork dashboard → tip về proposal
              template + niche selection
   CTA 30-45s: "Comment 'PROPOSAL' em sẽ DM template em dùng"

   📱 TIKTOK #2: Listicle
   Hook 0-3s: "5 lỗi 99% dev VN làm khi mới vào Upwork
              (em đã apply 200+ proposal mới rút ra)"
   Body 3-30s: Quick fire 5 lỗi với text overlay
   CTA 30-45s: "Follow để xem video sau về fix từng lỗi"

   📱 TIKTOK #3: Case study
   Hook: "Học viên em từ 0 lên $5K/tháng trong 12 tuần - đây
          là exact roadmap"

   📱 TIKTOK #4: Myth-buster
   Hook: "Đừng tin ai bảo Upwork phải 'thi' xếp hạng - đó là
          BS, đây là cái thật sự work"

   📱 TIKTOK #5: Behind-the-scenes
   Hook: "Sneak peek inside Discord community 200 dev đã làm
          Upwork - cái này không có ở khoá nào khác"
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Hook generic ("Hôm nay em sẽ chia sẻ...") | 80% scroll qua trong 1 giây | Hook phải có "stake" hoặc curiosity gap ngay từ giây 0 |
| Content không có CTA | Traffic có nhưng không capture được | Mỗi post 1 CTA rõ (comment / DM / click bio) |
| 1 caption dùng cho 5 platform | Engagement thấp vì không match algorithm | Tailor caption: FB dài, IG ngắn + hashtag, TikTok hook centric |
| Post quá "salesy" (push offer mỗi post) | Audience bị "ad fatigue", unfollow | Rule 80/20: 80% value, 20% pitch |
| Không track post nào win | Không biết cái nào repurpose | Sau 7 ngày check engagement → top 20% post → repurpose |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Hook quá "click-bait" feel fake | Re-run với prompt: `/agent-content [platform] [type] tone authentic, no clickbait` |
| Caption quá dài cho IG | Specify length: `/agent-content ig post caption under 150 chars` |
| Hashtag không relevant ngách VN | Provide VN-specific: `/agent-content [platform] hashtag VN niche [ngách]` |
| Content idea bí (đã làm 30 ngày) | Dùng `/agent-competitor` để xem competitor làm gì → angle mới |

### 🎓 Pro tips

- **Batch 1 tuần content 1 lần** — giảm context-switching, output quality tăng 2x
- **Repurpose 1 idea = 4 platform** (FB post + IG carousel + TikTok script + YT Short) → 4x reach với 1.5x effort
- **Top 20% post mang 80% reach** — track engagement sau 7 ngày → invest vào style đó
- **Save winning hook patterns** vào Notion → reuse (chỉ thay topic, hook formula keep same)
- **Hook test cheap trên TikTok** — algorithm distribute fastest → biết hook win trong 24h

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-lead-magnet [type]`** | Build lead magnet để CTA content dẫn về capture email |
| **`/agent-ad-creative [platform]`** | Convert organic content winning thành paid ad creative |
| **`/agent-brand-check`** | Audit content có match brand guideline không trước publish |
| **`/agent-analytics [platform]`** | Track post performance sau khi publish 7-14 ngày |
| **`/agent-funnel`** | Map content vào đúng stage TOFU/MOFU |

### 📐 Workflow integration

```
Attraction & Content Workflow (Day 3-5):
  /agent-funnel design [type]
       ↓
  /agent-content [platform] batch  ← anh chị đang ở đây (5-7 post/tuần)
       ↓
  /agent-lead-magnet [type]  (capture email từ content)
       ↓
  /agent-sales-page  (convert email → buyer)
       ↓
  /agent-analytics (track top performer → repurpose)
```

---

<a id="copy-md"></a>

## 📋 /agent-copy

---
description: Write persuasive copy using proven formulas
argument-hint: [formula] [topic]
---
Generate copy using persuasion frameworks.

<args>$ARGUMENTS</args>

## Formulas
- `par` - Problem-Amplify-Resolve
- `cascade` - Attention Cascade (awareness → interest → desire → action)
- `arc` - Transformation Arc (before → bridge → after)
- `pven` - Promise-Vision-Evidence-Nudge
- `fep` - Feature-Edge-Payoff
- `story` - Storytelling framework

## Process
1. Activate Conversion Agent
2. Use Copywriting skill
3. Apply selected formula + power words + emotional triggers
4. Output: Persuasive copy in chosen framework

## Examples
- `/agent-copy par email subject line` — Write email subject lines using Problem-Amplify-Resolve
- `/agent-copy cascade sales headline` — Create attention-grabbing sales headlines for cold traffic
- `/agent-copy fep product description` — Write product descriptions using Feature-Edge-Payoff

## Tips
- Match framework to audience awareness: PAR for pain-aware, Cascade for cold traffic, ARC for testimonials
- Always test 3 headline variants — small wording changes can double conversions
- Keep each CTA to one single action; multiple asks = no action

## ✅ Next Step

After writing copy:
1. **`/agent-objection [category]`** — Build objection responses cho 5-7 phản đối phổ biến nhất
2. **`/agent-landing-page`** — Render copy vào deployable HTML sales page
3. **`/agent-voice`** — Audit copy có match brand voice không

→ **Full workflow chain**: `/agent-sales-page` → **`/agent-copy`** → `/agent-objection` → `/agent-landing-page` → `/agent-payment-embed` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-copy` giúp anh chị **viết copy persuasive** theo 6 framework đã được test conversion (không phải copy "đẹp văn chương" mà là copy BÁN ĐƯỢC HÀNG).

Conversion Agent sẽ pick framework match với:
- **Awareness level** của audience (cold / warm / hot traffic)
- **Section** đang viết (headline / body / CTA / email subject)
- **Emotional state** muốn evoke (curiosity / urgency / trust / desire)

6 framework chính:
- **PAR** (Problem-Amplify-Resolve) — best cho audience pain-aware
- **Cascade** (Awareness → Interest → Desire → Action) — best cho cold traffic
- **ARC** (Before-Bridge-After) — best cho testimonials + transformation stories
- **PVEN** (Promise-Vision-Evidence-Nudge) — best cho high-ticket coaching
- **FEP** (Feature-Edge-Payoff) — best cho product description
- **Story** — best cho founder narrative + brand storytelling

### ⏱️ Thời gian

**5-15 phút** mỗi piece (1 headline / 1 email subject / 1 section body)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Sau `/agent-sales-page` có outline → cần polish từng section
- Viết email subject lines cho campaign
- Cần 3-5 headline variants để A/B test
- Re-write section đang convert kém
- Viết FB ad copy cho cold traffic

❌ **KHÔNG dùng khi:**
- Chưa có context sản phẩm rõ ràng (chạy `/agent-offer` trước)
- Cần full sales page (dùng `/agent-sales-page` thay)
- Cần social content (dùng `/agent-content` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Xác định framework match với mục đích**

| Mục đích | Framework | Why |
|----------|-----------|-----|
| Cold FB ad headline | Cascade | Audience chưa biết anh chị → phải đi từ attention |
| Email subject line cho list cũ | PAR | List đã biết pain → khoét nhanh, resolve nhanh |
| Sales page testimonial section | ARC | Transformation arc dễ relate |
| High-ticket coaching ($2k+) sales page | PVEN | Build evidence chain tỉ mỉ cho price cao |
| Product description trên shopee/landing | FEP | Buyer mode, cần feature/payoff |
| Founder story / about page | Story | Emotion + connection |

**Bước 2: Gõ command với framework + context**

```
/agent-copy par email subject line khoá IELTS Speaking
```

**Bước 3: Agent sẽ ask 2-3 câu clarifying nếu cần**

> 🤖 Conversion Agent: PAR cho IELTS Speaking subject line. Quick check:
> 1. Audience: chưa từng học IELTS / đã học nhưng stuck / sắp thi?
> 2. Pain point #1 anh chị muốn highlight (sợ nói / band thấp / time pressure)?
> 3. Cần 1 subject hay 5 variants A/B?

**Bước 4: Agent generate copy theo framework**

Output cho PAR email subject:
```
📧 EMAIL SUBJECT LINES — PAR FRAMEWORK
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Pain (Problem):
1. "Anh chị Speaking IELTS bao lâu rồi vẫn 5.5?"
2. "Học 6 tháng - vẫn không qua được band 6"

Amplify:
3. "1 năm nữa anh chị vẫn 5.5 nếu tiếp tục cách cũ"
4. "Mỗi tháng trôi qua = 1 cơ hội du học/visa mất đi"

Resolve:
5. "30 ngày — Speaking 5.5 lên 7.0 (kèm proof)"
6. "Framework giúp 247 học viên đạt 7.0+ (mở thử)"

🎯 Recommendation: A/B test #2 vs #5 — 
   PAIN vs RESOLVE headline (winner = framework chính cho campaign)
```

**Bước 5: Test + iterate**

Send 3 variants → measure open rate / CTR → keep winner → re-run `/agent-copy` cho variant tiếp theo.

### 💡 Real-world example

**Input:**
```
/agent-copy cascade FB ad headline cho dropshipping skincare nữ 25-35
```

**Conversation:**
```
Anh chị: /agent-copy cascade FB ad headline cho dropshipping skincare nữ 25-35

🤖 Conversion Agent: Cascade cho cold FB ad — perfect framework. 
   Quick check:
   1. Product price range: <500K / 500K-1M / 1M+?
   2. Pain hook chính: mụn / lão hoá / da dầu / sạm?
   3. USP: ingredient gì độc đáo (Niacinamide, Retinol, Vitamin C...)?

Anh chị: 200-400K, da dầu mụn, Niacinamide 10%

🤖 Conversion Agent: Generate ngay 5 cascade variants...

   📱 FB AD HEADLINES — CASCADE FRAMEWORK
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   [Attention]
   1. "Da dầu mụn? Stop spending 500K/tháng skincare sai"

   [Interest]  
   2. "Niacinamide 10% — ingredient #1 các BS da liễu khuyên cho 
      da dầu mụn (mà 90% skincare VN không có)"

   [Desire]
   3. "247 chị review da bớt dầu - mụn giảm 70% sau 30 ngày 
      (chỉ 290K)"

   [Action]
   4. "Tặng 50 chị đầu tiên — Bộ test 7 ngày FREE 
      (chỉ trả ship 30K) → Click"
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Dùng PAR cho cold audience không biết pain mình có | Audience confused, scroll qua | Cold → Cascade. PAR chỉ dùng khi audience đã aware pain |
| Headline >12 từ | Mobile không hiện đủ, CTR giảm | Headline ≤10 từ; >10 từ là body copy không phải headline |
| Multiple CTA trong 1 piece copy | Decision fatigue | 1 piece = 1 CTA. Đừng "click here OR call OR DM" |
| Power words spam (BÙNG NỔ! HOT! GIẢM 90%!) | Khách feel scammy | Replace với specific number: "Giảm 47% còn 290K" (không phải "GIẢM SỐC!") |
| Không A/B test, chỉ pick 1 variant | Miss winner có thể 2-3x performance | Luôn generate 3-5 variants, test, scale winner |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Copy feel "tạm tạm", không sắc | Specify emotional trigger: `/agent-copy par + add urgency + add specificity` |
| Output dùng từ ngữ không phù hợp VN | Add context: "tone đời thường, không sách vở" hoặc paste 2-3 sample copy của anh chị để agent learn voice |
| Headline không hook | Add pain layer: `/agent-copy cascade headline + start with pain question` |
| CTA yếu | Re-run với explicit ask: `/agent-copy fep CTA với urgency + specific benefit` |

### 🎓 Pro tips

- **Power of 3** — luôn generate 3 variants minimum cho A/B test, không bao giờ pick 1 ngay
- **Specificity > Generality** — "247 học viên" > "nhiều học viên"; "290K" > "rẻ"; "30 ngày" > "nhanh"
- **Lead với câu hỏi cho cold traffic** — câu hỏi engagement gấp 3x câu khẳng định
- **Voice consistency** — chạy `/agent-voice audit` trên output copy để đảm bảo match brand voice
- **Save winning copy** vào swipe file Notion — reference cho campaign tương lai

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-objection [category]`** | Sau khi có copy → handle pre-emptive objections |
| **`/agent-voice audit`** | Verify copy có match brand voice không |
| **`/agent-sales-page`** | Embed copy vào full sales page structure |
| **`/agent-landing-page`** | Render copy thành HTML deployable |
| **`/agent-content`** | Adapt copy thành social media posts |

### 📐 Workflow integration

```
Conversion Pipeline:
  /agent-sales-page [tên sản phẩm]   (outline 8 sections)
       ↓
  /agent-copy par hero headline      ← anh chị đang ở đây (per section)
  /agent-copy cascade problem section
  /agent-copy fep offer stack
  /agent-copy story founder section
       ↓
  /agent-voice audit "[copy output]"
       ↓
  /agent-objection price
       ↓
  /agent-landing-page render
```

---

<a id="daily-report-md"></a>

## 📋 /agent-daily-report

---
description: Daily monitoring workflow — pull data, identify anomalies, send Telegram report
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

---

<a id="delivery-md"></a>

## 📋 /agent-delivery

---
description: Set up automatic product delivery
argument-hint: [method]
---
Configure automated digital product delivery.

<args>$ARGUMENTS</args>

## Methods
- `email` - Email with download link
- `redirect` - Redirect to protected page
- `telegram` - Telegram bot auto-send
- `compare` - Compare all delivery methods
- `post-purchase` - Set up post-purchase sequence

## Process
1. Activate Deliver Agent
2. Use Delivery Setup Guide skill
3. Configure chosen delivery method + post-purchase engagement
4. Output: Working auto-delivery pipeline

## Examples
- `/agent-delivery email` — Set up automated email delivery with download links
- `/agent-delivery telegram` — Configure Telegram bot to auto-send files after payment
- `/agent-delivery compare` — Side-by-side comparison of all delivery methods (speed, cost, UX)

## Tips
- Use email for documents and courses; Telegram for instant-access digital goods
- Always include a post-purchase thank-you message — it reduces refund requests
- Test the full purchase-to-delivery flow end-to-end before going live

## ✅ Next Step

After setting up delivery:
1. **`/agent-deploy`** — Deploy webhook handler lên Vercel để auto-deliver 24/7
2. **`/agent-notification`** — Verify Telegram alert fire khi delivery success/fail
3. **`/agent-analytics`** — Track delivery success rate trong dashboard

→ **Full workflow chain**: `/agent-payment-setup` → `/agent-notification` → **`/agent-delivery`** → `/agent-deploy` → `/tracking events`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-delivery` giúp anh chị **auto-deliver digital product** sau khi customer thanh toán — không cần manual gửi link/file mỗi lần có đơn.

Deliver Agent sẽ setup pipeline:
- **Email delivery** (auto-send link Drive/Dropbox)
- **Redirect** (page protected, only paid customer access)
- **Telegram bot** (auto-send file PDF/ZIP qua bot)
- **Post-purchase sequence** (onboarding email 7-14 ngày)

### ⏱️ Thời gian

**30-60 phút** cho 1 delivery method — sau đó re-use cho mọi product

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có `/agent-payment-setup` + `/agent-notification` working
- Bán digital product (course, ebook, template, tool)
- Muốn deliver tức thì sau payment (vài giây)
- Cần post-purchase sequence để retain + upsell

❌ **KHÔNG dùng khi:**
- Bán physical product (cần ship qua GHN/GHTK)
- Cần manual review trước giao (vd: tư vấn 1-1 booking)

### 🚀 Step-by-step walkthrough

**Bước 1: Compare methods**

```
/agent-delivery compare
```

→ Agent so sánh:

| Method | Speed | UX | Setup | Tốt cho |
|--------|-------|-----|-------|---------|
| Email | 30s | 7/10 | Easy | Course, ebook lớn (>50MB) |
| Redirect | Instant | 9/10 | Medium | Course platform (Teachable, Thinkific) |
| Telegram | Instant | 8/10 | Easy | Template, tool nhỏ, community access |
| Multi | Best | 10/10 | Hard | Premium product |

**Bước 2: Pick method**

```
/agent-delivery telegram
```

→ Agent ask:
> 1. Product format? (ZIP/PDF/link Drive/access code?)
> 2. File size? (<50MB Telegram OK, >50MB cần link)
> 3. Có quyền upload file lên bot không?

**Bước 3: Agent gen webhook handler**

→ Ví dụ Telegram delivery:
```js
// /api/sepay-webhook.js (extended)
if (paymentConfirmed) {
  // 1. Notify team
  await sendTelegram(TEAM_CHAT_ID, "🎉 New order!");
  
  // 2. Send product to customer
  const customerChatId = lookupCustomerByPhone(phone);
  await sendDocument(customerChatId, {
    document: 'product.zip',
    caption: 'Cảm ơn anh chị! Đây là sản phẩm...'
  });
  
  // 3. Log to Sheet
  await appendSheet(orderData);
}
```

**Bước 4: Setup post-purchase sequence**

```
/agent-delivery post-purchase
```

→ Agent gen 5-email sequence:
- Day 0: Welcome + delivery link
- Day 1: Onboarding video
- Day 3: Common questions FAQ
- Day 7: Bonus content + upsell
- Day 14: Testimonial request

**Bước 5: Test end-to-end**

→ Anh chị tự pay 10K → verify:
1. Telegram team nhận ping
2. Telegram customer nhận file
3. Email Day 0 fire
4. Log Sheet có dòng mới

### 💡 Real-world example

**Input:**
```
/agent-delivery telegram
```

**Conversation flow:**
```
Anh chị: /agent-delivery telegram

🤖 Deliver Agent: Em setup auto-delivery qua Telegram bot. Cần:
   1. Product là gì? (ZIP/PDF/link external?)
   2. File size?
   3. Customer chat với bot trước khi mua không? (để bot có chat_id)
   4. Có Apps Script để log Sheet không?

Anh chị: 
   1. ZIP 45MB chứa course materials
   2. 45MB - vừa fit Telegram
   3. Yes, opt-in qua bot @MyShopBot trước mua
   4. Có Apps Script + Sheet "Orders"

🤖 Deliver Agent: Perfect. Pipeline:
   
   1. Customer chat /start với @MyShopBot → bot lưu chat_id + phone
   2. Customer mua qua landing page → SePay webhook fire
   3. Webhook handler:
      - Match phone với chat_id (lookup Sheet)
      - sendDocument(chat_id, 'course.zip')
      - Log Sheet "Orders" 
      - Ping team chat
   4. Day 1: Email onboarding fire qua Apps Script trigger
   
   Em gen 3 files:
   - /api/telegram-bot.js (handle /start)
   - /api/sepay-webhook.js (handle payment + delivery)
   - apps-script.gs (Sheet logger + email sequence)
   
   Anh chị paste 3 files này lên Vercel + Apps Script → done.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| File >50MB qua Telegram | Bot fail send → customer không nhận được | Upload lên Drive → send link thay vì file trực tiếp |
| Không có fallback nếu Telegram fail | Customer mất tiền không nhận sản phẩm → refund | Multi-channel: Telegram + email backup tự động |
| Quên Day 0 welcome email | Customer impatient → mở dispute | Send confirmation email ngay khi webhook fire |
| Skip post-purchase sequence | Mất cơ hội upsell + retain | Setup tối thiểu 3 emails: Day 0, Day 3, Day 7 |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Customer báo "chưa nhận được file" | Check Telegram logs → re-send manual + fix lookup bug |
| File quá lớn, bot crash | Chuyển sang link Drive + signed URL expire 7 ngày |
| Email Day 0 không fire | Verify Apps Script trigger "On form submit" hoặc cron 5 phút |
| Duplicate delivery (gửi 2 lần) | Add idempotency check: lookup order_id trong Sheet trước khi send |

### 🎓 Pro tips

- **Multi-channel delivery** (Telegram + email + redirect) — backup nếu 1 channel fail
- **Watermark PDF** với customer name + email — chống share file lậu
- **Auto-tag customer** trong Telegram bot (PAID/VIP/REFUNDED) — segment khi push marketing sau
- **Add "Thank you video"** trong Day 0 — personal touch, giảm refund 20-30%
- **Track delivery success rate** — nếu <95%, có bug trong pipeline cần fix gấp

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-deploy`** | Push webhook handler lên Vercel 24/7 |
| **`/agent-notification`** | Verify Telegram alert team + customer |
| **`/agent-analytics`** | Track delivery success rate trong dashboard |
| **`/agent-payment-setup`** | Setup gateway trước (prerequisite) |

### 📐 Workflow integration

```
Day 2-3 Automation Setup:
  /agent-payment-setup (SePay)
       ↓
  /agent-notification (Telegram team)
       ↓
  /agent-delivery  ← anh chị đang ở đây
       ↓
  /agent-deploy (push pipeline)
       ↓
  /tracking events (Purchase event)
       ↓
  [Customer pay → file delivered → email sequence → upsell]
```

---

<a id="deploy-md"></a>

## 📋 /agent-deploy

---
description: Deploy landing page or website to Vercel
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

---

<a id="fb-ads-md"></a>

## 📋 /agent-fb-ads

---
description: Optimize Facebook Ads — analyze performance, recommend kill/scale/test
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

---

<a id="funnel-md"></a>

## 📋 /agent-funnel

---
description: Design and optimize marketing funnels
argument-hint: [funnel type]
---
Design a marketing funnel for your offer.

<args>$ARGUMENTS</args>

## Actions
- `design [type]` - Design new funnel (lead-magnet, webinar, launch, evergreen)
- `map` - Map existing funnel stages
- `optimize` - Get funnel optimization suggestions

## Process
1. Activate Attraction Agent
2. Use Funnel Architecture skill
3. Design TOFU → MOFU → BOFU flow
4. Output: Funnel blueprint with traffic → conversion path

## Examples
- `/agent-funnel design lead-magnet-to-sale` — Design a funnel from free lead magnet to paid product
- `/agent-funnel map webinar launch` — Map out a full webinar launch funnel with email sequences
- `/agent-funnel optimize checkout` — Get optimization suggestions for checkout page drop-offs

## Tips
- Keep funnels simple — 3-5 steps max; every extra step loses ~20% of traffic
- Every step needs one clear CTA; never give visitors two choices
- Test with free traffic (organic posts, DMs) before spending on paid ads

## ✅ Next Step

After designing funnel architecture:
1. **`/agent-content [platform]`** — Build content cho top-of-funnel (attract visitors)
2. **`/agent-lead-magnet [type]`** — Tạo lead magnet để capture emails ở middle-of-funnel
3. **`/agent-sales-page`** — Build sales page cho bottom-of-funnel (convert)

→ **Full workflow chain**: `/agent-offer` → **`/agent-funnel`** → `/agent-content` → `/agent-lead-magnet` → `/agent-sales-page` → `/agent-copy` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-funnel` giúp anh chị **thiết kế funnel architecture** — bản đồ traffic flow từ "người lạ" → "khách hàng" → "raving fan". Không có funnel rõ ràng = traffic đổ vào "lỗ hổng" và conversion thấp.

Attraction Agent sẽ design:
- **TOFU (Top of Funnel)**: cách thu hút traffic mới (content, ads, SEO)
- **MOFU (Middle of Funnel)**: cách capture + nurture (lead magnet, email sequence)
- **BOFU (Bottom of Funnel)**: cách convert ra revenue (sales page, checkout, upsell)
- **Conversion benchmarks** tại mỗi step (để biết step nào "leak")
- **Tech stack** (tools cần dùng: Telegram, SePay, Vercel, Drive)

Funnel chuẩn = mỗi 1000 visitor → 100 lead → 5-10 buyer → 2-3 upsell. Anh chị sẽ biết exact chỗ leak để fix.

### ⏱️ Thời gian

**30-45 phút** (1 funnel architecture hoàn chỉnh)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Có offer rồi nhưng không biết bán theo flow nào
- Conversion thấp dưới 1% — nghi traffic đi vào "dead end"
- Muốn scale từ organic sang paid ads (cần funnel rõ để track ROAS)
- Setup launch sản phẩm mới (cần roadmap end-to-end)
- Build evergreen funnel chạy tự động 24/7

❌ **KHÔNG dùng khi:**
- Chưa có offer (làm `/agent-offer` trước)
- Bán 1-1 high-ticket (5M+) → funnel quá overkill, dùng DM flow
- Đã có funnel + conversion > 5% → focus optimize (`/agent-optimize`)

### 🚀 Step-by-step walkthrough

**Bước 1: Xác định funnel type**

Anh chị chọn 1 trong 4 type chính:
- **`lead-magnet`**: Free PDF/checklist → email → tripwire 99K → core offer
- **`webinar`**: Free workshop 60-90min → pitch live → checkout sau workshop
- **`launch`**: 7-14 day promo (pre-launch content → cart open 3-5 ngày → close)
- **`evergreen`**: Always-on (ads → opt-in → email automation → sales page 24/7)

**Bước 2: Gõ command với type cụ thể**

```
/agent-funnel design lead-magnet-to-sale
/agent-funnel design webinar IELTS launch
/agent-funnel design evergreen dropshipping course
```

**Bước 3: Agent ask qualify**

> 🤖 Attraction Agent: Em design funnel này. 4 câu qualify:
> 1. AOV mục tiêu là bao nhiêu? (giúp em chọn funnel phù hợp)
> 2. Traffic source chính: organic (FB/IG) hay paid (FB ads/Google)?
> 3. Anh chị có email list chưa? Bao nhiêu sub?
> 4. Tech stack hiện có: gì? (Sheets, Telegram, SePay, Vercel, ConvertKit...)

**Bước 4: Agent build funnel blueprint**

Agent sẽ output:
- ASCII flowchart từng step
- Conversion benchmark cho mỗi step
- Email sequence nếu có MOFU
- Tech tool recommendation
- Estimated traffic → revenue calculation

**Bước 5: Implement từng step**

Output có actionable next-steps:

```
🎯 FUNNEL BLUEPRINT: Lead Magnet → IELTS Speaking 7.0 Course
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📍 STAGE 1: TOFU (Traffic)
   FB Reel "5 lỗi speaking band 5.5 vs 7.0" (3-5 reels/tuần)
   → Bio link → Landing page

   Benchmark: 10,000 view → 500 click landing (5% CTR)

📍 STAGE 2: MOFU (Capture)
   Landing page: "Lấy free 50 câu hỏi Speaking band 7.0"
   → Form email → Auto deliver PDF qua email

   Benchmark: 500 click → 150 opt-in (30% conversion)

📍 STAGE 3: MOFU (Nurture)
   Email sequence 5 emails (Day 0,1,2,4,7):
   - Day 0: Deliver PDF + welcome
   - Day 1: Story "Em từ band 5.0 lên 7.5"
   - Day 2: Common mistake (build trust)
   - Day 4: Case study học viên
   - Day 7: Offer sales page (open cart)

   Benchmark: 150 leads → 30 click sales page (20% CTR)

📍 STAGE 4: BOFU (Convert)
   Sales page 17 sections + SePay VietQR checkout

   Benchmark: 30 click → 3 buy (10% conversion)

📍 STAGE 5: POST-PURCHASE (Upsell)
   Thank you page → bump 1-1 mentor 990K (30% take rate)
   Email Day 7 post-purchase: VIP coaching 4.9M

💰 ESTIMATED:
   10,000 view → 3 sale × 1.99M = 5.97M revenue
   + Bump 990K × 0.9 = 891K
   + Upsell 4.9M × 0.3 = 1.47M
   = Total: 8.33M per 10K view

🔧 TECH STACK NEEDED:
   - Landing page: Vercel (deploy với /agent-deploy)
   - Email: ConvertKit or Mailerlite free
   - Payment: SePay VietQR (setup với /agent-payment-setup)
   - Notification: Telegram bot (setup với /agent-notification)
   - Delivery: Google Drive auto (setup với /agent-delivery)
```

### 💡 Real-world example

**Input:**
```
/agent-funnel design webinar dropshipping launch
```

**Conversation flow:**
```
Anh chị: /agent-funnel design webinar dropshipping launch

🤖 Attraction Agent: Em design webinar funnel. 4 câu qualify:
   1. AOV course: bao nhiêu?
   2. Traffic chính: FB ads hay organic?
   3. Email list hiện có: bao nhiêu sub?
   4. Anh chị live workshop được không hay chỉ recorded?

Anh chị:
   1. 2.99M course + 9.9M VIP cohort
   2. FB ads (test budget 5M/tháng)
   3. 800 subscriber
   4. Live được, 90 phút/tuần

🤖 Attraction Agent: Perfect. Em build webinar funnel...

   🎯 FUNNEL: Dropship Mastery Webinar Launch

   PRE-LAUNCH (Tuần -2 đến -1):
   - 5 FB Reel teaser case study học viên cũ
   - Email list warm: "Workshop free coming"
   - Build landing page register webinar

   REGISTER PHASE (5 ngày):
   - FB ads → register page (target: 500 đăng ký, CPL 30K)
   - Email confirm + reminder 3 emails

   WEBINAR LIVE (90 phút):
   - 60 phút value (case study + framework)
   - 30 phút pitch course 2.99M (early bird 1.99M)
   - Q&A 15 phút + checkout link active
   - Expected: 200 attend live × 8% buy = 16 sale

   POST-WEBINAR (3 ngày):
   - Email Day 1: Replay + bonus expire
   - Email Day 2: FAQ + objection handler
   - Email Day 3 (cart close): Last chance
   - Expected: +10 sale từ replay

   💰 ESTIMATE:
   - Ad spend: 15M (500 register × 30K)
   - Revenue: 26 sale × 1.99M = 51.7M
   - VIP upsell: 3 × 9.9M = 29.7M
   - Total: 81.4M | ROAS: 5.4x
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Quá nhiều step (7+) trong funnel | Mỗi step mất 20% traffic → cuối còn rất ít | Stick to 3-5 step max (TOFU + MOFU + BOFU + 1-2 upsell) |
| Cho 2 CTA ở 1 step | Khách bối rối, không click cái nào | Mỗi step 1 CTA rõ ràng (download / register / buy) |
| Không có nurture sequence (chạy ads thẳng sales page) | Cold traffic không convert (< 1%) | Add MOFU email 3-5 emails warm trước khi pitch |
| Sales page không match angle ad | Ad promise X, sales page nói Y → bounce | Đảm bảo headline sales page = headline ad |
| Tech stack quá phức tạp (5+ tools) | Setup tốn 1 tuần, bug nhiều | Stick to 3-4 tools max (Vercel + SePay + Telegram + Email) |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Funnel quá complex (10+ step) | Re-run: `/agent-funnel design simple [type]` để agent simplify |
| Không biết conversion benchmark có realistic không | Check workflows/attraction-content-workflow.md có conversion table |
| Tech stack đề xuất không có VN support | Specify: `/agent-funnel design [type] VN-friendly tools only` |
| Funnel evergreen mà không có email automation | Pair với `/agent-lead-magnet email-sequence` để build automation |

### 🎓 Pro tips

- **Map funnel HIỆN TẠI trước khi design mới** — `/agent-funnel map` để biết leak ở đâu
- **Test free traffic trước paid** — DM 50 prospects, nếu 5 mua → scale với ads
- **Email sequence > 1 mass email** — drip 5 emails over 7 days convert 3-5x hơn 1 mass blast
- **Tripwire (99-299K) giữa lead magnet và core** — khách paid 1 lần rồi sẽ paid lần 2 dễ hơn
- **Track UTM** mỗi step để biết exact drop-off — Excel/Sheets đủ, không cần GA

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-content [platform]`** | Build content TOFU thu hút traffic vào funnel |
| **`/agent-lead-magnet [type]`** | Build lead magnet cho MOFU capture |
| **`/agent-sales-page`** | Build sales page cho BOFU convert |
| **`/agent-copy email-sequence`** | Write 5-7 email nurture sequence |
| **`/agent-analytics`** | Track conversion từng step sau khi launch funnel |

### 📐 Workflow integration

```
Attraction & Content Workflow (Day 3-5):
  /agent-offer [sản phẩm]
       ↓
  /agent-funnel design [type]  ← anh chị đang ở đây
       ↓
  /agent-content [platform] batch  (TOFU)
       ↓
  /agent-lead-magnet [type]  (MOFU)
       ↓
  /agent-sales-page  (BOFU)
       ↓
  /agent-deploy → Launch traffic
```

---

<a id="ga4-md"></a>

## 📋 /agent-ga4

---
description: Analyze GA4 data — sessions, conversions, funnel drop-off, attribution
argument-hint: [report-type]
---
Read GA4 data (CSV export or API in v2) and generate actionable insights.

<args>$ARGUMENTS</args>

## Actions
- `daily` - Yesterday's snapshot (sessions, conversions, top channels)
- `weekly` - WoW comparison + trends
- `funnel` - Funnel drop-off analysis (where users abandon)
- `attribution` - Compare first-touch vs last-touch vs data-driven
- `cohort` - Retention analysis by acquisition channel

## Process
1. Activate Ads Agent
2. Use GA4 Integration skill
3. Parse pasted CSV data (v1.0) or pull from GA4 Data API (v2.0)
4. Output: Insights report with specific actions

## Examples
- `/agent-ga4 daily [paste CSV]` — Yesterday's performance snapshot
- `/agent-ga4 funnel [paste data]` — Identify funnel bottleneck
- `/agent-ga4 attribution last-30-days` — Compare attribution models
- `/agent-ga4 weekly` — WoW performance review

## Tips
- v1.0 requires CSV export from GA4 — paste between `[GA4 DATA]` and `[/GA4 DATA]`
- Set GA4 property timezone to "Asia/Ho_Chi_Minh" or reports off by 12 hours
- Reconcile with SePay — GA4 may show 5-10% fewer conversions (ad blockers)
- Set up conversion events FIRST — without proper events, GA4 data is useless

## ✅ Next Step

After GA4 setup + conversions marked:
1. **`/agent-tracking-audit`** — Verify GA4 conversions match Meta + TikTok + SePay
2. **`/agent-analytics`** — Pull initial baseline data từ GA4
3. **`/agent-daily-report`** — Setup automated daily report từ GA4 data

→ **Full workflow chain**: `/agent-integration` → **`/agent-ga4`** → `/agent-tracking-audit` → `/agent-analytics` → `/agent-daily-report`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-ga4` giúp anh chị **analyze GA4 data** (sessions, conversions, funnel drop-off, attribution) → actionable insights. GA4 là "source of truth" cho cross-channel attribution — Meta/TikTok ROAS biased về their platform, GA4 neutral.

Ads Agent sẽ analyze:
- **Sessions + acquisition channels** (organic vs paid vs direct)
- **Conversion events** (purchase, lead, signup)
- **Funnel drop-off** (view → cart → checkout → purchase)
- **Attribution model comparison** (first-touch vs last-touch vs data-driven)
- **Cohort retention** by acquisition channel
- **VND revenue** tracking với correct currency

### ⏱️ Thời gian

**15-30 phút** per analysis (daily) hoặc **45-60 phút** weekly review

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Daily check yesterday's snapshot (5 phút)
- Weekly WoW comparison + trend
- Identify funnel bottleneck (where users abandon)
- Compare attribution models (first vs last vs data-driven)
- Reconcile với SePay revenue

❌ **KHÔNG dùng khi:**
- Conversion events chưa marked (set up trước trong GA4 Admin)
- < 100 sessions/day (data quá ít, noise > signal)
- Timezone chưa set "Asia/Ho_Chi_Minh" (reports off by 12 hours)

### 🚀 Step-by-step walkthrough

**Bước 1: Verify GA4 conversion setup**

Vào GA4 Admin:
1. Events → Mark events as Conversions
   - `purchase` (mandatory)
   - `add_to_cart` (recommended)
   - `initiate_checkout` (recommended)
   - `cta_buy_click` (optional)
2. Data Streams → Verify timezone = Asia/Ho_Chi_Minh
3. Data Streams → Set currency = VND

**Bước 2: Export data**

Option A: Manual export (v1.0)
1. Reports → Snapshot hoặc Explore
2. Set date range last 7 ngày
3. Export → CSV → Open → Copy

Option B: API pull (v2.0)
- Service Account credentials đã setup
- Agent auto-pull via API

**Bước 3: Run command với data**

```
/agent-ga4 daily
[Paste CSV data]
```

Or:
```
/agent-ga4 funnel last-30-days
```

**Bước 4: Đọc insights report**

```
📊 GA4 ANALYSIS — Last 7 days (15-21/05/2026)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📈 OVERVIEW
- Sessions: 4,520 (+18% WoW)
- Users: 3,890 (+22% WoW)
- Conversions (purchase): 32
- Revenue: 47.2M VND
- Conv rate: 0.71%
- AOV: 1.475M VND

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 ACQUISITION CHANNELS

Channel        | Sessions | Conversions | Revenue
─────────────────────────────────────────────
Paid Social    | 2,100    | 18 (56%)    | 26.5M
Direct         | 800      | 8 (25%)     | 11.8M
Organic Search | 720      | 4 (12%)     | 5.9M
Referral       | 480      | 2 (6%)      | 3M
Email          | 220      | 0           | 0

💡 Insight: Email channel 0 conversions — không setup tracking hoặc 
   email subscribers chưa nurture đúng. Action: /agent-content email-nurture

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📉 FUNNEL DROP-OFF (5-step)

Step               | Users | Drop-off | %
────────────────────────────────────────
view_item          | 3,890 | -        | 100%
add_to_cart        | 580   | 85%      | 14.9%
initiate_checkout  | 180   | 69%      | 4.6%
add_payment_info   | 56    | 69%      | 1.4%
purchase           | 32    | 43%      | 0.82%

🚨 BIGGEST DROP-OFF: view_item → add_to_cart (85%)
   Root cause: User see page but not convinced
   Fix: 
   - /agent-clarity heatmap (verify scroll depth)
   - /agent-copy rewrite (stronger CTA)
   - /agent-sales-page audit

⚠️ SECONDARY: add_payment_info → purchase (43%)
   Root cause: Payment friction
   Fix: /agent-clarity audit /checkout

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔀 ATTRIBUTION MODEL COMPARISON

Model               | Paid Social Revenue
────────────────────────────────────────
First-touch         | 35.2M (75%)
Last-touch          | 22.1M (47%)
Data-driven         | 28.5M (60%)

💡 Insight: First-touch overweights paid social.
   Last-touch underweights — paid social DRIVES discovery,
   không capture final click.
   Recommend: Optimize với Data-driven model — most balanced.
```

**Bước 5: Reconcile với SePay**

```
GA4 Revenue: 47.2M
SePay Revenue: 52.8M
Gap: 5.6M (10.6%)

Normal gap 5-10% (ad blockers, cookie consent decline).
> 15% = real issue, check /agent-tracking-audit.
```

**Bước 6: Action items**

```
Top 3 Actions từ analysis:
1. Fix email tracking → /agent-tracking-event add email_click
2. Reduce view→cart drop-off → /agent-clarity sales-page
3. Switch attribution model → GA4 Admin → Data-driven
```

### 💡 Real-world example

```
Anh chị: /agent-ga4 funnel last-30-days
[Paste data]

🤖 Ads Agent: Em phân tích funnel 30 ngày...

   🎯 KEY INSIGHT: Mobile vs Desktop split
   
   Mobile:
   - 71% traffic
   - 0.42% conversion rate ❌
   - AOV: 1.42M VND
   
   Desktop:
   - 29% traffic
   - 1.85% conversion rate ✅ (4x mobile)
   - AOV: 1.51M VND
   
   💡 Mobile undermonetized 4x vs desktop.
   Lost revenue estimate: 12-15M VND/month
   
   ROOT CAUSES (cross-ref Clarity):
   1. Mobile CTA below fold
   2. Pricing table not responsive
   3. Checkout form fields too cramped
   
   PRIORITY ACTIONS:
   1. /agent-clarity audit /agent-sales-page (focus mobile)
   2. /agent-copy rewrite mobile-first sections
   3. /agent-tracking-codes preview → A/B test mobile redesign
   4. Re-measure 7 ngày sau → expect +50-80% mobile conv
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Conversion events chưa marked trong GA4 Admin | Data useless, không có conversions tracked | LUÔN mark purchase + add_to_cart + checkout as Conversions |
| Timezone wrong (default UTC) | Reports off 12 hours, daily report sai ngày | GA4 Admin → Data Streams → Asia/Ho_Chi_Minh |
| Currency default USD | Revenue display wrong, conversion value sai | Set currency = VND trong Property settings |
| Compare attribution không hiểu model | Sai decision allocate budget | Đọc kỹ — first-touch overweights top-funnel, last-touch overweights bottom |
| Không reconcile với SePay | Data drift, không biết khi nào broken | Weekly reconcile GA4 vs SePay, gap > 15% = issue |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| GA4 không thấy conversions | Verify event marked as Conversion + cookie consent accept |
| Revenue wrong currency | Property settings → Currency = VND |
| Sessions tăng vọt bất thường | Bot traffic — filter trong GA4 Admin → Data Filters |
| API pull fail | Service Account credentials expire — re-generate |
| Funnel report empty | Setup Funnel exploration trong GA4 Explore manually |

### 🎓 Pro tips

- **Daily 5-phút check** sáng — yesterday's snapshot, catch anomaly sớm
- **Weekly 45-phút deep dive Sunday** — full WoW + funnel + attribution
- **Reconcile SePay weekly** — gap < 10% = healthy, > 15% = investigate
- **Save weekly reports** — quarterly trend analysis
- **Cross-reference với Clarity** — GA4 says "what", Clarity says "why"

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-clarity`** | Deep-dive UX khi funnel drop-off > 30% |
| **`/agent-tracking-audit`** | Verify GA4 conversions match Meta + TikTok + SePay |
| **`/agent-analytics`** | Cross-platform analytics (social + GA4) |
| **`/agent-daily-report`** | Automated daily report từ GA4 |
| **`/agent-weekly-review`** | Sunday review includes GA4 insights |

### 📐 Workflow integration

```
GA4 Daily/Weekly Rhythm:
  Morning 9 AM:
       ↓
  /agent-ga4 daily [yesterday snapshot]
       ↓
  Identify any anomaly → action immediate
       ↓
  Weekly Sunday 8 PM:
       ↓
  /agent-ga4 weekly + /agent-ga4 funnel + /agent-ga4 attribution
       ↓
  Cross-ref /agent-clarity insights
       ↓
  /agent-weekly-review (orchestrator pulls all data)
       ↓
  Decisions executed Monday
```

---

<a id="integration-md"></a>

## 📋 /agent-integration

---
description: Setup, check, or status of ads tracking + API integration (gate before Ads Agent analysis)
argument-hint: [check / setup / status]
---
Setup tracking pixels + API tokens for Ads Agent. Without this, Ads Agent gives generic advice instead of real data analysis.

<args>$ARGUMENTS</args>

## Actions
- `check` - Run full gate check (4 stages: tracking install → validated → integration → data access)
- `setup` - Guide through full setup (tracking pixels + API tokens + Chrome extension)
- `status` - Quick status report of current configuration
- `test` - Test data pull from each configured platform
- `codes [platform]` - Output pixel code snippets ready to copy (meta / tiktok / ga4 / clarity / all)
- `event [name] [platform]` - Generate specific event tracking code (e.g., purchase, view_item)
- `rotate` - Token rotation reminders (run quarterly)

## Process
1. Activate Ads Agent
2. Use ads-integration skill
3. Run gate protocol:
   - Stage 1: Tracking installed (4 pixels in `<head>`)?
   - Stage 2: Tracking validated (E2E test confirmed)?
   - Stage 3: Integration configured (tokens + Chrome ext)?
   - Stage 4: Data access verified (can pull data)?
4. Block analysis until all 4 stages pass
5. Output: Status report + next actions

## Examples
- `/agent-integration check` — Full gate check before first analysis
- `/agent-integration setup` — Walk through complete setup (2 hours active + token wait time)
- `/agent-integration status` — Quick check what's configured
- `/agent-integration test` — Verify data pulls working
- `/agent-integration codes all` — Output all 4 pixel codes for copy/paste
- `/agent-integration codes meta` — Just Meta Pixel snippets
- `/agent-integration codes tiktok` — Just TikTok Pixel snippets
- `/agent-integration codes ga4` — Just GA4 snippets
- `/agent-integration codes clarity` — Just Clarity snippets
- `/agent-integration event purchase meta` — Generate Meta Purchase event code
- `/agent-integration event view_item all` — Generate view_item code for all 4 platforms
- `/agent-integration rotate` — Reminder to rotate tokens (every 90 days)

## Tips
- Run `/agent-integration setup` BEFORE any `/agent-fb-ads`, `/agent-tiktok-ads`, `/agent-ga4`, `/agent-clarity` command
- TikTok Marketing API approval takes 5-10 business days — start early
- Store tokens in Apps Script Properties or .env — never in chat or git
- Validate E2E with 10k VND test transaction before launching real ads
- Re-check integration weekly (some tokens expire)
- Use `/agent-integration status` anytime to see what's configured
- `/agent-integration codes [platform]` — anh paste codes ngay vào landing page khi cần
- Em sẽ hỏi anh ID cụ thể (GA4 Measurement ID, Pixel IDs, etc.) rồi customize code cho anh
- Server-side tracking (Conversions API) recommended khi spend > 30M VND/tháng — em có code sẵn cho Apps Script

## ✅ Next Step

After integration check passes:
1. **`/agent-ga4`** — Setup GA4 dashboard + mark conversions
2. **`/agent-tracking-audit`** — Quarterly audit để catch drift
3. **`/agent-clarity`** — Verify Clarity recording sessions correctly
4. **`/agent-fb-ads`** — Launch ads (CAPI sẵn sàng cho iOS 14.5+)

→ **Full workflow chain**: `/tracking events` → **`/agent-integration`** → `/agent-ga4` → `/agent-tracking-audit` → `/agent-fb-ads`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-integration` là **gate command** — verify ALL tracking + API setup hoàn chỉnh trước khi Ads Agent có thể analyze real data. Without integration check pass, Ads Agent chỉ có generic advice, không phải data-driven.

4-stage gate check:
- **Stage 1: Tracking installed** — 4 pixels trong `<head>` của all pages
- **Stage 2: Tracking validated** — E2E test confirms events fire đúng
- **Stage 3: Integration configured** — API tokens + Chrome ext setup
- **Stage 4: Data access verified** — can pull data từ FB / TikTok / GA4 / Clarity

Block analysis until all 4 stages pass.

### ⏱️ Thời gian

**2 hours active** + 5-10 days wait (TikTok API approval)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- BEFORE any `/agent-fb-ads`, `/agent-tiktok-ads`, `/agent-ga4`, `/agent-clarity` lần đầu
- Quarterly check để catch drift
- Sau khi rotate tokens (every 90 days)
- Onboarding team mới — verify setup correct

❌ **KHÔNG dùng khi:**
- Đã pass tuần này rồi (chỉ chạy `/agent-integration status` để check nhanh)
- Trong middle của debug cụ thể (dùng `/agent-integration test`)

### 🚀 Step-by-step walkthrough

**Bước 1: Run full check lần đầu**

```
/agent-integration setup
```

Agent guide qua flow 2-hour:

**Stage 1: Tracking pixels (30 phút)**
```
[A] Cài Meta Pixel
- Vào Events Manager → Get Pixel ID
- Copy code → paste vô landing/<head>

[B] Cài GA4
- Admin → Data Streams → Get Measurement ID (G-XXX)
- Copy code → paste

[C] Cài TikTok Pixel
- Ads Manager → Events → Get Pixel ID
- Copy code

[D] Cài Clarity
- clarity.microsoft.com → Get Project ID
- Copy code

→ Run /agent-tracking-codes để inject auto
```

**Stage 2: Validate E2E (30 phút)**
```
Test transaction 10K VND:
1. Mở landing page incognito
2. Click "Mua ngay" → fire add_to_cart
3. Vô checkout → fire initiate_checkout
4. Pay 10K test VND
5. Verify thank-you page → fire purchase

Check 4 helpers:
- Meta Pixel Helper: 5 events fired
- GA4 DebugView: 5 events captured
- TikTok Pixel Helper: 5 events
- Clarity Live: session recorded

Verify Meta Events Manager + GA4 + TikTok Events Manager:
- All 3 show Purchase với value=10000 VND
```

**Stage 3: API tokens (60 phút active + 5-10 days TikTok wait)**
```
[A] Meta Marketing API token
- developers.facebook.com → My Apps
- Create system user → grant Marketing API
- Generate long-lived token

[B] TikTok Marketing API
- ads.tiktok.com/marketing_api/
- Create app → submit for review
- ⏳ Wait 5-10 business days

[C] GA4 Data API
- Service account in GCP
- Grant Viewer access to GA4 property

[D] Chrome extension (Clarity Live)
- Install Microsoft Clarity Chrome ext

Store tokens trong Apps Script Properties hoặc .env
```

**Stage 4: Test data pull**
```
/agent-integration test

Agent test pull từ each platform:
✅ Meta: Last 7 days spend pulled
✅ TikTok: Pending approval, retry sau
✅ GA4: Last 7 days sessions pulled
✅ Clarity: Session recordings accessible
```

**Bước 2: Check status anytime**

```
/agent-integration status
```

Quick output:
```
INTEGRATION STATUS — 22/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Stage 1: Tracking installed ✅
Stage 2: Validated E2E ✅
Stage 3: API configured ✅ (3/4 — TikTok pending)
Stage 4: Data access ⚠️ (TikTok blocked)

Ready cho:
- /agent-fb-ads ✅
- /agent-ga4 ✅
- /agent-clarity ✅
- /agent-tiktok-ads ❌ (đợi approval)

Token rotation due: 22/08/2026 (3 months)
```

**Bước 3: Output codes ready-to-paste**

```
/agent-integration codes meta
```

Agent output Meta Pixel snippets với anh chị's IDs filled in — copy paste ngay vô landing.

### 💡 Real-world example

```
Anh chị: /agent-integration setup

🤖 Ads Agent: Em guide setup full integration. Em chia 4 stages, 
   tổng 2 hours active work + 5-10 days TikTok approval wait.
   
   Anh chị có đủ thời gian dedicated 2 hours không? Em recommend
   ngồi 1 lần làm hết, không break.

Anh chị: Có — em ngồi 2 tiếng giờ

🤖 Ads Agent: Perfect. Stage 1: Install 4 pixels.
   
   Anh chị mở Chrome → vào Events Manager (FB Business)...
   [step-by-step guide]
   
   Khi xong, paste 4 IDs cho em:
   - Meta Pixel ID:
   - GA4 Measurement ID:
   - TikTok Pixel ID:
   - Clarity Project ID:

Anh chị: [paste 4 IDs]

🤖 Ads Agent: ✅ Stage 1 done. Em chạy /agent-tracking-codes auto inject.
   
   Bây giờ Stage 2: E2E test với 10K VND transaction.
   Anh chị có SePay setup chưa? Tạo invoice 10K, anh chị scan QR pay 10K,
   verify thank-you page → fire Purchase event với value=10000.
   ...
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip `/agent-integration check` trước /agent-fb-ads | Ads Agent give generic advice, không actionable | LUÔN run `/agent-integration check` trước first /agent-fb-ads |
| Không validate E2E (skip Stage 2) | Pixel cài nhưng không fire — không biết | E2E test 10K transaction mandatory |
| Store API tokens trong chat hoặc git | Token leak, account hijack risk | Apps Script Properties hoặc `.env`, never plaintext |
| Skip token rotation | Token expire → ads optimize bị block | Schedule reminder mỗi 90 ngày |
| TikTok pending approval → skip TikTok entirely | Miss platform có 30-50% Gen Z audience | Submit API request EARLY (week 1) — không đợi cần mới apply |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Stage 1 fail (pixel không cài) | Re-run `/agent-tracking-codes` |
| Stage 2 fail (E2E broken) | Debug từng platform — check 4 helpers riêng |
| Meta token expire | Generate new long-lived token, update vô properties |
| TikTok API pending > 14 days | Email TikTok support, provide use case |
| GA4 Data API permission denied | Re-grant Service Account access trong GA4 Admin |

### 🎓 Pro tips

- **Submit TikTok API early** — week 1 of project, không đợi cần mới apply (lose 1-2 weeks)
- **Setup CAPI server-side** khi spend > 30M VND/tháng — iOS 14.5+ mất 30-40% events without
- **Run `/agent-integration check` weekly** — quick health check, catch silent failures
- **Tokens rotate quarterly** — schedule trong calendar, không skip
- **`/agent-integration codes [platform]`** output ready-to-paste codes — save time copy/paste

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-codes`** | Cài 4 pixels (Stage 1) |
| **`/agent-tracking-event`** | Add specific events sau pixels ready |
| **`/agent-ga4`** | Configure GA4 conversions sau Stage 4 pass |
| **`/agent-tracking-audit`** | Quarterly audit catch drift |
| **`/agent-fb-ads`** | LAUNCH ads sau /agent-integration check ✅ green |

### 📐 Workflow integration

```
Project Setup Phase (Week 1-2):
  /agent-landing-page (build HTML)
       ↓
  /agent-deploy (Vercel)
       ↓
  /agent-integration setup  ← anh chị đang ở đây (2 hours active)
       ↓
  /agent-tracking-codes (Stage 1)
       ↓
  E2E test 10K VND (Stage 2)
       ↓
  Apply API tokens — ⏳ TikTok approval 5-10 days
       ↓
  /agent-integration test (Stage 4)
       ↓
  /agent-integration check (final gate)
       ↓
  GREEN LIGHT cho:
  - /agent-fb-ads
  - /agent-tiktok-ads
  - /agent-ga4
  - /agent-clarity
```

---

<a id="landing-page-md"></a>

## 📋 /agent-landing-page

---
description: Build a deployable landing page with Tailwind CSS
argument-hint: [product-type] [style]
---
Build a complete, deployable HTML landing page.

<args>$ARGUMENTS</args>

## Product Types
- `service` - Service business landing page
- `course` - Online course / education
- `saas` - SaaS / software tool
- `ecommerce` - E-commerce product page
- `lead-magnet` - Lead capture / email list
- `event` - Event / webinar registration

## Style Options
- `minimal` - Clean, single-column layout
- `bold` - High-contrast, statement design
- `elegant` - Serif fonts, luxury feel
- `tech` - Modern, startup aesthetic
- `warm` - Friendly, approachable

## Process
1. Activate Conversion Agent
2. Use Landing Page Builder skill
3. Select design system (colors, fonts, pattern) from design data
4. Generate complete HTML with Tailwind CSS
5. Output: Ready-to-deploy single HTML file

## Examples
- `/agent-landing-page service minimal` — Build a clean service landing page with hero, features, pricing, FAQ
- `/agent-landing-page course bold` — Create a bold online course sales page with testimonials and payment QR
- `/agent-landing-page saas tech` — Generate a modern SaaS landing page with demo section and pricing tiers

## ✅ Next Step

After building landing page HTML:
1. **`/agent-payment-embed [pattern]`** — Embed SePay VietQR payment vào landing page
2. **`/agent-deploy vercel`** — Deploy HTML lên Vercel để có URL công khai
3. **`/tracking codes`** — Inject 4 pixels vào HTML trước khi deploy

→ **Full workflow chain**: `/agent-sales-page` → `/agent-copy` → **`/agent-landing-page`** → `/agent-payment-embed` → `/agent-deploy` → `/tracking codes`
- `/agent-landing-page ecommerce` — Build an e-commerce product page with before/after and payment embed

## Tips
- Start with the template in `skills/landing-page-builder/templates/` and customize
- Always include SePay QR payment section for Vietnamese market
- Deploy instantly with `/agent-deploy vercel` after building

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-landing-page` giúp anh chị **build 1 HTML landing page hoàn chỉnh** (single file, Tailwind CSS) — sẵn sàng deploy lên Vercel chỉ với 1 file.

Conversion Agent sẽ tự build:
- **Hero section** với headline + CTA
- **Features / Benefits** stack
- **Social proof** (testimonials, logos)
- **Pricing** + SePay QR payment
- **FAQ** + objection handling
- **Footer** với contact + Zalo link

### ⏱️ Thời gian

**15-30 phút** cho 1 landing page chuẩn — sau đó customize chi tiết thêm 30-60 phút

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có `/agent-sales-page` outline → cần convert thành HTML deployable
- Cần page nhanh cho campaign FB Ads (chạy trong 24h)
- Build A/B test variants (vd: minimal vs bold)
- Tạo lead magnet landing page (opt-in form)

❌ **KHÔNG dùng khi:**
- Cần multi-page site (blog, dashboard) — dùng Next.js/Astro thay vào
- Site cần backend phức tạp (login, DB) — landing page chỉ là 1 file HTML

### 🚀 Step-by-step walkthrough

**Bước 1: Pick product type + style**

```
/agent-landing-page course bold
```

→ Product types:
- `service` - dịch vụ (vd: design, consulting)
- `course` - khoá học online
- `saas` - tool software
- `ecommerce` - sản phẩm vật lý
- `lead-magnet` - thu lead opt-in
- `event` - webinar/workshop

→ Styles:
- `minimal` - clean, single column
- `bold` - high-contrast, statement
- `elegant` - serif, luxury
- `tech` - modern startup
- `warm` - friendly approachable

**Bước 2: Agent ask 5-7 câu qualify**

Ví dụ:
> 🤖 Conversion Agent: Em build landing cho course "IELTS Speaking 7.0 30 ngày". Em cần thêm:
> 1. Headline anh chị muốn dùng? (vd: "Đạt IELTS Speaking 7.0 trong 30 ngày")
> 2. Price + bumps? (699K main + 199K bump?)
> 3. Số testimonials anh chị có? (>3 hay <3?)
> 4. Brand colors? (em đề xuất theme `bold` = đen-vàng)
> 5. CTA chính? ("Đăng ký ngay" hay "Nhận voucher 30%"?)

**Bước 3: Agent generate HTML**

→ Output là 1 file `landing.html`:
- Tailwind CDN inline
- Responsive (mobile-first)
- Lazy load images
- SEO meta tags
- OpenGraph cho FB/Zalo preview

**Bước 4: Customize sections**

Anh chị có thể ask:
- "Đổi hero image"
- "Thêm 1 section comparison table"
- "Sửa CTA color sang đỏ"

**Bước 5: Embed payment + deploy**

```
/agent-payment-embed pricing
/agent-deploy vercel
```

### 💡 Real-world example

**Input:**
```
/agent-landing-page course bold
```

**Conversation flow:**
```
Anh chị: /agent-landing-page course bold

🤖 Conversion Agent: Em build landing course style bold. Cần info:
   1. Tên course?
   2. Pain point chính + transformation?
   3. Price + value stack?
   4. Số module + thời lượng?
   5. Có video sales letter chưa?
   6. Color preference?

Anh chị: 
   1. IELTS Speaking 7.0 trong 30 ngày
   2. Sợ nói tiếng Anh → tự tin speak fluent
   3. 699K main + 199K bump (full sample answers)
   4. 8 modules, 12h video
   5. Có VSL 90s
   6. Đen-vàng (bold)

🤖 Conversion Agent: OK em gen landing.html ngay (1500 lines)
   [Output HTML]
   
   ✅ Sections included:
   - Hero với VSL embed + countdown
   - 8 modules breakdown
   - 6 testimonials carousel
   - Pricing card với SePay QR slot
   - 12 FAQ
   - Sticky CTA mobile
   
   Anh chị test xong → chạy /agent-payment-embed → /agent-deploy.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip qualify questions → output generic | Page không convert vì copy chung chung | Trả lời chi tiết 5-7 câu agent hỏi |
| Quên test mobile | 70%+ traffic là mobile → bị bounce vì layout vỡ | Mở Chrome DevTools → Toggle mobile → check responsive |
| Không có VSL/image hero | Hero trống trải, giảm conversion 30%+ | Add tối thiểu 1 image hoặc 1 short video 30-60s |
| Quá nhiều CTA khác nhau | Khách rối, không biết click đâu | Stick với 1 CTA chính + 1 CTA phụ (Zalo chat) |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| HTML output quá dài, không render | Split sections → save từng phần → ghép sau |
| Tailwind classes không hiệu lực | Verify CDN `<script src="https://cdn.tailwindcss.com">` ở đầu file |
| Mobile layout vỡ | Check `viewport` meta tag + responsive classes (`md:`, `lg:`) |
| QR section trống | Chạy `/agent-payment-embed pricing` để fill slot QR |

### 🎓 Pro tips

- **Build 2 variants** (minimal vs bold) → A/B test FB Ads 7 ngày → keep winner
- **Add countdown timer** cho launch offer — boost urgency, +10-15% conversion
- **Lazy load images** dưới fold — Lighthouse score 90+, ads cheap hơn
- **Embed Zalo chat widget** ở góc phải — khách hỏi nhanh → close deal cao hơn
- **Pre-fill OpenGraph** với brand image — preview trên FB/Zalo đẹp, CTR cao hơn

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-payment-embed`** | Embed SePay VietQR vào pricing section |
| **`/agent-deploy`** | Push HTML lên Vercel để có URL |
| **`/tracking codes`** | Inject 4 pixels (GA4 + Meta + TikTok + Clarity) |
| **`/agent-sales-page`** | Build sales page blueprint trước khi convert thành HTML |

### 📐 Workflow integration

```
Day 3 Build Sequence:
  /agent-sales-page (blueprint outline)
       ↓
  /agent-copy (sections copy)
       ↓
  /agent-landing-page  ← anh chị đang ở đây
       ↓
  /agent-payment-embed (VietQR)
       ↓
  /agent-deploy (Vercel)
       ↓
  /tracking codes (pixels)
       ↓
  [Live - bắt đầu chạy ads]
```

---

<a id="lead-magnet-md"></a>

## 📋 /agent-lead-magnet

---
description: Create lead magnets and landing pages
argument-hint: [type]
---
Create a lead magnet with landing page.

<args>$ARGUMENTS</args>

## Types
- `ebook` - Create ebook outline + content
- `checklist` - Create actionable checklist
- `template` - Create fill-in template
- `landing` - Create landing page copy
- `email-sequence` - Create welcome email sequence

## Process
1. Activate Attraction Agent
2. Use Lead Magnet Builder skill
3. Create lead magnet + landing page + email sequence
4. Output: Complete lead generation assets

## Examples
- `/agent-lead-magnet checklist social media` — Create an actionable social media audit checklist
- `/agent-lead-magnet ebook email marketing` — Build an ebook outline + content on email marketing basics
- `/agent-lead-magnet template business plan` — Generate a fill-in-the-blank business plan template

## Tips
- Solve one specific problem — narrow beats broad for opt-in rates
- Keep it consumable in under 5 minutes; long PDFs get downloaded but never read
- Always include a CTA to your paid offer on the last page

## ✅ Next Step

After creating lead magnet:
1. **`/agent-landing-page [type]`** — Build opt-in landing page để capture emails với lead magnet này
2. **`/agent-sales-page`** — Build sales page cho main offer (mention trong lead magnet CTA)
3. **`/agent-content`** — Tạo content promote lead magnet trên FB/IG/TikTok

→ **Full workflow chain**: `/agent-funnel` → `/agent-content` → **`/agent-lead-magnet`** → `/agent-landing-page` → `/agent-sales-page` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-lead-magnet` giúp anh chị **build asset miễn phí** (ebook / checklist / template / email sequence) để **đổi email người lạ** — chuyển traffic anonymous thành email list ownable.

Attraction Agent sẽ build:
- **Outline + content** của lead magnet (5-15 trang là sweet spot)
- **Landing page copy** opt-in (headline + 3 bullet benefits + form)
- **Thank-you page** copy với CTA về tripwire/core offer
- **Welcome email sequence** 3-7 emails nurture
- **Visual brief** (hướng dẫn design Canva/Figma)

Email list = **asset duy nhất anh chị OWN** (FB/IG có thể ban tài khoản, email không). Bắt buộc phải có lead magnet để build asset này.

### ⏱️ Thời gian

- **Checklist** (đơn giản nhất): 30-45 phút
- **Template**: 45-60 phút
- **Ebook** (10-15 trang): 90-120 phút
- **Email sequence** (5-7 emails): 60-90 phút
- **Landing page** copy: 30 phút

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Có offer rồi nhưng chưa có email list (most important!)
- Email list < 500 → cần lead magnet attractive để grow nhanh
- Muốn warm cold traffic (FB ads cold → opt-in trước → nurture)
- Trước khi launch sản phẩm — pre-build list 1-2 tháng
- Repurpose nội dung blog/agent-content thành lead magnet bait

❌ **KHÔNG dùng khi:**
- Không có offer core (lead magnet không có CTA về đâu)
- Bán high-ticket 1-1 (10M+) → DM Sales hợp hơn lead magnet
- Đã có list 5K+ engaged → focus convert (`/agent-sales-page`, `/agent-copy email`)

### 🚀 Step-by-step walkthrough

**Bước 1: Chọn type lead magnet**

Type nào convert tốt nhất tùy ngách:
- **`checklist`**: B2B / productivity / fitness (consumable nhanh)
- **`ebook`**: Education / coaching (perceived value cao)
- **`template`**: SaaS / business tool / freelance (action-oriented)
- **`email-sequence`**: Course launch / community (nurture deep)
- **`landing`**: Build opt-in page riêng (pair với 4 type trên)

**Bước 2: Gõ command với type + topic**

```
/agent-lead-magnet checklist 7 ngày fix CV cho dev junior
/agent-lead-magnet ebook Roadmap freelance Upwork dev VN
/agent-lead-magnet template business plan dropshipping
/agent-lead-magnet email-sequence welcome IELTS Speaking 7.0
```

**Bước 3: Agent ask qualify**

> 🤖 Attraction Agent: Em build lead magnet. 4 câu qualify:
> 1. Audience cụ thể: ai (job/tuổi/pain)?
> 2. ONE pain point lớn nhất muốn solve trong lead magnet này?
> 3. Lead magnet này dẫn về sản phẩm gì? (link CTA)
> 4. Anh chị có muốn build email sequence nurture luôn không?

**Bước 4: Agent generate đầy đủ asset**

Output format:

```
📦 LEAD MAGNET PACKAGE: 7-Day CV Fix Checklist for Dev Junior
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📄 LEAD MAGNET CONTENT (Checklist 7 trang):

Trang 1: Cover + Intro
"Em đã review 500+ CV dev junior VN, đây là exact 7-day fix
 để CV anh chị pass screening của top tech VN."

Trang 2-8: 7 ngày, mỗi ngày 1 fix
Day 1: Rewrite headline (template + 3 ví dụ before/after)
Day 2: Quantify achievements (formula + 5 ví dụ)
Day 3: Fix tech stack section (list 20 keyword ATS detect)
Day 4: Add side projects (mini-template)
Day 5: Update LinkedIn match CV
Day 6: Get 2 references
Day 7: Send + track response (Google Sheet template)

🎯 LANDING PAGE COPY:

Headline:
"7-Day CV Fix dành cho Dev Junior VN
 (em đã help 500+ dev pass FPT/VNG/Momo screening)"

Subhead:
"Free checklist 7 trang — download xong áp dụng ngay,
 KHÔNG cần học theory 100 trang"

3 Bullet benefits:
✅ Exact template headline được hire mention nhiều nhất
✅ Formula quantify achievement (dù chưa có exp)
✅ List 20 keyword ATS auto-pass

CTA Button: "📥 LẤY FREE CHECKLIST"
Form: Email + (optional) First name

🙏 THANK-YOU PAGE:
"Xong! Checklist đang ở email anh chị (check spam nếu sau 2 phút
 chưa thấy).

 Trong lúc chờ, em có 1 offer bí mật chỉ dành cho người mới
 download checklist: Khoá Upwork Mastery -50% (1.49M thay vì
 2.99M) — chỉ trong 30 phút tới."

[Button: XEM OFFER 50% OFF]

📧 EMAIL SEQUENCE (5 emails):

Email 1 (Day 0): "Checklist đây + 1 tip bonus"
   → Deliver PDF + 1 nugget value extra

Email 2 (Day 1): "Em từ junior 10M lương → senior $4K/mo"
   → Story personal, build trust

Email 3 (Day 2): "Lỗi #1 99% dev junior mắc trên CV"
   → Quick value, không pitch

Email 4 (Day 4): "Case study: học viên A từ 0 lên $3K/mo"
   → Social proof + tease offer

Email 5 (Day 7): "Open: Upwork Mastery cohort tháng này"
   → Pitch sales page (15% off cho list)
```

**Bước 5: Design + deploy**

- Design PDF qua Canva (template free đủ chuẩn)
- Landing page: dùng `/agent-landing-page lead-magnet` để generate HTML
- Deploy: `/agent-deploy` lên Vercel
- Email automation: ConvertKit / Mailerlite free tier

### 💡 Real-world example

**Input:**
```
/agent-lead-magnet ebook 10 ngày start dropshipping với 0 vốn
```

**Conversation flow:**
```
Anh chị: /agent-lead-magnet ebook 10 ngày start dropshipping với 0 vốn

🤖 Attraction Agent: 4 câu qualify:
   1. Audience: ai? (job/income/tuổi)
   2. Pain #1: cụ thể họ stuck ở đâu?
   3. Lead magnet dẫn về sản phẩm gì?
   4. Build email sequence luôn không?

Anh chị:
   1. Sinh viên + nhân viên văn phòng 22-30, lương < 15M,
      muốn side hustle
   2. Họ không có vốn, sợ tồn kho, không biết platform nào start
   3. Khoá "Dropship Mastery 2.99M"
   4. Có, 5 email

🤖 Attraction Agent: Em build ebook 12 trang...

   📄 EBOOK: "Dropship 0 Vốn - Lộ Trình 10 Ngày"

   Trang 1: Cover + Promise
   "Em từ nhân viên văn phòng lương 12M → dropship 30M/tháng
    trong 6 tháng, KHÔNG cần vốn ban đầu. Đây là exact 10-day
    roadmap em wish em biết khi mới start."

   Trang 2: 3 myth-busters
   - Myth: "Cần 50M để start" → Thật: 0 đồng
   - Myth: "Phải có kho hàng" → Thật: print-on-demand
   - Myth: "Phải biết design" → Thật: dùng template Canva

   Trang 3-12: 10 ngày, mỗi ngày 1 action:
   Day 1: Chọn niche (framework 5 câu hỏi)
   Day 2: Source supplier (TikTok shop API + Shopee)
   Day 3: Setup TikTok shop (step-by-step screenshot)
   Day 4: List 5 sản phẩm test (template)
   Day 5: Tạo content TikTok đầu tiên
   ...
   Day 10: Scale với budget 100K ads

   🎯 LANDING:
   Headline: "10 Ngày Start Dropship 0 Vốn cho Người Đi Làm
              (em đã help 200+ học viên có sale đầu tiên trong
              tuần 1)"
   CTA: "📥 LẤY FREE EBOOK 12 TRANG"

   📧 EMAIL SEQUENCE 5 emails đầy đủ...
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Lead magnet quá dài (50+ trang) | Download xong không đọc → không có trust → không buy | Stick 5-15 trang, consumable trong 30 phút |
| Promise quá rộng ("Hướng dẫn IELTS từ A-Z") | Opt-in rate thấp (< 10%) | Specific narrow: "50 câu Speaking band 7.0" hơn "IELTS full course" |
| Không có CTA về offer ở cuối ebook | Lead magnet "deadweight", không convert email → buyer | Last 1-2 trang luôn pitch tripwire/core offer |
| Email sequence chỉ deliver, không nurture | Email list "stale", không convert | Build 5+ emails: delivery → story → value → case study → pitch |
| Landing page quá nhiều field (5+) | Conversion rate drop 40% mỗi field thêm | Chỉ ask email (+ optional first name) |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Opt-in rate < 15% (low) | A/B test headline → narrow promise hơn |
| Email open rate < 20% | Re-write subject line ngắn hơn (< 40 chars) + personalize |
| Thank-you page tripwire không convert | Drop giá tripwire xuống 49-199K + add urgency 30 phút |
| Không biết design PDF | Dùng Canva template "Workbook" / "Ebook" free — agent sẽ provide brief |

### 🎓 Pro tips

- **Test 3 lead magnet variations** cùng audience → top 1 scale (FB ad test cheap)
- **Tripwire 49-199K trên thank-you page** = capture 5-10% buyer ngay, offset ad cost
- **Re-send email Day 1 cho non-opener** với subject mới → tăng open rate 30-40%
- **Repurpose 1 ebook = 5 blog post = 10 social post** → 1 effort, 16x output
- **Update lead magnet quarterly** — pain point thay đổi, refresh để stay relevant

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-landing-page lead-magnet`** | Build opt-in landing page HTML deploy được |
| **`/agent-copy email-sequence`** | Refine 5-7 email nurture sequence |
| **`/agent-sales-page`** | Build sales page core offer (mention trong email 5) |
| **`/agent-content`** | Tạo FB/IG content drive traffic về landing page |
| **`/agent-deploy`** | Deploy landing page lên Vercel sau khi build |

### 📐 Workflow integration

```
Attraction & Content Workflow (Day 3-5):
  /agent-funnel design [type]
       ↓
  /agent-content [platform] (TOFU traffic)
       ↓
  /agent-lead-magnet [type]  ← anh chị đang ở đây
       ↓
  /agent-landing-page lead-magnet (opt-in page)
       ↓
  /agent-deploy → /agent-sales-page (nurture → convert)
```

---

<a id="notification-md"></a>

## 📋 /agent-notification

---
description: Set up Telegram order notifications
argument-hint: [step]
---
Configure Telegram bot for order notifications.

<args>$ARGUMENTS</args>

## Steps
- `start` - Begin bot setup from scratch
- `bot` - Create Telegram bot via @BotFather
- `webhook` - Connect SePay webhook to Telegram
- `test` - Send test notification
- `templates` - Get notification message templates

## Process
1. Activate Deliver Agent
2. Use Notification Setup Guide skill
3. Walk through Telegram bot + webhook pipeline setup
4. Output: Working notification pipeline

## Examples
- `/agent-notification start` — Full setup from creating Telegram bot to receiving first alert
- `/agent-notification templates` — Get ready-to-use message templates for payment, delivery, errors
- `/agent-notification webhook` — Connect SePay payment events to your Telegram bot

## Tips
- Create your Telegram bot via @BotFather first — you'll need the bot token for everything else
- Test webhook with ngrok locally before deploying to production
- Group notifications by type (payment, delivery, error) so you can mute non-critical channels

## ✅ Next Step

After setting up notification bot:
1. **`/agent-delivery telegram`** — Setup auto-delivery file/link qua bot khi có đơn
2. **`/agent-deploy`** — Deploy toàn bộ webhook lên Vercel để bot hoạt động 24/7
3. **`/tracking events`** — Add Purchase event để tracking sync với pixel + CAPI

→ **Full workflow chain**: `/agent-payment-setup` → **`/agent-notification`** → `/agent-delivery` → `/agent-deploy` → `/tracking events`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-notification` giúp anh chị **setup Telegram bot** để nhận thông báo real-time khi:
- Khách hàng đặt đơn (payment success)
- Delivery success/fail
- Lead mới opt-in vào funnel
- Error trong webhook (để fix nhanh)

Deliver Agent sẽ hướng dẫn:
- Tạo bot qua **@BotFather** (lấy token)
- Setup bot pipeline kết nối với SePay webhook
- Configure message templates (markdown format)
- Group bot theo loại notification (payment, delivery, error)

### ⏱️ Thời gian

**20-45 phút** cho full setup

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã setup `/agent-payment-setup` xong, cần nhận ping khi có đơn
- Muốn realtime alert thay vì check email mỗi tiếng
- Cần audit trail mọi transaction (Telegram lưu lịch sử)
- Multi-team: invite cofounder/VA vào cùng group để cùng monitor

❌ **KHÔNG dùng khi:**
- Anh chị không dùng Telegram (dùng Zalo OA hoặc email thay vào)
- Đơn quá nhiều (>500/day) → Telegram bị rate limit, dùng Slack hoặc Discord

### 🚀 Step-by-step walkthrough

**Bước 1: Tạo bot qua @BotFather**

```
/agent-notification bot
```

→ Agent hướng dẫn:
1. Mở Telegram → tìm `@BotFather` → start
2. Gõ `/newbot` → đặt tên (vd: `MyShop Order Bot`)
3. Đặt username kết thúc bằng `bot` (vd: `myshop_order_bot`)
4. BotFather trả về **token** dạng `1234567:ABC-xyz...` → copy vào `.env`:
```
TELEGRAM_BOT_TOKEN=1234567:ABC-xyz...
TELEGRAM_CHAT_ID=-1001234567890
```

**Bước 2: Lấy Chat ID của group nhận thông báo**

→ Tạo Telegram group → add bot vào → gõ message bất kỳ → curl:
```
https://api.telegram.org/bot<TOKEN>/getUpdates
```
→ copy `chat.id` (số âm cho group)

**Bước 3: Connect SePay webhook → Telegram**

```
/agent-notification webhook
```

→ Agent gen serverless function:
```js
// /api/sepay-webhook.js
const message = `
🎉 *NEW ORDER*
Order: ${orderId}
Amount: ${amount.toLocaleString()}đ
Product: ${product}
Customer: ${customer}
Time: ${timestamp}
`;
await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
  method: 'POST',
  body: JSON.stringify({
    chat_id: CHAT_ID,
    text: message,
    parse_mode: 'Markdown'
  })
});
```

**Bước 4: Test với fake order**

```
/agent-notification test
```

→ Agent send test message → check group có nhận được không.

**Bước 5: Get notification templates**

```
/agent-notification templates
```

→ Templates cho: New Order, Delivery Success, Delivery Fail, Refund Request, Daily Summary.

### 💡 Real-world example

**Input:**
```
/agent-notification start
```

**Conversation flow:**
```
Anh chị: /agent-notification start

🤖 Deliver Agent: Em setup Telegram bot cho anh chị. Trước hết:
   1. Anh chị đã có Telegram account chưa? (Yes/No)
   2. Muốn dùng cá nhân hay tạo group cho team?
   3. Đã setup SePay webhook chưa hay làm song song?

Anh chị: Yes, group cho team 3 người, SePay đã setup xong

🤖 Deliver Agent: Perfect. Em guide 5 bước:
   
   STEP 1: Tạo bot qua @BotFather (5 phút)
   STEP 2: Tạo group "MyShop Orders" → add bot + 3 members
   STEP 3: Lấy chat_id qua getUpdates API
   STEP 4: Connect SePay webhook → Telegram (em gen code)
   STEP 5: Test với 1 tx 10K → verify ping
   
   Anh chị bắt đầu STEP 1 → báo em token khi xong.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Quên add bot vào group | Bot không gửi được message | Add bot → grant "Send messages" permission |
| Dùng chat_id sai (positive thay vì negative) | Message gửi vào DM cá nhân thay vì group | Group ID luôn bắt đầu bằng `-100...` |
| Hardcode bot token trong HTML | Token leak → spam bot/abuse | Luôn dùng env var, gọi qua serverless function |
| Send markdown không escape ký tự đặc biệt | Message lỗi format hoặc fail send | Escape `_`, `*`, `[`, `]` trong text dynamic |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Bot không phản hồi `/start` | Check token đúng + bot chưa bị blocked |
| `chat not found` error | Re-fetch chat_id qua `getUpdates`, đảm bảo bot trong group |
| Rate limit 429 | Add delay 1s giữa mỗi send, hoặc batch summary mỗi 5 phút |
| Markdown parse error | Switch sang `parse_mode: HTML` thay vì Markdown |

### 🎓 Pro tips

- **Tạo 3 bots riêng**: orders bot, delivery bot, error bot — mute từng bot riêng để không bị noise
- **Pin "Daily Summary" message** mỗi sáng — review nhanh không cần scroll lịch sử
- **Add inline buttons** (Approve/Refund) cho cao cấp — VA xử lý đơn ngay trong Telegram
- **Backup bot token** vào password manager — mất token = mất quyền control bot
- **Log mọi message vào Google Sheet** qua Apps Script — Telegram chỉ giữ 1 năm, Sheet vĩnh viễn

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-delivery telegram`** | Setup bot auto-send file/link khi có đơn |
| **`/agent-deploy`** | Deploy webhook handler lên Vercel để bot 24/7 |
| **`/tracking events`** | Add Purchase event sync với Meta CAPI |
| **`/agent-payment-setup`** | Setup gateway trước (prerequisite) |

### 📐 Workflow integration

```
Day 2 Setup Sequence:
  /agent-payment-setup (SePay gateway)
       ↓
  /agent-notification  ← anh chị đang ở đây
       ↓
  /agent-delivery (auto-send sản phẩm)
       ↓
  /agent-deploy (push webhook lên Vercel)
       ↓
  /tracking events (sync Meta CAPI)
       ↓
  [End-to-end automated funnel]
```

---

<a id="objection-md"></a>

## 📋 /agent-objection

---
description: Handle customer objections effectively
argument-hint: [objection type or text]
---
Get responses for customer objections.

<args>$ARGUMENTS</args>

## Categories
- `price` - Price objections ("too expensive")
- `trust` - Trust objections ("I don't know you")
- `timing` - Timing objections ("not now")
- `need` - Need objections ("I don't need this")
- `authority` - Authority objections ("need to ask someone")
- `[custom text]` - Classify and respond to any objection

## Process
1. Activate Conversion Agent
2. Use Objection Handler skill
3. Classify objection → select reframe technique → craft response
4. Output: Response script + pre-emptive copy suggestion

## Examples
- `/agent-objection price online course` — Get reframes for "too expensive" on a digital course
- `/agent-objection trust new brand` — Handle "I don't know you" for a new brand launch
- `/agent-objection urgency limited offer` — Overcome "I'll buy later" on a time-limited deal

## Tips
- Address objections before they arise in your sales page — don't wait for DMs
- "Is this a scam?" is the #1 objection in VN market — always prepare for it
- Combine with `/agent-sales-page` to embed objection responses directly into your copy

## ✅ Next Step

After preparing objection responses:
1. **`/agent-landing-page`** — Render sales page với objections embedded
2. **`/agent-copy`** — Re-write specific sections (headline, CTA) để pre-address top objections
3. **`/agent-sales-page review`** — Audit cuối cùng trước khi deploy

→ **Full workflow chain**: `/agent-sales-page` → `/agent-copy` → **`/agent-objection`** → `/agent-landing-page` → `/agent-payment-embed` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-objection` giúp anh chị **handle 5 loại objection** phổ biến nhất trong thị trường VN — pre-emptive (embed vào sales page) hoặc reactive (response cho DMs).

Conversion Agent dùng reframe techniques đã test:
- **Price reframe** — "đắt" → "tính theo giá trị / per use / vs alternative"
- **Trust reframe** — "không biết anh" → social proof + guarantee + transparency
- **Timing reframe** — "để sau" → cost of inaction + scarcity thật
- **Need reframe** — "không cần" → uncover hidden need / future regret
- **Authority reframe** — "phải hỏi" → empower decision-making

Đặc biệt cho VN market: "Có scam không?" là objection #1 — phải handle TRƯỚC mọi sale.

### ⏱️ Thời gian

**10-15 phút** mỗi objection category (output 5-7 response variants)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Build sales page → cần section "Phản đối thường gặp" (FAQ format)
- DMs tràn ngập 1 objection cụ thể (vd: "đắt quá")
- Conversion rate <3% — likely có objection chưa handle
- Launch sản phẩm mới — pre-empt objection trước launch
- Train sales team / chatbot response

❌ **KHÔNG dùng khi:**
- Chưa có sản phẩm cụ thể (chạy `/agent-offer` trước)
- Chỉ cần copy chung (dùng `/agent-copy` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Identify objection chính trong DMs hoặc audit sales page**

Common signals:
- "Có giảm giá không?" → price objection
- "Học xong có việc làm không?" → outcome trust objection
- "Để em suy nghĩ thêm" → timing objection
- "Em đang bận, để sau" → timing + priority objection
- "Để em hỏi vợ/chồng" → authority objection

**Bước 2: Run command với category**

```
/agent-objection price khoá coaching 5M VND
```

**Bước 3: Agent ask context**

> 🤖 Conversion Agent: Em build response cho "đắt quá" cho coaching 5M.
> 1. Audience income range (5-15M / 15-30M / 30M+)?
> 2. Alternative thị trường giá bao nhiêu (anchor cao hơn để reframe)?
> 3. Cần response cho sales page (pre-emptive) hay DMs (reactive)?

**Bước 4: Agent generate 5-7 reframe responses**

Output:
```
💬 OBJECTION RESPONSES — PRICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Context: coaching 5M, audience 15-30M income, vs alternative 15-20M

🔄 REFRAME #1: Per-use math
"5M chia cho 12 tuần = 416K/tuần = 60K/ngày — 
 tương đương 1 cốc cà phê. Đổi 1 cà phê/ngày 
 lấy thu nhập 30M/tháng có đáng không?"

🔄 REFRAME #2: Alternative cost
"Coaching 1-1 freelance trên thị trường thường 
 15-20M. Em offer 5M vì batch (tối đa 10 người) — 
 anh chị tiết kiệm 10-15M cho cùng outcome."

🔄 REFRAME #3: ROI math
"Mentee mới nhất Mai - tháng 1 sau coaching 
 đã thu 28M. ROI = 5.6x trong 30 ngày."

🔄 REFRAME #4: Cost of inaction
"Tiếp tục stuck 15M/tháng = mất 15M cơ hội 
 mỗi tháng. Sau 1 năm = 180M missed income."

🔄 REFRAME #5: Risk reversal
"Em offer 14-day money-back guarantee. 
 Nếu tuần đầu không thấy framework work, 
 refund 100% — anh chị không mất gì."

📌 PRE-EMPTIVE COPY (sales page section):
"Em biết 5M không nhỏ. Đây là cách em tính giá trị:
 [Reframe #1 + #3] — anh chị quyết định có đáng không."

📌 REACTIVE COPY (DMs):
"Em hiểu — câu hỏi giá là câu hỏi đúng đó anh chị. 
 Anh chị đang so sánh với gì để feel 'đắt'?"
```

**Bước 5: Embed pre-emptive vào sales page section 7**

Format: Q&A style với 5-7 objections, mỗi câu trả lời 100-150 chữ.

### 💡 Real-world example

**Input:**
```
/agent-objection trust shop dropshipping skincare mới launch
```

**Conversation:**
```
Anh chị: /agent-objection trust shop dropshipping skincare mới launch

🤖 Conversion Agent: Trust objection cho shop mới. Quick check:
   1. Anh chị có testimonials chưa (vd 10 khách thật)?
   2. Có giấy phép kinh doanh / công bố mỹ phẩm chưa?
   3. Channel khách tìm thấy (FB ad / TikTok / Shopee)?

Anh chị: 50 khách thật rồi, có công bố, traffic chính FB ad

🤖 Conversion Agent: Build 7 reframes cho "shop mới có thật không?"

   💬 OBJECTION RESPONSES — TRUST (NEW SHOP)
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

   🔄 REFRAME #1: Show certificate
   "Sản phẩm có công bố mỹ phẩm Bộ Y tế số XXX 
    (ảnh đính kèm)"

   🔄 REFRAME #2: Show real customers
   "50 chị đã mua tháng trước - đây là 10 review 
    có ảnh trước/sau (carousel + tags)"

   🔄 REFRAME #3: COD risk reversal
   "Ship COD - anh chị kiểm hàng trước khi thanh toán. 
    Không ưng = không nhận."

   [4 reframes tiếp...]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip objection section trên sales page | Khách stuck với doubt → bounce | Mandatory: section 7 sales page = 5-7 objections handled |
| Reframe quá defensive ("Không phải scam đâu!") | Khách càng nghi | Reframe với PROOF (cert, testimonial, guarantee) — không phải lời nói |
| Same response cho mọi objection ("Yên tâm") | Sound robotic | Pick specific reframe technique match với specific objection |
| Không handle "có scam không" cho VN market | Lose 30-40% conversion | "Có scam không?" = MUST-HANDLE objection #1 VN, embed visible trên page |
| Pre-emptive copy quá dài (500+ chữ mỗi objection) | Khách scroll mệt | 100-150 chữ mỗi objection, dùng bullet + bold |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| DMs cùng 1 objection lặp lại 10+ lần | Đó là signal — embed pre-emptive copy lên sales page section 7 |
| Reframe sound "sales-y" quá | Re-run với "tone consultative, không pushy" + add empathy opener |
| Khách phản đối mới chưa có trong 5 category | Dùng `/agent-objection [paste text objection]` — agent classify + reframe |
| Conversion vẫn thấp sau khi embed | Audit với `/agent-sales-page review` — có thể objection chính ở section khác (vd pricing anchor sai) |

### 🎓 Pro tips

- **Track top 3 objections** từ DMs/comments mỗi tuần → embed lên sales page → giảm DM volume 50%+
- **Empathy opener trước reframe** — "Em hiểu" / "Câu hỏi đúng đó anh chị" → khách feel heard
- **Specific reframe > generic** — "5M chia 12 tuần = 60K/ngày" hơn "Đầu tư cho bản thân"
- **Risk reversal là vũ khí mạnh nhất** — money-back guarantee giảm objection 60%+
- **A/B test reframes** — không phải reframe nào cũng work với mọi audience, test 2-3 variants

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-copy [framework]`** | Re-write objection responses theo framework cụ thể (vd PAR) |
| **`/agent-sales-page`** | Embed objection section vào section 7 sales page |
| **`/agent-landing-page`** | Render objection FAQ vào HTML deployable |
| **`/agent-voice audit`** | Verify objection responses match brand voice |

### 📐 Workflow integration

```
Conversion Polish Phase:
  /agent-sales-page [outline 8 sections]
       ↓
  /agent-copy [each section]
       ↓
  /agent-objection price          ← anh chị đang ở đây
  /agent-objection trust
  /agent-objection timing
       ↓
  [Embed vào sales page section 7]
       ↓
  /agent-landing-page render
       ↓
  /agent-deploy vercel
```

---

<a id="offer-md"></a>

## 📋 /agent-offer

---
description: Package irresistible offers with value stacking
argument-hint: [product/service name]
---
Design and package a compelling offer.

<args>$ARGUMENTS</args>

## Actions
- `[product]` - Full offer packaging
- `stack [product]` - Build offer stack (core + bonuses)
- `price [product]` - Pricing strategy recommendation

## Process
1. Activate Offer Agent
2. Use Offer Packaging skill
3. Apply value ladder + offer stack + pricing psychology
4. Output: Complete offer document with pricing

## Examples
- `/agent-offer full digital marketing course` — Package a complete course offer with bonuses and guarantee
- `/agent-offer stack coaching program` — Build an irresistible offer stack (core + bonuses + urgency)
- `/agent-offer price ebook 49K-199K` — Get pricing strategy recommendation for ebook in VND range

## Tips
- Use the Value Equation: Dream Outcome x Perceived Likelihood / Time Delay x Effort
- Start with a strong core offer, then layer bonuses to increase perceived value
- Price in VND charm pricing (X99K) — e.g., 499K feels significantly less than 500K

## ✅ Next Step

After packaging offer, the suggested next commands are:
1. **`/agent-brand setup`** — Định hình brand identity cho sản phẩm vừa đóng gói (nếu chưa có)
2. **`/agent-sales-page [tên sản phẩm] [giá]`** — Build sales page 17 sections từ offer này
3. **`/agent-funnel [type]`** — Design funnel architecture cho launch sản phẩm

→ **Full workflow chain**: `/agent-research` → `/agent-competitor` → `/agent-offer` → **`/agent-brand setup`** → `/agent-sales-page` → `/agent-copy` → `/agent-payment-setup` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-offer` giúp anh chị **đóng gói value stack hoàn chỉnh** — từ core offer + bonuses + guarantee + giá — để biến ý tưởng thành 1 offer "irresistible" mà khách thấy giá là phải mua ngay.

Offer Agent sẽ apply:
- **Value Equation của Hormozi**: Dream Outcome × Perceived Likelihood / Time Delay × Effort
- **Value stack** (core + 4-7 bonuses đánh đúng pain point)
- **Pricing psychology** (charm pricing X99K, tier structure, anchoring)
- **Risk reversal** (guarantee đủ mạnh để bù lo lắng)
- **Urgency/Scarcity** (lý do khách phải mua HÔM NAY, không phải mai)

Đây là output **central piece** — sales page, ad copy, email follow-up — tất cả derive từ offer document này.

### ⏱️ Thời gian

**30-60 phút** (mỗi lần tinh chỉnh — đáng giá vì offer = 80% conversion)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Xong `/agent-research` + `/agent-competitor`, biết gap cần exploit
- Muốn re-package sản phẩm hiện tại để tăng AOV
- Test 2-3 offer variations để A/B
- Build offer bumps + upsells cho funnel
- Trước khi build sales page (sales page = visual của offer)

❌ **KHÔNG dùng khi:**
- Chưa research thị trường (không biết khách muốn gì)
- Đã có offer + đang convert tốt 3-5% → focus traffic (`/agent-funnel`, `/agent-content`)
- Muốn pricing strategy thuần (dùng `/agent-offer price` thay vì full)

### 🚀 Step-by-step walkthrough

**Bước 1: Chuẩn bị input cho agent**

Trước khi gõ command, anh chị note:
- Tên sản phẩm dự kiến
- 1-2 gap từ `/agent-competitor`
- Budget khách (price band đã benchmark)
- Skill/expertise của anh chị (để build bonus relevant)

**Bước 2: Gõ command với tên cụ thể**

```
/agent-offer khoá IELTS Speaking 7.0 trong 30 ngày
```

Hoặc theo action:
```
/agent-offer stack coaching tiếng Anh thương mại
/agent-offer price ebook dropshipping 49K-499K
```

**Bước 3: Agent ask 5-7 câu để build value stack**

> 🤖 Offer Agent: Em cần info để build offer này. 5 câu qualify:
> 1. Dream outcome khách muốn: gì? (cụ thể, đo lường được)
> 2. Time frame realistic: bao lâu deliver được kết quả?
> 3. Effort khách phải bỏ: nhiều/vừa/ít?
> 4. Anh chị có thể deliver: live? recorded? 1-1? community?
> 5. Top 3 pain points lớn nhất của khách trong ngách này?

→ **Reply chi tiết** — quality output phụ thuộc 90% vào câu trả lời.

**Bước 4: Agent build value stack 4-7 bonuses**

Agent sẽ tự:
- Map mỗi bonus đến 1 pain point cụ thể
- Calculate "perceived value" của từng bonus (giá nếu bán riêng)
- Tổng giá trị stack > 5x giá bán → khách thấy "deal"

**Bước 5: Đọc offer document + finalize giá**

Output format:

```
🎁 OFFER PACKAGE: IELTS Speaking 7.0 trong 30 ngày
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 BIG PROMISE:
"Tăng 1.5 band Speaking (5.5 → 7.0) trong 30 ngày — hoặc anh chị
 được hoàn 100% + giữ luôn toàn bộ tài liệu"

💎 CORE OFFER (giá nếu mua riêng: 4.99M):
- 30 video bài giảng (1 bài/ngày, 15-20 phút)
- 30 ngày 1-1 mentor feedback voice
- 50 đề thi mock + chấm chi tiết

🎁 BONUSES (giá nếu mua riêng: 8.97M):
✅ Bonus 1: "Vocabulary 7.0 Pack" — 500 từ chủ đề (giá riêng: 1.99M)
   → Pain: "Em không biết từ vựng band 7"
✅ Bonus 2: "Pronunciation Course" — 7 ngày fix âm khó (1.49M)
   → Pain: "Phát âm em bị accent Việt nặng"
✅ Bonus 3: "Mock Test Live mỗi tuần" — 4 buổi (1.99M)
   → Pain: "Em sợ thi thật áp lực"
✅ Bonus 4: "Community 500+ học viên" — 1 năm (990K)
   → Pain: "Em không có bạn cùng học"
✅ Bonus 5: "Lifetime update" — tài liệu cập nhật forever (2.5M)

📊 TOTAL VALUE: 13.96M
💰 GIÁ BÁN: 1.99M (charm: 1.999K hoặc 1M999)
🎯 SAVING: Tiết kiệm 11.97M (86% off)

🛡️ GUARANTEE:
"30-day band guarantee — tăng ít nhất 1.0 band sau 30 ngày,
 hoặc full refund + giữ tài liệu"

⚡ URGENCY:
- Chỉ nhận 50 học viên/tháng (1-1 capacity)
- Early bird 999K (50% off) - 7 ngày đầu

→ Anh chị review document này, em sẽ adjust theo feedback.
```

### 💡 Real-world example

**Input:**
```
/agent-offer khoá học freelance Upwork cho dev Việt
```

**Conversation flow:**
```
Anh chị: /agent-offer khoá học freelance Upwork cho dev Việt

🤖 Offer Agent: Em sẽ package offer này. 5 câu qualify:
   1. Dream outcome: dev muốn earn bao nhiêu $/tháng?
   2. Time frame: tháng thứ mấy có job đầu tiên?
   3. Effort: dev phải invest mấy giờ/tuần?
   4. Anh chị deliver dạng nào? (course, mentor, community)
   5. Top 3 pain dev gặp khi vào Upwork lần đầu?

Anh chị:
   1. $2000-5000/tháng (thay được lương full-time VN)
   2. Tháng 2-3 là realistic
   3. 10-15 giờ/tuần (cả learn + apply jobs)
   4. Course 30 video + community Discord + review portfolio 1-1
   5. (a) Không biết viết proposal win
       (b) Hồ sơ chưa có review nên không ai hire
       (c) Pricing thấp quá → race to bottom

🤖 Offer Agent: Perfect. Em build offer...
   [thinking 10s]
   
   🎁 OFFER: Upwork Income Replacement cho Dev VN
   
   Big promise: "$2000+/tháng trong 90 ngày — hoặc hoàn 100%"
   
   Core (giá riêng 5.99M):
   - 30 video Upwork mastery
   - Review portfolio 1-1 unlimited
   - Community Discord 200 dev đã làm Upwork
   
   Bonuses (8.5M):
   - Proposal Templates 50 mẫu đã win → fix pain (a)
   - "Zero-to-First-Job Sprint" 14 ngày → fix pain (b)
   - Pricing Strategy Workshop → fix pain (c)
   - Tax & USD invoice guide cho VN dev
   
   Total: 14.49M | Bán: 2.99M | Save: 11.5M
   Guarantee: 90-day income replacement
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Bonus không liên quan pain point | Khách thấy "filler", không tăng perceived value | Mỗi bonus phải map đúng 1 pain → ghi rõ "Bonus này fix pain X" |
| Giá Total Value < 3x giá bán | Khách không thấy "deal", conversion thấp | Build value stack đến khi Total ≥ 5x giá bán |
| Guarantee yếu (vd: 7-day refund nếu chưa mở) | Risk reversal không đủ mạnh | Dùng outcome-based guarantee (vd: "tăng 1 band hoặc hoàn 100%") |
| Urgency fake (vd: "chỉ còn 3 slot" forever) | Mất trust khi khách phát hiện | Dùng urgency thật: capacity 1-1 mentor / cohort start date |
| Charm pricing sai (vd: 2.000.000) | Tâm lý không trigger "rẻ hơn" | Dùng 1.999K / 999K — khác biệt psychological lớn |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Offer "đại trà", giống competitor | Re-input gap cụ thể từ `/agent-competitor` vào câu qualify |
| Giá quá thấp so với value (lỗ) | Re-run: `/agent-offer price [tên] target AOV 3-5M` để agent suggest tier |
| Bonus quá nhiều (10+) nhìn loãng | Giảm xuống 4-5 bonuses chính, mỗi cái value > 500K |
| Không biết charm pricing nào dùng | Dùng `/agent-offer price [tên]` để agent suggest 3 charm options |

### 🎓 Pro tips

- **Test offer trước khi build sản phẩm** — pre-sell với landing page, nếu ai mua thì mới build
- **Tạo 3 tier** (Basic / Pro / VIP) — anchoring khách chọn Pro (giá giữa)
- **Bumps tại checkout** = +20-30% AOV không cần extra traffic (add `/agent-offer bump`)
- **Guarantee dài hơn industry standard** — đối thủ 7 ngày → anh chị 30-60 ngày
- **Anchor giá Total Value mạnh** — hiển thị "13.96M" gạch ngang, dưới "Chỉ 1.99M" → trigger "deal"

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-brand setup`** | Sau offer → định hình brand identity nếu là sản phẩm mới |
| **`/agent-sales-page`** | Build sales page visualize offer document |
| **`/agent-funnel`** | Design funnel architecture (lead magnet → tripwire → core → upsell) |
| **`/agent-copy [framework]`** | Write ad copy / email copy dựa trên big promise + bonuses |
| **`/agent-payment-embed`** | Add SePay VietQR cho checkout sau khi offer ready |

### 📐 Workflow integration

```
Offer Research Workflow (Day 1-2):
  /agent-research [ngách]
       ↓
  /agent-competitor [3 đối thủ]
       ↓
  /agent-offer [tên sản phẩm]  ← anh chị đang ở đây
       ↓
  /agent-brand setup (nếu cần)
       ↓
  /agent-sales-page → /agent-copy → /agent-payment-setup → /agent-deploy
       ↓
  [Launch sản phẩm]
```

---

<a id="optimize-md"></a>

## 📋 /agent-optimize

---
description: Get optimization recommendations based on data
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

---

<a id="orchestrate-md"></a>

## 📋 /agent-orchestrate

---
description: Master command — routes any request to the right specialist agent(s), executes multi-step workflows
argument-hint: [request]
---
Generic orchestration command for any business request. Orchestrator decides routing.

<args>$ARGUMENTS</args>

## Actions
- `[any request]` — Orchestrator decides routing based on domain
- `route [request]` — Show routing plan without executing
- `plan [request]` — Generate workflow plan + time estimate

## Process
1. Activate Orchestrator Agent (Agent 9)
2. Parse user intent
3. Use `request-routing` skill → identify primary domain
4. Check prerequisites for chosen agent
5. If multi-agent → use `multi-agent-workflow` skill
6. Execute (with approval at key points)
7. Synthesize outputs into unified response

## Examples
- `/agent-orchestrate Help me launch a new product` — Full launch workflow
- `/agent-orchestrate Why is conversion dropping?` — Diagnosis workflow
- `/agent-orchestrate Show me ad performance` — Single-agent route to Ads
- `/agent-orchestrate route Launch new product` — Show routing plan only
- `/agent-orchestrate plan Quarterly business review` — Generate plan with time estimate

## Tips
- Use for ambiguous or multi-domain requests
- Single-domain requests can skip orchestrator (use specific commands)
- Orchestrator always shows routing decision before executing
- For routine tasks, use dedicated commands (/agent-daily-report, /agent-weekly-review)

## ✅ Next Step

After orchestrator routing:
1. Follow the specific command(s) orchestrator routed to (xem output)
2. **`/agent-daily-report`** — Resume daily ops routine sau khi multi-agent task done
3. **`/agent-weekly-review`** — Document orchestrator decisions trong weekly summary

→ **Master workflow**: **`/agent-orchestrate`** auto-routes to → `/agent-daily-report` / `/agent-weekly-review` / `/agent-anomaly-check` / any agent command

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-orchestrate` là **master command** của toàn bộ Kit — khi anh chị có request phức tạp (ambiguous hoặc multi-domain), Orchestrator Agent decide routing đến đúng specialist agent(s), execute workflow, synthesize output thành 1 response unified.

Orchestrator Agent (Agent 9) tự:
- **Parse intent** của request anh chị
- **Identify domain** (Offer / Attraction / Conversion / Deliver / Insights / Brand / Ads)
- **Check prerequisites** (data, setup, dependencies)
- **Route** đến 1 hoặc nhiều specialist agents
- **Coordinate** multi-agent workflow (nếu cần)
- **Approval gates** ở key decision points
- **Synthesize** outputs thành unified response

### ⏱️ Thời gian

- Single-domain routing: **2-5 phút** (1 agent execute)
- Multi-agent workflow: **30-90 phút** (3-5 agents coordinate)
- Full launch: **2-4 hours** (toàn bộ chain agents)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Request ambiguous, không biết command nào dùng
- Multi-domain task (launch product = Offer + Attraction + Conversion + Deliver)
- Diagnose complex issue (cross-functional debug)
- Strategic question (quarterly review, pivot decision)
- Quick win playbook (Day 1 end-to-end)

❌ **KHÔNG dùng khi:**
- Single domain rõ ràng (dùng `/agent-research`, `/agent-funnel`, `/agent-fb-ads` trực tiếp — nhanh hơn)
- Routine task (`/agent-daily-report`, `/agent-weekly-review` đã có dedicated command)
- Anh chị đã biết chính xác cần gì (skip orchestrator overhead)

### 🚀 Step-by-step walkthrough

**Bước 1: Phát biểu request bằng natural language**

Orchestrator hiểu được request không structured:
```
/agent-orchestrate Anh muốn launch khoá IELTS Speaking 30 ngày tuần sau
```

Hoặc diagnostic:
```
/agent-orchestrate Tại sao conversion rate tuần này drop 30%?
```

Hoặc strategic:
```
/agent-orchestrate Q2 review — anh chị nên scale ad hay launch product mới?
```

**Bước 2: Orchestrator show routing plan trước (mode `route`)**

Nếu muốn xem routing trước khi execute:
```
/agent-orchestrate route Launch new product IELTS Speaking
```

Output:
```
🤖 Orchestrator: Routing plan cho "Launch new product":

PHASE 1 (Day 1): Validation
  → /agent-research dạy IELTS Speaking online
  → /agent-competitor [Maya, NCT, Wesuccess]
  → /agent-offer IELTS Speaking 30 ngày

PHASE 2 (Day 2-3): Marketing assets
  → /agent-funnel lead-magnet-tripwire-core
  → /agent-lead-magnet pdf "5 phrases IELTS 7.0"
  → /agent-sales-page draft
  → /agent-copy PAS [pain → agitate → solution]

PHASE 3 (Day 4-5): Tech setup
  → /agent-landing-page sales-page modern
  → /agent-payment-setup sepay
  → /agent-payment-embed vietqr
  → /agent-notification setup telegram
  → /agent-delivery automation
  → /agent-deploy vercel

PHASE 4 (Day 6-7): Launch
  → /agent-fb-ads setup
  → /agent-content fb,tiktok,ig
  → /agent-daily-report setup

Total time estimate: 18-24 hours work over 7 days
Total agents involved: 5 (Offer, Attraction, Conversion, Deliver, Insights)

Approve plan? [yes/edit/cancel]
```

**Bước 3: Reply `yes` hoặc edit từng phase**

```
Anh chị: yes phase 1+2, skip phase 3 (anh đã có sẵn tech), execute phase 4
```

→ Orchestrator skip phase 3, execute còn lại.

**Bước 4: Approval gates ở key points**

Orchestrator pause ở mỗi major decision:
```
🤖 Orchestrator: Phase 1 done. Kết quả:
- Niche: IELTS Speaking 6.5-7.5 cho người đi làm
- Top competitor: Maya (790K)
- Recommended price: 699K (undercut + bonus stack)

Continue phase 2? [yes/no/edit]
```

**Bước 5: Synthesize unified output cuối**

Sau khi tất cả phases done:
```
✅ Launch ready report:
- Product: IELTS Speaking 30 ngày — 699K
- Sales page: https://vercel.app/ielts-speaking
- FB Ads: 3 ad sets ready, budget 5M/day
- Day 1 forecast: 8-15 orders (based on baseline ROAS)

Action items cho anh chị:
1. Record founder video (script đã save tại plans/scripts/founder-video.md)
2. Trigger FB Ads at 8 AM tomorrow
3. Monitor /agent-daily-report — first 3 days critical
```

### 💡 Real-world example

**Input:**
```
/agent-orchestrate Tại sao tuần này revenue drop 35% so với tuần trước?
```

**Conversation flow:**
```
🤖 Orchestrator: Em diagnose multi-domain issue. Route plan:

1. /agent-anomaly-check sales-drop (find immediate cause)
2. /agent-weekly-review ads (analyze 7-day ad performance)
3. /agent-optimize funnel (check landing page CR)

Approve? [yes]

Anh chị: yes

[Phase 1 — 10 phút]
🤖 Anomaly Response: FB Ad winner ROAS dropped 30x → 3x. 
   Cause: Audience saturation + creative fatigue.

[Phase 2 — 15 phút]
🤖 Insights: Weekly review confirm — frequency 5.8 trên winning ad.
   3 bottom ads waste 40% budget.

[Phase 3 — 10 phút]
🤖 Funnel Agent: Landing CR normal (3.5%). Issue 100% ad-side.

✅ SYNTHESIS:
Root cause: Ad saturation, không phải funnel/landing.
Plan:
- Kill 3 bottom ads (save 40% budget)
- Refresh winner creative (3 new hooks ready)
- Add LAL 5% audience để expand reach
- Expected recovery: 5-7 ngày

Approve execute? [yes/no]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Dùng `/agent-orchestrate` cho task single-domain | Slow + overhead, dùng dedicated command nhanh hơn | Nếu biết command cụ thể → dùng trực tiếp (vd: `/agent-research` thay vì `/agent-orchestrate research IELTS`) |
| Approve all phases mà không edit | Có thể execute phase không cần (vd: setup tech khi đã có sẵn) | Always review routing plan với `route` mode trước |
| Bỏ qua approval gates | Mất control, agent có thể spend budget/resources sai | Reply explicit ở mỗi gate, đừng để default |
| Request quá vague ("help me grow business") | Orchestrator không route được, ask lại nhiều câu | Specific request: domain + goal + timeline |
| Không follow synthesis action items | Toàn bộ work waste, không execute kết quả | Sau orchestrate → ngay actions trong synthesis |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Orchestrator không identify được domain | Add context: `/agent-orchestrate [domain] [request]` (vd: ads, funnel, offer) |
| Routing đến sai agent | Override: `/agent-orchestrate route → use Offer Agent only` |
| Multi-agent workflow stuck giữa chừng | Resume: `/agent-orchestrate resume [last-phase]` |
| Approval prompt quá nhiều | Pre-approve: `/agent-orchestrate plan → auto-approve phase 1,2,4` |
| Synthesis output thiếu detail | Re-run với verbose: `/agent-orchestrate [request] --verbose` |

### 🎓 Pro tips

- **Use `route` mode đầu tiên** với task lớn — xem plan trước, edit, mới execute (tiết kiệm 30% time)
- **Single agent? Skip orchestrator** — direct command nhanh hơn 3-5x
- **Save routing plans** vào Notion — workflow library cho lần sau
- **Pre-approve safe actions** — agent execute không hỏi cho actions repeatable
- **Quarterly use** cho strategic review — orchestrator synthesize từ 5 agents thành 1 board-level report

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **Specific agent commands** | Sau khi orchestrator route → execute từng command trong plan |
| **`/agent-daily-report`** | Resume daily ops routine sau khi multi-agent task done |
| **`/agent-weekly-review`** | Document orchestrator decisions trong weekly summary |
| **`/agent-anomaly-check`** | Nếu orchestrator detect anomaly trong synthesis |
| **`/loop`** | Schedule orchestrator recurring (vd: monthly strategic review) |

### 📐 Workflow integration

```
Master Orchestration Flow:
  Anh chị request (any complexity)
       ↓
  /agent-orchestrate [request]  ← anh chị đang ở đây
       ↓
  Parse intent → Identify domain(s)
       ↓
  [Single domain?] ──Yes──→ Direct route to 1 agent
       ↓ No                       ↓
  Multi-agent workflow      [Execute 1 command]
       ↓                          ↓
  Phase 1 → Approval gate    Synthesize
       ↓
  Phase 2 → Approval gate
       ↓
  Phase 3 → Approval gate
       ↓
  ... (up to 5+ phases)
       ↓
  Synthesize unified report
       ↓
  Action items cho anh chị
       ↓
  /agent-daily-report (resume normal ops)
```

---

<a id="payment-embed-md"></a>

## 📋 /agent-payment-embed

---
description: Add SePay VietQR payment to landing pages
argument-hint: [pattern]
---
Embed VietQR payment into your landing page.

<args>$ARGUMENTS</args>

## Patterns
- `qr` - Simple QR code embed
- `pricing` - Pricing card with QR payment
- `modal` - Click-to-pay modal popup
- `dynamic` - JavaScript dynamic QR generation

## Process
1. Activate Deliver Agent
2. Use Payment Embed skill
3. Generate SePay QR embed code
4. Output: Copy-paste HTML/JS payment section

## Examples
- `/agent-payment-embed qr` — Generate a simple QR code payment section with bank details
- `/agent-payment-embed pricing` — Create a 3-tier pricing card layout with QR codes per plan
- `/agent-payment-embed modal` — Build a payment modal that shows QR on button click
- `/agent-payment-embed dynamic` — Generate JavaScript code for dynamic QR based on product selection

## Tips
- Replace YOUR_ACCOUNT and YOUR_BANK placeholders with your real SePay bank details
- Test the QR code with your own banking app before going live
- Always show bank details alongside QR (some customers prefer manual transfer)

## ✅ Next Step

After embedding QR payment:
1. **`/agent-deploy vercel`** — Push HTML lên production với QR đã embed
2. **`/agent-notification`** — Setup Telegram bot ping khi customer chuyển khoản qua QR
3. **`/tracking events`** — Add add_payment_info event khi customer xem QR

→ **Full workflow chain**: `/agent-landing-page` → **`/agent-payment-embed`** → `/agent-deploy` → `/agent-notification` → `/tracking events`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-payment-embed` giúp anh chị **add SePay VietQR payment** vào landing page có sẵn — copy-paste HTML/JS snippet và customize amount + memo.

Deliver Agent sẽ generate:
- **QR static** (1 sản phẩm 1 giá cố định)
- **Pricing card** với 3 tiers (basic/pro/premium)
- **Modal popup** (click button → show QR overlay)
- **Dynamic QR** (JS auto-update amount theo selection)

### ⏱️ Thời gian

**5-15 phút** mỗi embed pattern

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có landing page HTML, cần add payment section
- Cần convert sales page tĩnh → có thể nhận đơn online
- Multi-tier pricing (Basic / Pro / Premium) → mỗi tier 1 QR riêng
- Bumps + upsells → dynamic QR auto-add value khi tick checkbox

❌ **KHÔNG dùng khi:**
- Chưa có SePay account → chạy `/agent-payment-setup` trước
- Cần payment quốc tế (Stripe/PayPal) → dùng button khác

### 🚀 Step-by-step walkthrough

**Bước 1: Pick pattern**

```
/agent-payment-embed pricing
```

→ Patterns:
- `qr` - đơn giản nhất, 1 QR + bank info
- `pricing` - 3 cards với QR riêng từng tier
- `modal` - button → popup overlay
- `dynamic` - JS update amount theo checkbox

**Bước 2: Agent ask info**

Ví dụ pattern `pricing`:
> 🤖 Deliver Agent: Em embed 3-tier pricing. Cần info:
> 1. SePay account number + bank?
> 2. Tier names + prices? (vd: Basic 499K / Pro 699K / Premium 1.49M)
> 3. Tier features? (3-5 bullets/tier)
> 4. CTA text? ("Mua ngay" / "Đăng ký")

**Bước 3: Agent generate HTML snippet**

→ Output cho pattern `pricing`:
```html
<section class="pricing-section py-16 bg-gray-50">
  <div class="grid md:grid-cols-3 gap-6">
    <!-- Basic tier -->
    <div class="card">
      <h3>Basic</h3>
      <p class="price">499,000đ</p>
      <ul>...</ul>
      <img src="https://qr.sepay.vn/img?acc=XXX&bank=MB&amount=499000&des=BASIC" />
    </div>
    <!-- Pro + Premium tương tự -->
  </div>
</section>
```

**Bước 4: Paste vào landing page**

→ Anh chị chỉ cần copy-paste snippet vào landing.html, replace placeholders.

**Bước 5: Test QR thật**

→ Quét QR bằng app banking → check số tiền + memo có đúng không.

### 💡 Real-world example

**Input:**
```
/agent-payment-embed modal
```

**Conversation flow:**
```
Anh chị: /agent-payment-embed modal

🤖 Deliver Agent: Em build modal QR. Cần:
   1. Trigger button text? ("Đăng ký ngay")
   2. SePay account + bank?
   3. Amount + memo template?
   4. Có cần countdown timer trong modal không?

Anh chị: 
   1. "Đăng ký 699K - Còn 20 slot"
   2. 0123456789 - MB Bank
   3. 699000 - "DH-IELTS-{timestamp}"
   4. Yes, 10 phút countdown

🤖 Deliver Agent: OK em gen snippet (~120 lines):
   
   <button onclick="openPaymentModal()">Đăng ký 699K - Còn 20 slot</button>
   
   <div id="paymentModal" class="hidden fixed inset-0...">
     <img id="qrImage" src="..." />
     <p>Còn lại: <span id="countdown">10:00</span></p>
   </div>
   
   <script>
     function openPaymentModal() {
       const orderId = 'DH-IELTS-' + Date.now();
       document.getElementById('qrImage').src = 
         `https://qr.sepay.vn/img?acc=0123456789&bank=MB&amount=699000&des=${orderId}`;
       // start countdown...
     }
   </script>
   
   Paste vào landing.html → test → deploy.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Hardcode QR (không dynamic memo) | Webhook không match được order ID → manual reconcile | Dùng pattern `dynamic` với `Date.now()` làm order ID |
| Không show bank info text | Khách không quét được QR (camera tệ) → bỏ đơn | Luôn show số TK + tên ngân hàng + chủ TK dưới QR |
| Modal không có close button | Khách không thoát được, frustrated → bỏ trang | Add nút X + ESC key listener |
| Amount mismatch (encode sai) | Khách quét ra số tiền khác → confused | Test ít nhất 3 amount khác nhau trước launch |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| QR không hiện | Check URL `qr.sepay.vn` không bị block + acc/bank đúng format |
| Memo không match webhook | Verify `des` param URL-encoded đúng (`%20` cho space) |
| Modal vỡ trên mobile | Add `max-width: 90vw` + `overflow-y: auto` |
| Click outside modal không close | Add backdrop click listener: `if (e.target === backdrop) close()` |

### 🎓 Pro tips

- **Add "Bank info" text bên dưới QR** — fallback khi camera kém: `MB Bank - 0123456789 - NGUYEN VAN A`
- **Generate unique order ID** mỗi click — pattern: `DH-{product}-{YYYYMMDD}-{6 random}`
- **Track click QR** qua GA4 event `view_payment_info` — biết tỉ lệ scroll-to-pay
- **Add screenshot example** "QR sẽ trông như thế này" — giảm anxiety, +5-8% close rate
- **Test QR trên 3 banking apps** (MB, VCB, Momo) — UX khác nhau, có app scan amount khác

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-deploy`** | Push HTML có QR lên Vercel |
| **`/agent-notification`** | Setup Telegram bot ping khi customer chuyển khoản |
| **`/tracking events`** | Add `add_payment_info` event khi customer xem QR |
| **`/agent-payment-setup`** | Setup gateway trước (prerequisite) |

### 📐 Workflow integration

```
Day 3 Embed Sequence:
  /agent-landing-page (HTML xong)
       ↓
  /agent-payment-embed  ← anh chị đang ở đây
       ↓
  /agent-deploy (Vercel)
       ↓
  /agent-notification (Telegram ping)
       ↓
  /tracking events (add_payment_info)
       ↓
  [Customer click → see QR → pay]
```

---

<a id="payment-setup-md"></a>

## 📋 /agent-payment-setup

---
description: Set up SePay payment gateway
argument-hint: [step]
---
Guide through SePay payment setup.

<args>$ARGUMENTS</args>

## Steps
- `start` - Begin setup from scratch
- `api` - Configure API token
- `qr` - Generate VietQR payment link
- `webhook` - Set up payment webhook
- `test` - Test payment flow

## Process
1. Activate Deliver Agent
2. Use Payment Setup Guide skill
3. Walk through step-by-step SePay configuration
4. Output: Working payment link + webhook endpoint

## Examples
- `/agent-payment-setup start` — Full guided setup from SePay account creation to first QR code
- `/agent-payment-setup webhook` — Configure webhook to receive real-time payment confirmations
- `/agent-payment-setup test` — Run a test transaction to verify the entire payment flow

## Tips
- Use SePay sandbox mode first, switch to production only after full testing
- Always verify HMAC signature on webhook callbacks to prevent spoofed payments
- Keep API keys in environment variables — never hardcode them in source files

## ✅ Next Step

After setting up SePay:
1. **`/agent-notification`** — Setup Telegram bot để nhận ping khi có đơn mới
2. **`/agent-payment-embed [pattern]`** — Embed VietQR vào landing page (HTML snippet)
3. **`/agent-delivery [method]`** — Setup auto-delivery sản phẩm sau khi thanh toán

→ **Full workflow chain**: `/agent-sales-page` → **`/agent-payment-setup`** → `/agent-notification` → `/agent-payment-embed` → `/agent-delivery` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-payment-setup` giúp anh chị **setup SePay payment gateway** với VietQR — cho phép khách hàng quét QR chuyển khoản và webhook tự động confirm payment trong vài giây.

Deliver Agent sẽ hướng dẫn:
- Tạo SePay account (sandbox + production)
- Generate **API token** + HMAC secret để verify payment
- Build **VietQR link** với amount + memo customize
- Setup **webhook endpoint** nhận callback từ SePay
- Test end-to-end với transaction thật

### ⏱️ Thời gian

**30-60 phút** cho full setup (lần đầu) — sau đó re-use cho mọi product

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Anh chị mới bắt đầu, chưa có gateway payment
- Đang dùng manual transfer (khách chuyển khoản, anh chị check tay) → muốn tự động
- Cần webhook real-time để trigger delivery + notification
- Multi-product, mỗi product cần memo riêng để track

❌ **KHÔNG dùng khi:**
- Đã có Stripe/PayPal cho khách quốc tế (SePay chỉ cho VN)
- Chỉ bán physical goods cần COD (dùng GHN/GHTK thay vào)

### 🚀 Step-by-step walkthrough

**Bước 1: Đăng ký SePay account**

```
/agent-payment-setup start
```

Agent hướng dẫn:
- Vào `sepay.vn` → đăng ký bằng email + số ĐT
- Verify identity (CMND/CCCD + bank account)
- Chọn plan: Free (5 tx/ngày) hoặc Pro (149K/tháng, unlimited)

**Bước 2: Configure API token**

```
/agent-payment-setup api
```

→ Agent guide:
- Vào Dashboard → Settings → API Keys
- Tạo new API token, copy + lưu vào `.env`:
```
SEPAY_API_TOKEN=sk_live_xxx
SEPAY_WEBHOOK_SECRET=whsec_xxx
```

**Bước 3: Generate VietQR link**

```
/agent-payment-setup qr
```

Agent build link format:
```
https://qr.sepay.vn/img?acc=YOUR_ACC&bank=YOUR_BANK&amount=699000&des=DH001
```

→ Params:
- `acc` = số tài khoản
- `bank` = code ngân hàng (vd: `MB`, `VCB`, `TCB`)
- `amount` = số tiền
- `des` = memo (sẽ là order ID để match webhook)

**Bước 4: Setup webhook endpoint**

```
/agent-payment-setup webhook
```

→ Agent gen Vercel serverless function `/api/sepay-webhook`:
```js
export default async function handler(req, res) {
  const signature = req.headers['x-sepay-signature'];
  // verify HMAC
  if (!verifySignature(req.body, signature, process.env.SEPAY_WEBHOOK_SECRET)) {
    return res.status(401).json({ error: 'Invalid signature' });
  }
  // process payment...
}
```

**Bước 5: Test transaction**

```
/agent-payment-setup test
```

→ Anh chị tự chuyển khoản 10K vào QR → check Telegram có ping không.

### 💡 Real-world example

**Input:**
```
/agent-payment-setup start
```

**Conversation flow:**
```
Anh chị: /agent-payment-setup start

🤖 Deliver Agent: Em hướng dẫn anh chị setup SePay từ A-Z. Trước tiên:
   1. Anh chị đã có SePay account chưa? (Yes/No)
   2. Bank chính của anh chị là gì? (MB/VCB/TCB/TPB/...)
   3. Anh chị muốn dùng cho 1 product hay multi-product?

Anh chị: No, dùng MB Bank, multi-product

🤖 Deliver Agent: OK em guide step-by-step:
   
   STEP 1: Đăng ký sepay.vn → confirm identity (10 phút)
   STEP 2: Link MB Bank vào account (5 phút)
   STEP 3: Generate API token → save vào .env (3 phút)
   STEP 4: Build VietQR template với memo dynamic (10 phút)
   STEP 5: Deploy webhook handler lên Vercel (15 phút)
   STEP 6: Test với 10K transaction thật (5 phút)
   
   → Total: ~48 phút. Anh chị bắt đầu STEP 1 chưa? Báo em khi xong.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Hardcode API token trong HTML | Token leak khi customer view source → bị abuse | Luôn dùng env var + serverless function |
| Skip HMAC signature verification | Hacker fake webhook → mark đơn paid mà không có tiền | Verify signature mọi request webhook |
| Test bằng sandbox xong deploy luôn | Production có thể khác sandbox → fail | Test ít nhất 3 transaction thật với 10K trước launch |
| Memo trùng giữa các order | Webhook match sai → giao nhầm sản phẩm | Memo = unique order ID (vd: `DH-20260522-001`) |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Webhook không fire khi có tx | Check Dashboard → Webhook logs → verify URL đúng + status 200 |
| Signature verification fail | Re-copy `SEPAY_WEBHOOK_SECRET` từ Dashboard, restart Vercel function |
| QR scan ra số tiền sai | Encode amount đúng format (không có dấu phẩy/chấm) |
| Khách báo "không nhận được QR" | Test lại link trên iPhone/Android — đảm bảo CDN của SePay không bị block |

### 🎓 Pro tips

- **Bật 2FA** cho SePay account ngay sau khi đăng ký — gateway payment là target hacker
- **Setup dual webhook**: 1 cho Telegram (notify) + 1 cho Apps Script (log Sheet) để có audit trail
- **Test mỗi tuần 1 lần** — SePay có thể đổi API → mình biết sớm trước khi mất đơn
- **Whitelist IP** của SePay trong Vercel firewall nếu có Pro plan
- **Backup memo format** vào Notion — nếu lỡ mất database, vẫn parse được từ bank statement

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-notification`** | Setup Telegram bot nhận ping khi payment success |
| **`/agent-payment-embed`** | Embed QR vào landing page (HTML snippet) |
| **`/agent-delivery`** | Auto-deliver sản phẩm sau khi webhook confirm |
| **`/agent-deploy`** | Deploy webhook handler lên Vercel |

### 📐 Workflow integration

```
Sales Funnel Build (Day 2-3):
  /agent-sales-page → /agent-landing-page → /agent-payment-embed
       ↓
  /agent-payment-setup  ← anh chị đang ở đây
       ↓
  /agent-notification (Telegram bot)
       ↓
  /agent-delivery (auto-send file/link)
       ↓
  /agent-deploy (Vercel production)
       ↓
  [Live - bắt đầu nhận đơn 24/7]
```

---

<a id="research-md"></a>

## 📋 /agent-research

---
description: Market research and niche validation
argument-hint: [niche/keyword]
---
Conduct market research for the specified niche or keyword.

<args>$ARGUMENTS</args>

## Actions
- `[niche]` - Full market research for a niche
- `validate [niche]` - Run niche validation checklist
- `trends [keyword]` - Analyze search trends

## Process
1. Activate Offer Agent
2. Use Market Research skill
3. Apply keyword research + demand validation framework
4. Output: Research summary with go/no-go recommendation

## Examples
- `/agent-research online courses Vietnam` — Research online course market size, demand, and opportunity in Vietnam
- `/agent-research validate dropshipping` — Run validation checklist on dropshipping niche viability
- `/agent-research trends AI tools` — Analyze search trends and growth trajectory for AI tools

## Tips
- Start broad (market size), then narrow down to validate specific sub-niches
- Combine with `/agent-competitor` for a complete market picture before launching
- Best used when entering a new niche or pivoting your offer

## ✅ Next Step

After running this command, the suggested next commands are:
1. **`/agent-competitor [tên đối thủ]`** — Phân tích sâu 1-3 đối thủ chính trong ngách vừa research → tìm gap để định vị offer khác biệt
2. **`/agent-offer [tên sản phẩm]`** — Đóng gói value stack dựa trên insights từ research + competitor

→ **Full workflow chain**: `/agent-research` → **`/agent-competitor`** → `/agent-offer` → `/agent-brand setup` → `/agent-sales-page` → `/agent-copy` → `/agent-payment-setup` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-research` giúp anh chị **validate niche/thị trường** trước khi build sản phẩm — quan trọng nhất trong toàn bộ kit vì sai niche = toàn bộ effort sau đó vô nghĩa.

Offer Agent sẽ analyze:
- **Market size** trong VN (số người target, search volume)
- **Demand level** (đang tăng/giảm/bão hoà)
- **Competition density** (ít/vừa/cao)
- **Profit potential** (giá trung bình, AOV tiềm năng)
- **3 đối thủ chính** (để chạy `/agent-competitor` tiếp)

### ⏱️ Thời gian

**15-30 phút** mỗi lần chạy (depending on niche complexity)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Anh chị mới bắt đầu, chưa biết bán gì
- Có ý tưởng nhưng không chắc thị trường có muốn không
- Muốn pivot sang ngách mới
- Validate trước khi đầu tư thời gian build sản phẩm
- Tìm 5 sub-niches trong 1 ngành rộng

❌ **KHÔNG dùng khi:**
- Đã có khách hàng pay rồi (skip qua `/agent-offer` trực tiếp)
- Chỉ muốn tìm đối thủ cụ thể (dùng `/agent-competitor` thay vào)

### 🚀 Step-by-step walkthrough

**Bước 1: Mở Claude Code trong folder Kit**

```bash
cd "AI Agent KIT"
claude
```

**Bước 2: Gõ command với argument là ngách rộng**

```
/agent-research dạy IELTS online
```

→ Argument có thể là:
- 1 ngành lớn: `dạy tiếng Anh online`
- 1 keyword: `dropshipping`
- 1 customer group: `mẹ bỉm sữa muốn kiếm thêm`

**Bước 3: Offer Agent sẽ ask anh chị 3-5 câu để qualify**

Ví dụ:
> 🤖 Offer Agent: Anh chị có background gì trong ngành này không?
> a) Pro (5+ năm kinh nghiệm)
> b) Intermediate (1-3 năm)
> c) Beginner (mới học)
> d) No experience, chỉ thấy potential

→ Reply số (`a` hoặc `b`) hoặc text mô tả.

**Bước 4: Agent run research framework**

Agent sẽ tự apply:
- **Demand validation** (Google Trends + Keyword research mental model)
- **Profit potential** (CAC vs AOV calculation)
- **Competition mapping** (top players + market gaps)
- **Sub-niche extraction** (5 sub-niches có cơ hội cao nhất)

**Bước 5: Đọc output + chọn 1 sub-niche**

Output có format:
```
📊 RESEARCH REPORT: dạy IELTS online VN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📈 Market Size: 8/10 (Strong demand)
- 150K+ search/month cho "IELTS online" + variants
- Growth +15% YoY (post-COVID online learning boom)

💰 Profit Potential: 7/10
- Avg AOV: 2-8M VND/khoá
- LTV nếu add upsell: 15-25M
- Conversion từ free trial → paid: 8-12%

🥊 Competition: 6/10 (Saturated nhưng có gap)
- Top players: Maya (790K Combo), Wesuccess (789K), NCT (799K)
- Gap: Speaking-only intensive 30-day (chưa ai làm tốt)

🎯 5 SUB-NICHES OPPORTUNITY:
1. ⭐ IELTS Speaking 7.0 trong 30 ngày (gap thật, ít competitor)
2. IELTS Writing Task 2 mastery (high pain point)
3. IELTS for Mom (mẹ bỉm học tranh thủ - blue ocean)
...

→ Recommendation: Anh chị có background giáo viên IELTS 3+ năm → 
   chọn #1 (Speaking 7.0 30 ngày) — anh chị có thể differentiate được.
```

### 💡 Real-world example

**Input:**
```
/agent-research dạy IELTS online
```

**Conversation flow:**
```
Anh chị: /agent-research dạy IELTS online

🤖 Offer Agent: Em đã hiểu anh chị muốn research ngách IELTS online tại VN.
   Để output chính xác hơn, em hỏi nhanh 3 câu:
   
   1. Background: Anh chị từng dạy IELTS chưa? (Pro/Intermediate/Beginner)
   2. Target band: Anh chị muốn target học viên band nào? (4.0-5.5 / 6.0-6.5 / 7.0+)
   3. Budget khách: Anh chị nghĩ khách trả nhiều nhất bao nhiêu? (500K-1M / 1-3M / 3-10M)

Anh chị: 
   1. Pro - 5 năm dạy speaking
   2. 6.5-7.5 (intermediate to advanced)
   3. 2-5M

🤖 Offer Agent: Perfect. Em research ngay với context đó...
   [3-5 giây thinking...]
   
   📊 RESEARCH REPORT...
   [output đầy đủ như format trên]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Argument quá rộng (`/agent-research kinh doanh`) | Agent không có data cụ thể, recommend chung chung | Narrow xuống ngách cụ thể: `/agent-research bán quần áo online cho Gen Z` |
| Không trả lời câu qualify | Agent dùng default assumption (thường sai) | Luôn trả lời 3-5 câu qualify để output chính xác |
| Skip qua `/agent-competitor` sau khi research | Build offer "đại trà", dễ bị copy | Sau research → CHẠY `/agent-competitor` 3 top players → mới `/agent-offer` |
| Chọn sub-niche #1 mà không match background | Build sản phẩm không deliver được | Đọc kỹ recommendation — agent prioritize match anh chị, không phải "biggest opportunity" |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Agent báo "Cannot research without context" | Provide thêm: location (VN/global), audience age, problem they face |
| Output quá general (không actionable) | Add context: `/agent-research dạy IELTS online cho người đi làm 25-35 tuổi tại HN/HCM` |
| Recommendation không match background của anh chị | Re-run với detail background hơn ở câu qualify |

### 🎓 Pro tips

- **Spend 30 phút làm 3 lần research** với 3 ngách khác nhau → so sánh → chọn ngách win nhất
- **Save research output** vào Notion/Sheet để reference lại sau
- **Re-run quarterly** — market thay đổi nhanh, validate lại mỗi quý
- **Cross-check** kết quả research với Facebook Group / Reddit của ngách đó — verify pain point có thật không
- **Đừng skip qualify questions** — output quality phụ thuộc 80% vào câu trả lời qualify

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-competitor [tên]`** | Sau khi chọn được sub-niche → analyze 3 đối thủ chính |
| **`/agent-offer [sản phẩm]`** | Sau khi research + competitor → package offer khác biệt |
| **`/agent-funnel`** | Nếu chưa biết bán theo flow nào (lead magnet → tripwire → core) |
| **`/agent-brand setup`** | Nếu là ngách mới hoàn toàn, cần brand identity riêng |

### 📐 Workflow integration

```
Day 1 Quick Win Playbook:
  /agent-research [ngách]  ← anh chị đang ở đây
       ↓
  /agent-competitor [3 đối thủ]
       ↓
  /agent-offer [tên sản phẩm]
       ↓
  /agent-brand setup
       ↓
  [end of Day 1]
```

---

<a id="revenue-md"></a>

## 📋 /agent-revenue

---
description: Generate revenue and order reports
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

---

<a id="sales-page-md"></a>

## 📋 /agent-sales-page

---
description: Build high-converting sales pages
argument-hint: [product name]
---
Create a complete sales page for your product.

<args>$ARGUMENTS</args>

## Actions
- `[product]` - Full sales page creation
- `outline [product]` - Sales page structure only
- `review [url/text]` - Review existing sales page

## Process
1. Activate Conversion Agent
2. Use Sales Page Blueprint skill
3. Build section-by-section: hero → problem → solution → proof → offer → CTA
4. Output: Complete sales page copy

## Examples
- `/agent-sales-page full online course 799K` — Create a complete sales page for a 799K VND online course
- `/agent-sales-page outline coaching program` — Generate sales page structure and wireframe only
- `/agent-sales-page review https://example.com` — Review and critique an existing sales page with improvements

## Tips
- Always lead with the customer's pain, not your features — empathy converts
- Include 3+ testimonials or social proof elements; no proof = no trust
- Place SePay/VietQR payment button above the fold so buyers act immediately

## ✅ Next Step

After building sales page outline:
1. **`/agent-copy [framework]`** — Viết headline + body copy persuasive cho mỗi section
2. **`/agent-objection [category]`** — Build objection handling responses để embed vào sales page
3. **`/agent-landing-page`** — Render thành deployable HTML

→ **Full workflow chain**: `/agent-offer` → **`/agent-sales-page`** → `/agent-copy` → `/agent-objection` → `/agent-landing-page` → `/agent-payment-embed` → `/agent-deploy`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-sales-page` giúp anh chị **build sales page hoàn chỉnh** từ A-Z theo blueprint 8 sections đã được test conversion thực tế trong thị trường VN (10%+ conversion rate cho cold traffic).

Conversion Agent sẽ build từng section theo đúng tâm lý mua hàng của khách VN:
- **Hero section** — Hook + promise + CTA (3 giây quyết định stay/leave)
- **Problem agitation** — Khoét đau khách trước khi giải pháp
- **Solution introduction** — Bridge từ pain sang sản phẩm
- **Social proof** — Testimonials, screenshots, case studies
- **Offer stack** — Value stacking visualization (bonus + bonus + bonus)
- **Pricing + scarcity** — Anchor giá + urgency thật
- **Objection handling** — Pre-emptive responses cho 5-7 phản đối phổ biến
- **Final CTA + guarantee** — Risk reversal + last push

### ⏱️ Thời gian

**45-60 phút** cho full sales page; **15-20 phút** cho outline-only

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có offer rõ ràng (chạy `/agent-offer` xong)
- Cần page bán hàng chính thức (không phải lead magnet)
- Launch sản phẩm mới hoặc relaunch sản phẩm cũ
- Conversion rate hiện tại <5% cần audit (`/agent-sales-page review`)

❌ **KHÔNG dùng khi:**
- Chưa validate niche (chạy `/agent-research` trước)
- Chưa package offer (chạy `/agent-offer` trước)
- Chỉ cần lead magnet page đơn giản (dùng `/agent-lead-magnet` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Chuẩn bị context trước khi run**

Có sẵn:
- Tên sản phẩm + giá
- Target audience cụ thể (đã có từ `/agent-research`)
- 3-5 testimonials thật (hoặc placeholder nếu chưa có)
- Bonus list (từ `/agent-offer`)

**Bước 2: Gõ command với product context**

```
/agent-sales-page khoá IELTS Speaking 7.0 30 ngày, giá 1.99M
```

**Bước 3: Conversion Agent ask context cần thiết**

> 🤖 Conversion Agent: Em build sales page cho khoá IELTS Speaking. Hỏi nhanh 4 câu:
> 1. Target avatar chính: học sinh / sinh viên / đi làm?
> 2. Promise chính: tăng band cụ thể bao nhiêu (vd 5.5 → 7.0)?
> 3. Có testimonials số liệu cụ thể không (Y/N)?
> 4. Bonus list từ `/agent-offer`: paste vào hoặc skip?

**Bước 4: Agent generate từng section**

Output structure:
```
📄 SALES PAGE: IELTS Speaking 7.0 30 ngày
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 HERO SECTION
Headline: "Từ 5.5 lên 7.0 Speaking trong 30 ngày — 
           Phương pháp luyện cho người đi làm bận"
Sub: "Không cần học 4h/ngày. Chỉ 25 phút mỗi sáng + 
      framework speaking đã giúp 247 học viên đạt 7.0+"
CTA: [ĐĂNG KÝ NGAY — 1.99M (Sale -50%)]

😰 PROBLEM SECTION
"Anh chị đã thử...nhưng:
 ❌ Học 1-1 với foreigner — đắt mà không có framework
 ❌ Xem YouTube free — biết technique nhưng không dám nói
 ❌ Tham gia group speaking — toàn beginner, không sửa được lỗi"

[7 sections tiếp theo...]
```

**Bước 5: Review output + customize**

Agent sẽ output:
- Markdown text format (copy vào landing page)
- Word count mỗi section
- Suggested images/screenshots positions
- A/B test variants cho headline + CTA

**Bước 6: Hand-off sang `/agent-copy` để polish**

Sau khi có structure → chạy `/agent-copy par hero section` để re-write headline punchier.

### 💡 Real-world example

**Input:**
```
/agent-sales-page coaching 1-1 freelance copywriting 5M VND
```

**Conversation:**
```
Anh chị: /agent-sales-page coaching 1-1 freelance copywriting 5M VND

🤖 Conversion Agent: Em build sales page cho coaching 5M. Hỏi nhanh:
   1. Target: người mới hoàn toàn / đã có job muốn switch / freelance cũ?
   2. Outcome promise: thu nhập mục tiêu sau coaching (vd 20M/tháng)?
   3. Format coaching: weekly call / async chat / hybrid?
   4. Anh chị có case study cụ thể không?

Anh chị: 
   1. Đã có job muốn switch freelance
   2. 30M/tháng trong 6 tháng
   3. Hybrid (weekly call + daily chat)
   4. Có 3 mentee đạt 25M+/tháng

🤖 Conversion Agent: Perfect, em build ngay...
   [generate 8 sections full page ~2000 chữ]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Hero headline focus vào feature ("Coaching 12 tuần") | CTR thấp, khách lướt qua | Headline focus vào OUTCOME ("Từ 0 → 30M/tháng trong 6 tháng") |
| Không có social proof section | Trust thấp, conversion <2% | Minimum 3 testimonials có TÊN + ẢNH + SỐ LIỆU |
| Pricing section đứng một mình (không có anchor) | Khách feel "đắt" | Anchor giá: "Coaching 1-1 thị trường 15-20M, em offer 5M vì..." |
| Skip objection section | DMs "có scam không, có thật không" tràn ngập | Pre-empt 5-7 objections quan trọng nhất (price, trust, timing) |
| Page quá dài >5000 chữ cho sản phẩm <1M | Khách scroll mệt, bounce | Match length to price: <500K = 800 chữ, 1-5M = 2000 chữ, 5M+ = 3000+ chữ |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Output quá generic, không feel "anh chị" | Re-run với detail hơn về avatar (age, job, income, pain point cụ thể) |
| Headline không "hook" | Chạy `/agent-copy cascade hero headline` để generate 5 variants |
| Không biết section nào yếu nhất | Chạy `/agent-sales-page review [url]` để get scored audit |
| Conversion rate <3% sau deploy | Audit với `/agent-sales-page review` + check `/agent-objection price` xem có pre-empted chưa |

### 🎓 Pro tips

- **Hook trong 3 giây** — hero headline phải làm khách dừng lướt, không phải "giải thích sản phẩm"
- **Mỗi section 1 CTA** — đừng để khách phải scroll lên đầu mới mua được
- **Social proof ưu tiên SỐ LIỆU + TÊN THẬT** > generic testimonials ("Sản phẩm tuyệt vời!")
- **Mobile-first preview** — 70%+ traffic VN từ mobile, render check trước khi publish
- **A/B test 3 headline variants** mỗi launch — small change có thể double conversion

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-copy [framework]`** | Sau khi có outline → re-write từng section punchier |
| **`/agent-objection [category]`** | Build pre-emptive responses embed vào section 7 |
| **`/agent-landing-page`** | Render text output thành deployable HTML |
| **`/agent-payment-embed`** | Add SePay VietQR payment button vào CTA sections |
| **`/agent-sales-page review`** | Audit conversion sau 100 visitors đầu tiên |

### 📐 Workflow integration

```
Conversion & Sales Workflow:
  /agent-offer [sản phẩm]
       ↓
  /agent-sales-page [tên sản phẩm]  ← anh chị đang ở đây
       ↓
  /agent-copy par headline
       ↓
  /agent-objection price + trust
       ↓
  /agent-landing-page render
       ↓
  /agent-payment-embed sepay
       ↓
  /agent-deploy vercel
```

---

<a id="tiktok-ads-md"></a>

## 📋 /agent-tiktok-ads

---
description: Optimize TikTok Ads — analyze performance, Spark Ads strategy, creative briefs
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

---

<a id="tracking-audit-md"></a>

## 📋 /agent-tracking-audit

---
description: Scan HTML files for tracking issues — missing pixels, duplicate events, PII leaks, inconsistent taxonomy
argument-hint: [scope: all / page / event]
---
Audit tracking implementation across all pages. Identifies issues + prioritized fix list.

<args>$ARGUMENTS</args>

## Actions
- `all` — Full audit (all pages, all events, all platforms)
- `page [url]` — Single page deep-dive
- `event [name]` — Verify specific event fires correctly
- `pixels` — Check all 4 pixels installed in `<head>`
- `taxonomy` — Validate event names against taxonomy

## Process
1. Activate Tracking Agent
2. Use `event-taxonomy` + `html-event-injection` skills
3. Scan HTML files for:
   - Missing pixel installations
   - Duplicate events
   - PII in event params
   - Inconsistent naming (snake_case vs PascalCase)
   - Missing required params (currency, value)
   - No try/catch wrapping
4. Generate audit report with prioritized fixes

## Examples
- `/agent-tracking-audit all` — Full project audit
- `/agent-tracking-audit page /sales` — Audit sales page only
- `/agent-tracking-audit event purchase` — Verify Purchase event
- `/agent-tracking-audit pixels` — Check 4 pixels in `<head>`
- `/agent-tracking-audit taxonomy` — Validate event names

## Tips
- Run quarterly OR after adding 10+ events
- Run BEFORE major launches (catch issues early)
- Use audit output to create migration plan
- Priority: pixel install > duplicate events > PII > consistency

## ✅ Next Step

After tracking audit:
1. **`/tracking events`** — Fix duplicate events / wrong params được identify
2. **`/agent-integration`** — Re-verify integration sau khi fix
3. **`/agent-clarity`** — Update Clarity tags nếu naming changed

→ **Full workflow chain**: `/agent-ga4` → **`/agent-tracking-audit`** → `/tracking events` → `/agent-integration` → `/agent-clarity`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-tracking-audit` giúp anh chị **scan toàn bộ HTML files để catch tracking drift** — missing pixels, duplicate events, PII leaks, inconsistent naming. Critical: tracking break dần qua thời gian (ai đó edit file, mất pixel, naming mismatch) → ads optimize bị mù.

Tracking Agent sẽ scan:
- **Missing pixel installations** (1 page nào đó mất pixel)
- **Duplicate events** (cùng event fire 2-3 lần)
- **PII leaks** (email/phone trong event params — GDPR risk)
- **Inconsistent naming** (snake_case vs PascalCase mismatch)
- **Missing required params** (currency, value cho commerce events)
- **No try/catch wrapping** (pixel error crash page)

Output: Prioritized fix list (Critical → Important → Nice-to-have).

### ⏱️ Thời gian

**30-60 phút** per audit (depending on # pages + # events)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- **Quarterly** (mandatory) — catch silent drift
- Sau add 10+ events mới
- Trước major launch (catch issues early)
- Sau team member edit code (verify không broke gì)
- Khi data nghi vấn (vd: GA4 vs Meta gap > 15%)

❌ **KHÔNG dùng khi:**
- Mới deploy code tuần này (dùng `/agent-tracking-codes preview` verify)
- Chưa có ≥ 3 events (audit chưa có gì để compare)

### 🚀 Step-by-step walkthrough

**Bước 1: Run full audit**

```
/agent-tracking-audit all
```

Agent scan all HTML files trong landing/ folder.

**Bước 2: Đọc audit report**

```
🔍 TRACKING AUDIT REPORT — 22/05/2026
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Files scanned: 12
Events found: 23
Pixels checked: 4 (Meta, GA4, TikTok, Clarity)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🚨 CRITICAL ISSUES (fix tuần này)

#1. MISSING PIXEL — landing/upsell-2.html
   - GA4 pixel KHÔNG có trong <head>
   - Meta, TikTok, Clarity OK
   - Impact: Upsell-2 sales không track GA4
   - Fix: Re-deploy với /agent-tracking-codes target file

#2. DUPLICATE EVENT — landing/thank-you.html
   - Purchase event fire 2 lần (load + scroll trigger)
   - Causing 2x conversion count → ROAS inflated
   - Impact: Wrong scaling decisions
   - Fix: Remove scroll trigger, keep page load only

#3. PII LEAK — landing/checkout.html
   - cta_buy_click fires với param email=user@email
   - GDPR violation risk, account ban risk
   - Fix: Strip email từ params NGAY

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️ IMPORTANT (fix trong 2 tuần)

#4. NAMING INCONSISTENCY
   - 5 events snake_case (view_item, add_to_cart, etc.)
   - 3 events PascalCase (AddPaymentInfo, ViewContent, CompletePurchase)
   - Should standardize ALL snake_case
   - Fix: /agent-tracking-event update [event] để rename

#5. MISSING CURRENCY param
   - 4 commerce events thiếu currency: 'VND'
   - GA4 displays USD by default, conversion value sai
   - Fix: Add currency: 'VND' vô all commerce events

#6. NO TRY/CATCH
   - 8 events không wrap try/catch
   - Risk: Pixel error có thể crash page
   - Fix: Wrap window.trackEvent() in try/catch

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 NICE-TO-HAVE (next quarter)

#7. CUSTOM EVENT count: 12 (recommend ≤ 10)
   - Some custom events overlap với standard events
   - Consolidate to reduce complexity

#8. EVENT param `value` inconsistent type
   - Some events: value=1490000 (integer)
   - Others: value="1490000" (string)
   - Standardize integer

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 SUMMARY
- Critical: 3 (fix this week)
- Important: 3 (fix in 2 weeks)
- Nice-to-have: 2 (next quarter)

NEXT ACTIONS:
1. Fix Critical #1-3 → /agent-tracking-event update + /agent-tracking-codes
2. Schedule team meeting để align naming convention
3. Add audit reminder Q3 (1/9/2026)
```

**Bước 3: Apply fixes 1-by-1**

```
/agent-tracking-event update purchase  # fix duplicate
/agent-tracking-codes target=landing/upsell-2.html  # fix missing pixel
```

**Bước 4: Re-audit verify**

```
/agent-tracking-audit all
```

Verify Critical count = 0 trước close ticket.

**Bước 5: Schedule next audit**

Lock-in quarterly schedule (Q1, Q2, Q3, Q4) trong calendar.

### 💡 Real-world example

```
Anh chị: /agent-tracking-audit page /agent-sales-page

🤖 Tracking Agent: Em audit sales-page.html...

   📊 RESULTS:
   - 8 events found
   - 1 critical, 2 important, 1 nice-to-have
   
   🚨 CRITICAL: Purchase event fire trên sales-page
   - Sales-page KHÔNG nên fire Purchase (chỉ thank-you mới đúng)
   - Đang inflate conversion count
   - Impact: ROAS trong reports sai 2-3x
   - Fix: Remove Purchase trigger từ sales-page
   
   ⚠️ IMPORTANT #1: view_item thiếu content_ids
   - GA4 không link event với specific product
   - Fix: Add content_ids: ['ai-agent-kit-pro']
   
   ⚠️ IMPORTANT #2: cta_click fire 3 lần per session
   - User click button → no sessionStorage check
   - Fix: Add dedup logic
   
   💡 NICE-TO-HAVE: scroll_depth thiếu (recommend track 25/50/75)
   - Useful cho Clarity correlation
   - Fix: /agent-tracking-event add scroll_depth

Anh chị: Fix critical đầu — Purchase event sai

🤖 Tracking Agent: ✅ Fix Critical:
   1. Remove Purchase from sales-page (keep on thank-you only)
   2. Re-run /agent-tracking-audit để verify
   3. Reconcile 24h sau với SePay
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip quarterly audit | Drift accumulate, broken pixel không biết | Lock-in calendar Q1/Q2/Q3/Q4 |
| Fix random issues (không prioritize) | Waste time, miss critical | LUÔN follow Critical → Important → Nice-to-have |
| Audit chỉ 1 page (vd: landing) | Miss issues trên checkout/thank-you | `/agent-tracking-audit all` audit ALL pages |
| Không re-audit sau fix | Có thể fix tạo issue mới | LUÔN re-audit verify Critical = 0 |
| PII leak ignore (vô tình include email) | GDPR fine, FB/Google ban account | Fix PII NGAY, không đợi quarter |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Audit báo missing pixel nhưng visually thấy có | Check `<head>` section, không `<body>` |
| Duplicate events false positive | Verify sessionStorage logic deployed correctly |
| Audit chạy chậm > 5 phút | Folder structure quá lớn — limit scope `page` thay vì `all` |
| Naming consistency check fail | Document standard trong README, train team |

### 🎓 Pro tips

- **Lock-in quarterly cadence** — Q1 (Mar), Q2 (Jun), Q3 (Sep), Q4 (Dec) — reminder calendar
- **Run audit BEFORE major launch** — catch issue trước spend ads tiền
- **Document fixes vô CHANGELOG** — reference back khi debug
- **Team training**: Standardize snake_case naming, mandatory currency: 'VND', mandatory try/catch
- **Audit khi data nghi vấn** — GA4 vs Meta vs SePay gap > 15% = audit ngay

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-event update`** | Fix specific events từ audit |
| **`/agent-tracking-codes`** | Re-install pixels nếu missing |
| **`/agent-tracking-codes`** | Deploy fixes lên production |
| **`/agent-integration check`** | Verify post-fix integration healthy |
| **`/agent-clarity`** | Audit Clarity tags sau khi naming change |

### 📐 Workflow integration

```
Quarterly Audit Cycle:
  Calendar reminder Q1/Q2/Q3/Q4
       ↓
  /agent-tracking-audit all  ← anh chị đang ở đây
       ↓
  Sort issues: Critical → Important → Nice-to-have
       ↓
  Fix Critical (tuần 1):
    - /agent-tracking-event update [events]
    - /agent-tracking-codes (re-install missing pixels)
    - /agent-tracking-codes production
       ↓
  Fix Important (tuần 2):
    - Naming consistency
    - Missing params
    - try/catch wrap
       ↓
  Fix Nice-to-have (next quarter):
    - Custom events consolidation
    - Param type normalize
       ↓
  /agent-tracking-audit all (re-verify Critical = 0)
       ↓
  Document in CHANGELOG
       ↓
  Schedule next quarter
```

---

<a id="tracking-codes-md"></a>

## 📋 /agent-tracking-codes

---
description: Deploy tracking changes to production (Vercel) with pre-flight + post-deploy verification
argument-hint: [preview / production]
---
Safely deploy HTML tracking changes. Always runs pre-flight checks and post-deploy verification.

<args>$ARGUMENTS</args>

## Actions
- `preview` — Deploy to Vercel preview URL (test before prod)
- `production` — Deploy to production (after preview verified)
- `rollback` — Emergency rollback to previous deploy

## Process
1. Activate Tracking Agent (validate changes)
2. Hand off to Deploy Agent (Vercel CLI)
3. Pre-flight checks:
   - Files actually changed?
   - HTML syntax valid?
   - All 4 pixel IDs present?
   - No TODOs/FIXMEs?
4. Show diff to user
5. Deploy (after approval)
6. Post-deploy verification:
   - Site loads (200 status)?
   - Pixel Helper green on each page?
   - GA Debugger captures events?
   - Clarity Live shows session?
7. Report deploy status + URL

## Examples
- `/agent-tracking-codes preview` — Test on preview URL first
- `/agent-tracking-codes production` — Push to live site
- `/agent-tracking-codes rollback` — Emergency revert

## Tips
- ALWAYS preview before production
- Test pixel firing on preview URL with incognito browser
- Verify with all 4 helpers (Meta Pixel, TikTok Pixel, GA Debugger, Clarity Live)
- Wait 5 min for CDN propagation
- Reconcile data with SePay 24h after deploy

## ✅ Next Step

After deploying tracking codes:
1. **`/tracking events`** — Define 5-step funnel events (view_item → purchase)
2. **`/agent-integration`** — Verify 4 pixels fire đúng + setup Conversion API
3. **`/agent-ga4`** — Setup GA4 conversion events + audience

→ **Full workflow chain**: `/agent-deploy` → **`/tracking codes`** → `/tracking events` → `/agent-integration` → `/agent-ga4` → `/agent-tracking-audit`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-tracking-codes` giúp anh chị **cài 4 pixel codes** (Meta Pixel + GA4 + TikTok Pixel + Microsoft Clarity) vô HTML landing page — base layer của toàn bộ tracking infrastructure. Không có 4 pixels → tất cả ads optimization sau đó là blind.

Tracking Agent sẽ:
- **Inject 4 pixel snippets** vô `<head>` của HTML files
- **Configure ID** đúng (Pixel ID, Measurement ID, Tag ID, Project ID)
- **Validate syntax** trước khi save
- **Generate ready-to-deploy** files
- **Document IDs** trong env hoặc config file

### ⏱️ Thời gian

**20-40 phút** lần đầu setup (sau đó chỉ cần update khi thay landing page)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Landing page mới deploy lần đầu
- Anh chị đã có 4 IDs (xem `/agent-integration setup` để lấy IDs)
- Trước khi launch ads ANY platform
- Add page mới vô site existing (thank-you page, checkout)

❌ **KHÔNG dùng khi:**
- Chưa có pixel IDs (chạy `/agent-integration setup` trước)
- Landing page chưa build (chạy `/agent-landing-page` trước)
- Đã có pixel cài rồi → dùng `/agent-tracking-audit` để verify

### 🚀 Step-by-step walkthrough

**Bước 1: Có sẵn 4 IDs**

Anh chị cần collect trước:
- **Meta Pixel ID**: từ Events Manager (số 15-16 digits)
- **GA4 Measurement ID**: từ GA4 Admin → Data Streams (format G-XXXXXXX)
- **TikTok Pixel ID**: từ TikTok Ads Manager → Events
- **Clarity Project ID**: từ clarity.microsoft.com

Save vô `.env` hoặc note file.

**Bước 2: Chỉ định landing page**

```
/agent-tracking-codes
```

Agent sẽ hỏi:
- Path đến HTML files cần update (vd: `landing/index.html`)
- 4 IDs (paste từng cái)
- Cần Conversion API setup không (recommend cho spend > 30M/tháng)

**Bước 3: Agent generate code + preview diff**

Output preview:
```
PREVIEW CHANGES — landing/index.html

ADDING TO <head>:

<!-- Meta Pixel -->
<script>
  !function(f,b,e,v,n,t,s)...
  fbq('init', 'YOUR_PIXEL_ID');
  fbq('track', 'PageView');
</script>

<!-- GA4 -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX', {
    'currency': 'VND'
  });
</script>

<!-- TikTok Pixel -->
<script>
  !function (w, d, t)...
  ttq.load('YOUR_PIXEL_ID');
  ttq.page();
</script>

<!-- Microsoft Clarity -->
<script type="text/javascript">
  (function(c,l,a,r,i,t,y){...})(window,document,"clarity","script","YOUR_PROJECT_ID");
</script>

DIFF: +4 scripts in <head>, no other changes
APPROVE? [Y/N]
```

**Bước 4: Approve → agent edit files**

```
Files updated:
- landing/index.html
- landing/thank-you.html
- landing/checkout.html (nếu có)

Pre-flight checks:
- HTML syntax valid
- All 4 pixel IDs present
- No TODO/FIXME
- Scripts in correct order
```

**Bước 5: Test local trước deploy**

```bash
# Open file local
open landing/index.html
```

Verify 4 helpers trong Chrome:
- Meta Pixel Helper extension → green
- GA Debugger extension → events fire
- TikTok Pixel Helper → green
- Clarity Live tab → session recording

**Bước 6: Deploy**

```
/agent-tracking-codes preview
```

Test preview URL → verify lại 4 helpers → `/agent-tracking-codes production`.

### 💡 Real-world example

```
Anh chị: /agent-tracking-codes

Tracking Agent: Em cài 4 pixels vô landing page. Em cần:
   1. Path HTML file (vd: landing/index.html)?
   2. Meta Pixel ID?
   3. GA4 Measurement ID?
   4. TikTok Pixel ID?
   5. Clarity Project ID?
   6. Setup Conversion API server-side không? (recommend nếu spend > 30M/tháng)

Anh chị:
   1. landing/index.html
   2. 123456789012345
   3. G-ABC1234567
   4. CXY7Z890ABCDEFGH
   5. abc1d2e3f4
   6. Yes — đang spend 50M/tháng, cần CAPI

Tracking Agent: Em generate code với 4 pixels + Conversion API.
   Output:
   - 4 pixel scripts trong <head>
   - 1 server-side CAPI handler (Apps Script template)
   - 1 trackEvent() shared function
   
   PREVIEW DIFF — landing/index.html
   [show diff]
   
   APPROVE? Em sẽ save file + deploy preview.

Anh chị: Y

Tracking Agent: Saved + preview deployed.
   Preview URL: https://ai-agent-kit-preview-abc.vercel.app
   
   Test ngay 4 helpers:
   1. Meta Pixel Helper: https://preview-url → should show 1 pixel
   2. TikTok Pixel Helper: should show pixel + PageView event
   3. GA Debugger: should capture page_view
   4. Clarity Live: vào clarity.microsoft.com → live session
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Paste sai Pixel ID (thiếu digit) | Pixel fire nhưng không attribute đúng account | Copy/paste từ source, không type tay |
| Cài 2 lần GA4 trên cùng page | Double-counting events, sai data | Run `/agent-tracking-audit pixels` trước cài mới |
| Quên thank-you page tracking | Không track Purchase event | Cài 4 pixels trên ALL pages, không chỉ landing |
| Skip CAPI khi spend cao | iOS 14.5+ mất 30-40% events | Setup CAPI từ đầu nếu plan spend > 30M/tháng |
| Cài xong không test 4 helpers | Pixel có thể không fire, không biết | MANDATORY: 4 helpers green trước deploy production |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Meta Pixel Helper red (not detected) | Check script trong `<head>`, không phải `<body>` |
| GA Debugger không thấy events | Verify Measurement ID đúng format `G-XXXXXXX` |
| TikTok pixel fire nhưng không show trong Events Manager | Đợi 5-10 phút, TikTok lag |
| Clarity không record session | Verify Project ID + accept cookies trên page |

### 🎓 Pro tips

- **Save 4 IDs vô `.env`** từ ngày 1 — version control friendly
- **Setup CAPI từ đầu** nếu plan ads serious — sau add sẽ phải re-deploy + reconcile data
- **Test bằng incognito** — extension/cookies không interfere
- **Document IDs vô README** của project — onboarding team mới dễ
- **Run `/agent-tracking-audit pixels` quarterly** — catch drift (vd: ai đó remove pixel by accident)

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-event add`** | Add specific events (view_item, add_to_cart, purchase) |
| **`/agent-integration check`** | Verify 4 pixels + CAPI fire đúng |
| **`/agent-ga4`** | Configure GA4 conversion events |
| **`/agent-tracking-codes`** | Deploy changes lên Vercel preview/production |
| **`/agent-tracking-audit pixels`** | Quarterly audit catch drift |

### 📐 Workflow integration

```
Tracking Setup (lần đầu):
  /agent-landing-page (build HTML)
       ↓
  /agent-deploy (Vercel)
       ↓
  /agent-integration setup (collect 4 IDs)
       ↓
  /agent-tracking-codes  ← anh chị đang ở đây
       ↓
  /agent-tracking-codes preview
       ↓
  Verify 4 helpers green
       ↓
  /agent-tracking-event add view_item
       ↓
  /agent-tracking-event add purchase
       ↓
  /agent-integration check (final gate)
       ↓
  /agent-ga4 (conversion events)
       ↓
  Ready cho /agent-fb-ads + /agent-tiktok-ads
```

---

<a id="tracking-deploy-md"></a>

## 📋 /agent-tracking-codes

---
description: Deploy tracking changes to production (Vercel) with pre-flight + post-deploy verification
argument-hint: [preview / production]
---
Safely deploy HTML tracking changes. Always runs pre-flight checks and post-deploy verification.

<args>$ARGUMENTS</args>

## Actions
- `preview` — Deploy to Vercel preview URL (test before prod)
- `production` — Deploy to production (after preview verified)
- `rollback` — Emergency rollback to previous deploy

## Process
1. Activate Tracking Agent (validate changes)
2. Hand off to Deploy Agent (Vercel CLI)
3. Pre-flight checks:
   - Files actually changed?
   - HTML syntax valid?
   - All 4 pixel IDs present?
   - No TODOs/FIXMEs?
4. Show diff to user
5. Deploy (after approval)
6. Post-deploy verification:
   - Site loads (200 status)?
   - Pixel Helper green on each page?
   - GA Debugger captures events?
   - Clarity Live shows session?
7. Report deploy status + URL

## Examples
- `/agent-tracking-codes preview` — Test on preview URL first
- `/agent-tracking-codes production` — Push to live site
- `/agent-tracking-codes rollback` — Emergency revert

## Tips
- ALWAYS preview before production
- Test pixel firing on preview URL with incognito browser
- Verify with all 4 helpers (Meta Pixel, TikTok Pixel, GA Debugger, Clarity Live)
- Wait 5 min for CDN propagation
- Reconcile data with SePay 24h after deploy

## ✅ Next Step

After deploying tracking codes:
1. **`/tracking events`** — Define 5-step funnel events (view_item → purchase)
2. **`/agent-integration`** — Verify 4 pixels fire đúng + setup Conversion API
3. **`/agent-ga4`** — Setup GA4 conversion events + audience

→ **Full workflow chain**: `/agent-deploy` → **`/tracking codes`** → `/tracking events` → `/agent-integration` → `/agent-ga4` → `/agent-tracking-audit`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-tracking-codes` giúp anh chị **deploy tracking changes lên Vercel an toàn** — pre-flight checks trước khi deploy + post-deploy verification 4 pixels sau deploy. Tránh deploy broken pixel → mất data → ads optimize bị mù.

Deploy Agent sẽ:
- **Validate diff** (files actually changed, syntax valid)
- **Check 4 pixel IDs present** (Meta + GA4 + TikTok + Clarity)
- **Deploy preview** Vercel URL trước production
- **Post-deploy verification** với 4 helpers (Pixel Helper, GA Debugger, Clarity Live)
- **Rollback emergency** nếu pixel broken

### ⏱️ Thời gian

**10-20 phút** (5 phút deploy + 5-15 phút verify)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Vừa edit tracking code via `/agent-tracking-codes` hoặc `/agent-tracking-event`
- Cần deploy bugfix urgent
- Add page mới cần tracking
- Roll back sau deploy gây broken

❌ **KHÔNG dùng khi:**
- Chưa có Vercel project (chạy `/agent-deploy` setup trước)
- Đang trong test mode (giữ local trước)
- Pre-flight checks fail (fix issue trước)

### 🚀 Step-by-step walkthrough

**Bước 1: Confirm tracking changes ready**

Verify locally:
```bash
# Check git diff
git diff landing/
```

Files đã edit + tested local với 4 helpers green.

**Bước 2: Deploy preview FIRST**

```
/agent-tracking-codes preview
```

Agent sẽ:
1. Pre-flight checks (syntax, pixel IDs, TODOs)
2. Show diff
3. Deploy lên Vercel preview URL
4. Output URL preview

**Bước 3: Verify preview URL với 4 helpers**

Mở Chrome incognito → preview URL:
```
1. Meta Pixel Helper extension → green, fires PageView
2. GA Debugger extension → captures page_view event
3. TikTok Pixel Helper → green, fires Pageview
4. Clarity Live (clarity.microsoft.com) → session recording
```

Test multiple pages:
- Landing page → all 4 fire
- Thank-you page → Purchase event fire
- Checkout page → InitiateCheckout fire

**Bước 4: Production deploy**

```
/agent-tracking-codes production
```

Agent sẽ:
1. Re-run pre-flight checks
2. Show final diff vs production
3. Deploy production
4. Wait 5 min CDN propagation
5. Run post-deploy verification
6. Output success/fail

**Bước 5: Reconcile 24h sau**

```
24h sau deploy:
- Vào Meta Events Manager → check Purchase events match SePay orders
- Vào GA4 → conversions match Meta
- Difference should < 10% (cookie blockers normal)
```

**Bước 6: Document trong commit log**

```bash
git log --oneline
# v1.2 — Add purchase event with VND currency (2026-05-22)
```

### 💡 Real-world example

```
Anh chị: /agent-tracking-codes preview

Deploy Agent: Em chạy pre-flight checks trước...
   
   ✅ Files changed: landing/index.html, landing/thank-you.html
   ✅ HTML syntax valid
   ✅ All 4 pixel IDs present (Meta, GA4, TikTok, Clarity)
   ✅ No TODO/FIXME found
   ✅ trackEvent() function defined
   
   PREVIEW DIFF:
   + Added Purchase event on thank-you page
   + Added InitiateCheckout event on checkout button click
   + Updated currency to VND in GA4 config
   
   Deploy preview? [Y/N]

Anh chị: Y

Deploy Agent: Deploying...
   ✅ Build successful (12s)
   ✅ Deployed: https://ai-agent-kit-abc123.vercel.app
   
   Em đợi 30s CDN propagation rồi auto-verify 4 helpers.
   
   ⏳ Waiting...
   
   ✅ Site loads (200 status)
   ✅ Meta Pixel: Detected on preview URL
   ✅ GA4: Captures page_view event
   ✅ TikTok Pixel: Detected
   ✅ Clarity: Session recording active
   
   ALL GREEN. Anh chị test thủ công 5 phút trước promote production:
   1. Mở preview URL incognito
   2. Click "Mua ngay" → verify InitiateCheckout fire
   3. Complete fake checkout → verify Purchase fire
   
   Khi xong, gõ /agent-tracking-codes production.

Anh chị: [test xong] /agent-tracking-codes production

Deploy Agent: ✅ Deploying to production...
   ✅ Production live: https://aiagentkit.com
   
   Post-deploy verification (5 min từ giờ):
   ✅ All 4 helpers green on production
   
   Reminder: Reconcile data với SePay 24h từ giờ.
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip preview, deploy production trực tiếp | Broken pixel = mất data, không biết cho đến khi reconcile | LUÔN `preview` trước, KHÔNG SKIP |
| Không verify với 4 helpers | Pixel có thể không fire, optimize ads bị mù | Mandatory 4 helpers green trước promote |
| Test trên Chrome bình thường (có cookies cũ) | False positive — old data interfere | Incognito mode mandatory cho test |
| Deploy không reconcile sau 24h | Data drift, không biết broken bao giờ | Schedule reminder 24h reconcile SePay |
| Rollback panic mode khi chưa diagnose | Mất changes có thể đúng, chỉ 1 phần sai | Diagnose qua Pixel Helper trước rollback |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Pre-flight checks fail | Đọc error message, fix → retry |
| Deploy success nhưng pixel không fire | CDN cache — hard reload (Ctrl+Shift+R) hoặc đợi 5 phút |
| Meta Pixel Helper red trên production | Verify Pixel ID đúng + script trong `<head>` |
| GA Debugger không show events | Check Measurement ID format `G-XXXXXXX` |
| Production broken → cần rollback | `/agent-tracking-codes rollback` → revert to previous deploy |

### 🎓 Pro tips

- **Lock-in flow: preview → verify → production** — không skip steps khi vội
- **Test 3 critical pages**: landing, checkout, thank-you — không chỉ landing
- **Schedule 24h reconcile reminder** sau mỗi production deploy — catch silent failures
- **Save preview URL trong slack/notion** — sharing team review
- **Deploy thấp traffic time** (2-4 AM VN) — minimize risk users gặp broken state

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-codes`** | Edit pixel code trước deploy |
| **`/agent-tracking-event`** | Add/update events trước deploy |
| **`/agent-integration check`** | Verify post-deploy data flow |
| **`/agent-tracking-audit`** | Comprehensive audit sau deploy |
| **`/agent-deploy`** | General Vercel deploy (không phải tracking-specific) |

### 📐 Workflow integration

```
Deploy Cycle (safe):
  Edit local (/agent-tracking-codes hoặc /agent-tracking-event)
       ↓
  Test local (4 helpers green)
       ↓
  /agent-tracking-codes preview  ← anh chị đang ở đây
       ↓
  Test preview URL (5-10 phút manual)
       ↓
  /agent-tracking-codes production
       ↓
  Verify production (5 min CDN propagation)
       ↓
  24h: Reconcile với SePay
       ↓
  Production stable
```

---

<a id="tracking-event-md"></a>

## 📋 /agent-tracking-event

---
description: Add, update, or remove tracking events across Meta Pixel + GA4 + TikTok + Clarity
argument-hint: [add / update / remove] [event-name]
---
Manage tracking events safely across all 4 platforms. Always previews changes before deploy.

<args>$ARGUMENTS</args>

## Actions
- `add [event-name]` — Add new event firing on all 4 platforms
- `update [event-name]` — Modify existing event (params, trigger, frequency)
- `remove [event-name]` — Remove event safely (preserves history)
- `list` — Show all events currently tracking
- `verify [event-name]` — Test event fires correctly

## Process
1. Activate Tracking Agent
2. Run intake (see 08-tracking-agent-prompts.md)
3. Generate code using shared `trackEvent()` function pattern
4. Preview diff with user
5. Edit HTML files (after approval)
6. Hand off to Deploy Agent
7. Post-deploy verify (Pixel Helper / GA Debugger / Clarity Live)

## Examples
- `/agent-tracking-event add scroll_depth_75` — Track 75% scroll depth
- `/agent-tracking-event add cta_buy_click` — Track Buy button clicks
- `/agent-tracking-event update purchase` — Modify Purchase event params
- `/agent-tracking-event remove old_event_name` — Remove obsolete event
- `/agent-tracking-event list` — Show event catalog
- `/agent-tracking-event verify purchase` — Verify Purchase event fires

## Tips
- Event names: snake_case (e.g., `view_item`, not `viewItem`)
- Auto-maps to FB PascalCase and TikTok standard names
- NEVER include PII (email, phone, name) in event params
- Use sessionStorage to prevent duplicate firing
- Test with all 4 platform helpers before deploy
- Currency = VND for all commerce events

## ✅ Next Step

After setting up funnel events:
1. **`/agent-integration`** — Verify all events fire to all 4 pixels (dedup checked)
2. **`/agent-ga4`** — Mark events as Conversion trong GA4 Admin
3. **`/agent-tracking-audit`** — Audit events đúng standard taxonomy chưa

→ **Full workflow chain**: `/tracking codes` → **`/tracking events`** → `/agent-integration` → `/agent-ga4` → `/agent-tracking-audit`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-tracking-event` giúp anh chị **add/update/remove events** trên 4 platforms (Meta + GA4 + TikTok + Clarity) đồng bộ. Without this, anh chị chỉ track PageView — không đủ để optimize ads. Need full funnel: view_item → add_to_cart → initiate_checkout → purchase.

Tracking Agent sẽ:
- **Standardize event naming** (snake_case → auto-map FB PascalCase + TikTok)
- **Generate code shared trackEvent()** — fire 4 platforms cùng lúc
- **Prevent duplicate firing** (sessionStorage logic)
- **Strip PII** (no email/phone/name)
- **Validate VND currency** cho commerce events
- **Preview diff** trước save

### ⏱️ Thời gian

**15-30 phút** per event (1 event = update 3-5 HTML files + verify)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có 4 pixels cài rồi (chạy `/agent-tracking-codes` trước)
- Cần track new funnel step (view_item, add_to_cart, purchase, etc.)
- Update existing event params (vd: thêm `value` vô Purchase)
- Remove obsolete event (sau A/B test failed)
- Verify event fires trước launch

❌ **KHÔNG dùng khi:**
- Chưa có 4 pixels (chạy `/agent-tracking-codes` trước)
- Chưa biết funnel steps (chạy `/agent-funnel` trước)
- Không có HTML access (event cần inject vô HTML)

### 🚀 Step-by-step walkthrough

**Bước 1: Define funnel events cần track**

Standard 5-step funnel:
```
1. view_item → user xem landing page
2. add_to_cart → user click "Mua ngay" 
3. initiate_checkout → user vô checkout form
4. add_payment_info → user complete payment
5. purchase → SePay confirms payment (thank-you page)
```

**Bước 2: Add event 1 by 1**

```
/agent-tracking-event add purchase
```

Agent intake:
- Event name?
- Trigger (button click / page load / scroll / time-based)?
- Params (value, currency, content_ids)?
- Page nào fire?

**Bước 3: Agent generate code**

```
🎯 EVENT: purchase
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Trigger: Thank-you page load (URL contains /thank-you)
Params:
  - value: 1490000 (VND)
  - currency: VND
  - content_ids: [PRODUCT_ID]
  - transaction_id: [from SePay webhook]

Code generated (shared trackEvent()):

window.trackEvent('purchase', {
  value: 1490000,
  currency: 'VND',
  content_ids: ['ai-agent-kit-pro'],
  transaction_id: window.transactionId || ''
});

→ This fires on ALL 4 platforms:
  - Meta: fbq('track', 'Purchase', {...})
  - GA4: gtag('event', 'purchase', {...})
  - TikTok: ttq.track('CompletePayment', {...})
  - Clarity: clarity('event', 'purchase')

PREVIEW DIFF — landing/thank-you.html
[show diff]

APPROVE? [Y/N]
```

**Bước 4: Approve → agent edit + handoff Deploy Agent**

```
✅ Edited: landing/thank-you.html
🚀 Handoff to /agent-tracking-codes preview
```

**Bước 5: Verify event fires**

```
/agent-tracking-event verify purchase
```

Agent guide qua test flow:
1. Mở preview URL
2. Trigger event (vd: completion)
3. Check 4 helpers:
   - Pixel Helper: Purchase + value=1490000 VND
   - TikTok: CompletePayment + value
   - GA4: purchase event
   - Clarity: tag captured

**Bước 6: Production deploy**

`/agent-tracking-codes production`

### 💡 Real-world example

```
Anh chị: /agent-tracking-event add cta_buy_click

🤖 Tracking Agent: Em add event cta_buy_click. Em hỏi 3 câu:
   1. Trigger element? (button ID hoặc CSS selector)
   2. Page nào fire? (landing / sales / both)
   3. Params nào cần (button_text, position, value)?

Anh chị:
   1. Button #cta-buy-now
   2. landing/agent-sales-page.html
   3. value=1490000, position=hero

🤖 Tracking Agent: Em generate code:

   document.getElementById('cta-buy-now').addEventListener('click', function() {
     window.trackEvent('cta_buy_click', {
       value: 1490000,
       currency: 'VND',
       position: 'hero',
       page: 'sales-page'
     });
   });

   📋 Mapping cho 4 platforms:
   - Meta: fbq('trackCustom', 'cta_buy_click', {...})
   - TikTok: ttq.track('ClickButton', {...})
   - GA4: gtag('event', 'cta_buy_click', {...})
   - Clarity: clarity('event', 'cta_buy_click')

   ⚠️ Prevention duplicate:
   sessionStorage check — fire max 1 lần per session

   PREVIEW DIFF — sales-page.html
   [diff shown]

   APPROVE?

Anh chị: Y

🤖 Tracking Agent: ✅ Saved. Handoff Deploy Agent...
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Event name PascalCase (CtaClick) | TikTok không recognize, GA4 inconsistent | LUÔN snake_case (cta_click), agent map sang PascalCase cho FB |
| Include email/phone trong params | Violate GDPR/CCPA, account ban risk | NEVER PII trong params — strip trước fire |
| Quên sessionStorage check | Event fire 5-10 lần per session, sai data | Use shared trackEvent() — đã built-in dedup |
| Currency = "USD" (default) | Reports sai, conversion value wrong | LUÔN currency: 'VND' cho commerce events |
| Verify chỉ 1 platform | 3 platform khác có thể không fire | Test 4 helpers ALL green |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Event không fire | Check trigger selector đúng (DevTools console error?) |
| Fire duplicate | Add sessionStorage check (`if (!sessionStorage.getItem('event_fired'))`)  |
| Value wrong trong GA4 | Currency must = 'VND', không 'vnd' lowercase |
| FB Events Manager không thấy event | Đợi 5-10 phút lag, test với Test Events tool |
| Clarity không có tag | Verify `clarity('event', name)` syntax đúng |

### 🎓 Pro tips

- **Lock-in 5 standard events** từ ngày 1: view_item, add_to_cart, initiate_checkout, add_payment_info, purchase
- **Custom events ≤ 10** — quá nhiều custom làm overhead + khó analyze
- **Always use `window.trackEvent()`** shared function — không inline pixel.track() — abstraction giúp update 4 platforms 1 lần
- **Test với Meta Test Events tool** trước verify production — debug nhanh
- **Document events trong README** — onboarding team mới biết event nào tracking

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-tracking-codes`** | Setup 4 pixels trước (prerequisite) |
| **`/agent-integration check`** | Verify events fire correctly all 4 |
| **`/agent-ga4`** | Mark events as Conversion trong GA4 Admin |
| **`/agent-tracking-audit`** | Audit naming/taxonomy compliance |
| **`/agent-tracking-codes`** | Deploy events lên production |

### 📐 Workflow integration

```
Event Setup Sequence:
  /agent-tracking-codes (4 pixels)
       ↓
  /agent-tracking-event add view_item
       ↓
  /agent-tracking-event add add_to_cart
       ↓
  /agent-tracking-event add initiate_checkout
       ↓
  /agent-tracking-event add purchase  ← critical for ROAS
       ↓
  /agent-tracking-codes preview
       ↓
  /agent-tracking-event verify purchase
       ↓
  /agent-tracking-codes production
       ↓
  /agent-ga4 (mark conversion events)
       ↓
  /agent-integration check (final gate)
       ↓
  Ready cho /agent-fb-ads + /agent-tiktok-ads
```

---

<a id="visual-md"></a>

## 📋 /agent-visual

---
description: Design specific visual element following brand guideline
argument-hint: [element]
---
Design specific visual element (color palette, typography, logo concept) following brand guideline.

<args>$ARGUMENTS</args>

## Actions
- `palette` - Generate or refine color palette (3 primary + 5 secondary + neutrals)
- `typography` - Heading + body font pairing recommendation
- `logo [type]` - Logo direction (wordmark / symbol / combination)
- `mood-board` - Imagery style guide and reference brands

## Process
1. Activate Brand Agent
2. Use Visual Identity skill
3. Load Brand DNA from `/agent-brand discovery`
4. Generate visual element with hex codes, font names, mockups
5. Output: Visual asset description (text + Canva direction)

## Examples
- `/agent-visual palette` — Build 3 primary + 5 secondary color palette with hex
- `/agent-visual typography` — Recommend heading + body font pairing (Google Fonts)
- `/agent-visual logo wordmark` — Generate 3-5 wordmark logo concept descriptions
- `/agent-visual mood-board` — Imagery style + 5 reference brands

## Tips
- WCAG AA contrast (4.5:1 for text) is non-negotiable
- Always test Vietnamese diacritical rendering — many fonts break ô/ơ/ư/đ
- Recommended Vietnamese-friendly fonts: Be Vietnam Pro, Manrope, Inter, Roboto
- Logo: this provides DIRECTION not final art — hire designer or use Canva for final

## ✅ Next Step

After defining visual identity:
1. **`/agent-brand-check`** — Final audit toàn bộ brand identity (voice + visual + DNA)
2. **`/agent-landing-page [type]`** — Apply colors + typography vào landing page
3. **`/agent-content`** — Tạo visual content templates (Canva) với palette mới

→ **Full workflow chain**: `/agent-brand` → `/agent-voice` → **`/agent-visual`** → `/agent-brand-check` → `/agent-landing-page`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-visual` giúp anh chị **design specific visual element** (palette / typography / logo / mood-board) theo brand guideline đã thiết lập — không phải "pick màu đẹp random".

Brand Agent sẽ:
- **Pull brand DNA** từ `/agent-brand discovery`
- **Apply Visual Identity framework** (WCAG contrast, Vietnamese diacritical safe, archetype-matching)
- **Output actionable specs** (hex codes, Google Fonts names, Canva directions)

Đặc biệt critical cho VN market: **Vietnamese diacritical font check** — nhiều font đẹp nhưng break ô/ơ/ư/đ → khách thấy lỗi.

### ⏱️ Thời gian

- **Palette**: 15-20 phút
- **Typography**: 10-15 phút
- **Logo direction**: 20-30 phút
- **Mood-board**: 20-25 phút

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có brand DNA từ `/agent-brand discovery` → cần build visual
- Refresh palette/typography cũ
- Brief cho designer/Canva creator
- Build landing page → cần palette match brand
- Audit current visual có align với DNA không

❌ **KHÔNG dùng khi:**
- Chưa có brand DNA (chạy `/agent-brand discovery` trước)
- Cần final logo art (đây chỉ DIRECTION — hire designer cho final)
- Audit full identity (dùng `/agent-brand-check` thay)

### 🚀 Step-by-step walkthrough

**Bước 1: Verify Brand DNA đã có**

Pre-requisite: chạy `/agent-brand discovery` xong → có:
- Archetype (Hero / Sage / Outlaw / Magician...)
- Values + positioning
- Target audience
- 3 brands admire (reference)

**Bước 2: Pick element cần build**

| Element | Output |
|---------|--------|
| `palette` | 3 primary + 5 secondary + 3 neutrals (hex codes) |
| `typography` | Heading + body font pairing (Google Fonts) |
| `logo [type]` | 3-5 wordmark/symbol/combination concepts |
| `mood-board` | 5 reference brands + imagery style |

**Bước 3: Run command**

```
/agent-visual palette
```

**Bước 4: Brand Agent ask context**

> 🤖 Brand Agent: Em build palette. Pull DNA: Sage archetype + 
>   "data-backed + clean + slightly playful". Quick check:
>   1. Industry: coaching / e-commerce / SaaS / media?
>   2. Primary channel: FB / Instagram / LinkedIn / landing page?
>   3. Mood: warm / cool / vibrant / muted?

**Bước 5: Agent generate palette**

Output:
```
🎨 COLOR PALETTE — Copy Mastery VN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 PRIMARY (3):
1. Brand Black:    #0A0A0A    (90% usage — text, header)
2. Energy Yellow:  #FFD60A    (CTA, accent only — 5%)
3. Trust Blue:     #0066FF    (links, hover, secondary CTA — 5%)

🌈 SECONDARY (5):
4. Soft Gray:      #F5F5F5    (backgrounds)
5. Medium Gray:    #8E8E93    (subtitle, muted text)
6. Success Green:  #34C759    (positive, testimonial)
7. Warning Amber:  #FF9500    (urgency, scarcity)
8. Error Red:      #FF3B30    (error states only)

⚪ NEUTRALS (3):
9. White:          #FFFFFF
10. Off-white:     #FAFAFA
11. Deep Black:    #000000

📐 USAGE RULE (60-30-10):
- 60% neutral (white + off-white)
- 30% primary (brand black)
- 10% accent (yellow + blue)

♿ WCAG AA CHECK:
✅ Black on white: 21:1 (pass)
✅ Yellow on black: 14.5:1 (pass)
✅ Blue on white: 6.8:1 (pass)
⚠️ Yellow on white: 2.1:1 (FAIL — never use yellow text 
   on white background, only as bg or accent)

🎨 CANVA HEX LIST (paste directly):
#0A0A0A, #FFD60A, #0066FF, #F5F5F5, #8E8E93, 
#34C759, #FF9500, #FF3B30, #FFFFFF, #FAFAFA, #000000
```

**Bước 6: Save palette + apply**

Apply vào:
- Landing page (`/agent-landing-page` sẽ pull palette)
- Canva templates (paste hex list)
- Social content templates

### 💡 Real-world example

**Input:**
```
/agent-visual typography
```

Cho brand: coaching freelance VN (Sage archetype, mature audience 25-35).

**Conversation:**
```
Anh chị: /agent-visual typography

🤖 Brand Agent: Em recommend typography pairing. DNA pull:
   Sage + confident + clean. Audience 25-35 VN professional.
   
   🔤 TYPOGRAPHY RECOMMENDATION
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━

   📌 PAIRING #1 (RECOMMENDED — modern + VN-safe):
   - Heading: Manrope Bold (Google Fonts)
   - Body:    Be Vietnam Pro Regular
   - Display: Space Grotesk Bold (hero only)

   ✅ Vietnamese diacritical check:
      "Việt Nam ơi đó!" → render perfect ✓
   ✅ Mobile readability: tested at 14px ✓
   ✅ Hierarchy: Manrope 800 vs 400 = clear contrast ✓

   📌 PAIRING #2 (ALTERNATIVE — warmer):
   - Heading: Plus Jakarta Sans Bold
   - Body:    Inter Regular
   - Display: Cormorant Garamond (quote only)

   ⚠️ AVOID THESE FONTS FOR VN MARKET:
   - Playfair Display (break ơ/ô)
   - Lobster, Pacifico (script — bad VN diacritic)
   - Bebas Neue (no lowercase + bad VN)
   - Most "free Google" decorative fonts

   📥 IMPLEMENTATION:
   <link href="https://fonts.googleapis.com/css2?
      family=Manrope:wght@400;700;800
      &family=Be+Vietnam+Pro:wght@400;500;700
      &display=swap" rel="stylesheet">

   📐 TYPE SCALE (mobile-first):
   h1: 32px / 40px (mobile / desktop) — Manrope 800
   h2: 24px / 32px — Manrope 700
   h3: 20px / 24px — Manrope 700
   Body: 16px / 16px — Be Vietnam Pro 400
   Small: 14px / 14px — Be Vietnam Pro 400
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Pick font đẹp Google Fonts không check Vietnamese | Khách thấy lỗi ơ/ô/ư/đ | MANDATORY: test với "Việt Nam ơi đó!" trước khi pick |
| Palette 8+ màu primary | Visual chaotic, không recognizable | MAX 3 primary, 5 secondary, 3 neutrals |
| Skip WCAG AA contrast check | Text khó đọc, accessibility fail | Test text contrast 4.5:1 minimum, dùng webaim.org/contrast |
| Yellow/light color làm text trên white bg | Khách không đọc được CTA | Light accent chỉ dùng làm BACKGROUND hoặc ICON, không text |
| Logo concept = final art expectation | Disappointed khi cần production-ready | Đây là DIRECTION — hire designer Fiverr/Canva pro cho final |
| Không pull brand DNA trước | Visual không match archetype | Mandatory pre-requisite: `/agent-brand discovery` xong |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Palette không feel "anh chị" | Add explicit mood: `/agent-visual palette + warm + Vietnamese-cozy` hoặc reference 2-3 brand love |
| Typography break trên mobile | Re-check type scale — body minimum 16px, line-height 1.5+ |
| Logo concept quá generic | Re-run với explicit constraint: "must include detail referencing [story/value]" |
| Mood-board không cohesive | Re-run với specific category: "5 brand giáo dục VN cao cấp" thay vì "5 brand đẹp" |

### 🎓 Pro tips

- **Vietnamese-safe fonts**: Be Vietnam Pro, Manrope, Inter, Roboto, Plus Jakarta Sans, Open Sans
- **60-30-10 rule**: 60% neutral, 30% primary, 10% accent — đừng break
- **WCAG AA = non-negotiable** — 4.5:1 contrast cho text, dùng webaim.org/contrast checker
- **Mobile-first type scale** — 70% traffic VN từ mobile, body 16px minimum
- **Save palette hex list trong Notion** — paste vào mọi Canva/Figma project
- **Logo direction ≠ final art** — output là brief cho designer, không phải file SVG production
- **Test diacritical** với câu test: "Việt Nam ơi! Đẹp đẽ ướt át" — covers ơ/ô/ư/đ/ấ/ướ

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-brand discovery`** | Pre-requisite — setup DNA trước khi visual |
| **`/agent-brand-check`** | Full audit visual + voice + DNA |
| **`/agent-landing-page`** | Apply palette + typography vào landing page deployable |
| **`/agent-content`** | Build Canva templates với palette mới |
| **`/agent-voice`** | Voice match với visual identity |

### 📐 Workflow integration

```
Brand Foundation:
  /agent-research [ngách]
       ↓
  /agent-brand discovery     (DNA)
       ↓
  /agent-visual palette       ← anh chị đang ở đây
  /agent-visual typography
  /agent-visual logo wordmark
  /agent-visual mood-board
       ↓
  /agent-voice [channel]      (voice match với visual)
       ↓
  /agent-brand-check          (verify all aligned)
       ↓
  /agent-landing-page         (apply palette to HTML)
```

---

<a id="voice-md"></a>

## 📋 /agent-voice

---
description: Generate copy in your established brand voice
argument-hint: [context]
---
Generate copy in established brand voice for any context.

<args>$ARGUMENTS</args>

## Actions
- `[context]` - Generate copy in brand voice for given context
- `samples [count]` - Generate sample paragraphs in brand voice
- `audit [content]` - Check if existing content matches brand voice

## Process
1. Activate Brand Agent
2. Load Brand Voice guide from `/agent-brand voice` output
3. Generate copy adjusted to context (FB / sales page / email / etc.)
4. Output: Copy in correct brand voice

## Examples
- `/agent-voice facebook post about new product launch` — FB-tone copy in brand voice
- `/agent-voice email subject line for upsell` — Email-tone subject in brand voice
- `/agent-voice samples 5` — 5 sample paragraphs showing voice in action
- `/agent-voice audit "..."` — Check if pasted content matches voice

## Tips
- Specify channel — voice modulates per platform (FB vs LinkedIn vs TikTok)
- Use this BEFORE Conversion Agent writes copy — ensures consistency
- If output doesn't feel right, brand voice guide may need refinement

## ✅ Next Step

After defining voice:
1. **`/agent-visual`** — Build visual identity (palette + typography) match với voice
2. **`/agent-brand-check`** — Audit existing copy có dùng đúng voice không
3. **`/agent-copy`** — Bắt đầu viết sales copy với voice đã defined

→ **Full workflow chain**: `/agent-brand` → **`/agent-voice`** → `/agent-visual` → `/agent-brand-check` → `/agent-copy` → `/agent-content`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-voice` giúp anh chị **generate copy in brand voice** đã được establish qua `/agent-brand voice` — đảm bảo mọi piece content/agent-copy đều consistent.

Brand Agent sẽ:
- **Load brand voice guide** đã setup
- **Adjust tone** theo channel (FB ≠ LinkedIn ≠ TikTok)
- **Generate copy** match với voice + context cụ thể
- **Audit existing content** xem có match voice không

Khác `/agent-copy` (Conversion Agent — focus persuasion framework) — `/agent-voice` focus VOICE consistency (tone, vocabulary, do's/don'ts).

### ⏱️ Thời gian

**5-10 phút** mỗi piece (1 FB post / 1 email / 5 sample paragraphs)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Đã có brand voice từ `/agent-brand voice` → cần generate copy in that voice
- Audit content có match voice không (`/agent-voice audit`)
- Test voice với 5 sample paragraphs (`/agent-voice samples 5`)
- Adapt 1 copy gốc sang nhiều channel (FB → LinkedIn → TikTok)
- Train team viết theo voice

❌ **KHÔNG dùng khi:**
- Chưa setup brand voice (chạy `/agent-brand voice` trước)
- Cần persuasion framework (dùng `/agent-copy` thay — PAR/Cascade/ARC...)
- Audit full brand identity (dùng `/agent-brand-check` thay — covers voice + visual + DNA)

### 🚀 Step-by-step walkthrough

**Bước 1: Verify brand voice guide đã có**

Pre-requisite: chạy `/agent-brand voice` xong → có brand voice document với:
- Tone descriptors (vd: "confident but humble")
- Do's & don'ts list
- Channel-specific adjustments (FB/IG/LinkedIn/TikTok)
- Sample paragraphs reference

**Bước 2: Pick mode**

| Mode | Use case |
|------|----------|
| `[context]` | Generate 1 piece copy in voice (vd: FB post / email subject) |
| `samples [count]` | Generate N sample paragraphs để verify voice |
| `audit [content]` | Check existing content có match voice không |

**Bước 3: Run command**

```
/agent-voice facebook post launching coaching program 5M
```

**Bước 4: Brand Agent generate theo voice + channel**

Output:
```
📱 FACEBOOK POST — IN BRAND VOICE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

[Voice: confident teacher + data-backed + slight humor]
[Channel: FB — storytelling + emoji moderate]

✏️ DRAFT:

"3 năm trước em viết quote 200K/bài.
Bây giờ em quote 5M/bài.

Cùng 1 người, cùng skill level.

Khác biệt = framework positioning.

Em vừa mở batch coaching tháng 5 (10 slots).
Mentee gần nhất tháng đầu thu 28M.

Link slot batch trong comment 👇

P/S: Em build cái này vì 5 năm trước em wishful 
có ai dạy em sớm hơn. Đỡ mất 2 năm trial-error."

📊 VOICE CHECK:
✅ Specific numbers (200K → 5M, 28M, 10 slots)
✅ Transparent reasoning ("Em build vì...")
✅ No hype words
✅ Question-led-ish hook (implicit)
✅ FB tone (P/S, emoji moderate)

🔄 ALTERNATIVE OPENERS (A/B):
1. "Em quote 5M/bài. Đây là cách em đến đó:"
2. "Quote 200K → 5M. Frameworks > skills."
3. "Mentee Mai thu 28M tháng đầu. Em share framework:"
```

**Bước 5: Audit nếu cần**

```
/agent-voice audit "[paste content cần check]"
```

Output:
```
🔍 VOICE AUDIT REPORT
━━━━━━━━━━━━━━━━━━━━

Score: 6/10 (Needs refinement)

✅ Match:
- Confident tone ✓
- Data-backed (3 numbers) ✓

❌ Drift:
- Hype word "BÙNG NỔ" — violate "no hype" rule
- 5 emoji 🔥🔥🔥 — exceed "max 2 emoji" rule
- Generic claim "tốt nhất thị trường" — violate "evidence > claim"

🔄 REWRITE:
[Agent provide rewrite cleaned of drift]
```

### 💡 Real-world example

**Input:**
```
/agent-voice samples 5
```

Cho brand "Copy Mastery VN" (Sage archetype, confident-data-backed voice).

**Conversation:**
```
Anh chị: /agent-voice samples 5

🤖 Brand Agent: Generate 5 sample paragraphs in Copy Mastery voice.
   [Pull brand voice guide từ /agent-brand voice trước đó]

   📝 SAMPLE 1 — FB Post intro
   "5 năm copy agency dạy em 1 thứ: framework > talent. 
    Em từng nghĩ writing talent quan trọng nhất. Sai. 
    247 mentee data prove cái khác."

   📝 SAMPLE 2 — Email opener
   "Tuần trước em audit 23 sales page của mentee. 
    18/23 có cùng 1 lỗi. Em share cái lỗi đó hôm nay."

   📝 SAMPLE 3 — LinkedIn (more formal)
   "Vietnamese copywriting market data 2026: AOV trung bình 
    3.2M, top 10% kiếm 30M+/tháng. Đây là gap analysis:"

   📝 SAMPLE 4 — TikTok caption (punchier)
   "Quote 200K → 5M trong 2 năm. 
    1 framework. Không phải writing skill.
    Cmt 'framework' em DM detail."

   📝 SAMPLE 5 — Sales page hero
   "Từ 200K/bài lên 5M/bài trong 6 tháng — 
    framework đã giúp 247 copywriter Vietnam 
    earn 30M+/tháng (data inside)."

   ✅ Voice consistency check: all 5 samples match
      - Specific numbers ✓
      - Sage tone (teaching) ✓
      - No hype ✓
      - Channel adjusted (LinkedIn formal, TikTok punchy)
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip `/agent-brand voice` setup, jump `/agent-voice` luôn | Agent dùng default voice, không match brand | Mandatory: `/agent-brand voice` trước, save guide, mới dùng `/agent-voice` |
| Không specify channel | Voice generic, không adapt per platform | Always specify: "facebook post" / "linkedin article" / "tiktok caption" |
| Audit chỉ 1 post → conclude brand drift | Sample size quá nhỏ | Audit minimum 10 posts để identify drift pattern, dùng `/agent-brand-check sweep` |
| Generate voice samples mà không save | Mỗi lần generate output khác nhau (random seed) | Save 5-10 sample paragraphs làm reference cho team viết theo |
| Voice quá rigid (không adjust per channel) | LinkedIn post sound như TikTok caption | Voice guide phải có channel-specific section, agent reference đúng |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Output không feel "anh chị" | Re-check `/agent-brand voice` guide — có thể quá generic, refine với detail hơn |
| Voice cứng nhắc, đọc như AI | Add: "voice should feel human, conversational" + paste 2-3 real post của anh chị |
| Channel adjustment sai (FB sound như LinkedIn) | Re-check brand voice guide có channel-specific section không, nếu không → refine `/agent-brand voice` |
| Audit flag sai (đúng voice mà bị flag) | Voice guide có thể quá strict, loosen rule "do's/don'ts" |

### 🎓 Pro tips

- **Save 10 sample paragraphs** làm reference doc — team có thể copy structure
- **Channel adjustment > one voice fits all** — FB ≠ LinkedIn ≠ TikTok ≠ Email
- **Audit weekly batch** với `/agent-voice audit` trên 5-10 recent posts để catch drift sớm
- **Voice evolution** — brand voice có thể tinh chỉnh sau 6 tháng nếu audience expand
- **Test với A/B variants** — 3 variants per post → measure engagement → keep winner pattern

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-brand voice`** | Setup brand voice guide trước (pre-requisite) |
| **`/agent-visual`** | Build visual identity match với voice |
| **`/agent-brand-check`** | Full audit (voice + visual + DNA) — bigger scope than `/agent-voice audit` |
| **`/agent-copy`** | Persuasion framework copy — sau khi voice setup, copy sẽ tự match |
| **`/agent-content`** | Generate content batches in voice |

### 📐 Workflow integration

```
Brand Voice Pipeline:
  /agent-brand voice       (setup voice guide - 1 lần)
       ↓
  Save guide vào Notion
       ↓
  /agent-voice samples 5   (verify voice work)
       ↓
  /agent-voice [context]   ← anh chị đang ở đây (per piece)
       ↓
  /agent-voice audit       (weekly check)
       ↓
  /agent-brand-check       (quarterly full audit)
```

---

<a id="weekly-optimize-md"></a>

## 📋 /agent-weekly-review

---
description: Weekly optimization — 7-day analysis, scale/kill decisions, creative briefs for next week
argument-hint: [scope: all / ads / funnel / content]
---
Weekly orchestration: analyze 7-day data, propose decisions, execute with approval.

<args>$ARGUMENTS</args>

## Actions
- `all` — Comprehensive review (default)
- `ads` — Only FB + TikTok ad optimization
- `funnel` — Only landing page / conversion path
- `content` — Only content performance
- `setup` — Configure auto-rules (pre-approved actions)

## Process
1. Activate Orchestrator Agent
2. Use `weekly-optimization` skill
3. Aggregate 7-day data from all sources
4. Identify top 25% / bottom 25% performers
5. Cross-reference Clarity for friction insights
6. Generate decisions (scale / kill / refresh / test)
7. Approval loop for each major decision
8. Execute approved actions via specialist agents
9. Generate creative briefs for next week
10. Send weekly report via Telegram + save file

## Examples
- `/agent-weekly-review` — Full review (Sunday 8 PM ideal)
- `/agent-weekly-review ads` — Just ad optimization
- `/agent-weekly-review setup` — Configure auto-rules

## Auto-schedule
Sunday 8 PM ideal time (data complete, plan Monday actions).

## Tips
- Approval batched (1 yes/no for multiple changes)
- Auto-rules reduce friction (define once, execute weekly)
- Always include next-week forecast
- Save reports for trend analysis
- Use insights to refine offer/agent-funnel/agent-content quarterly

## ✅ Next Step

After weekly optimization:
1. **`/agent-fb-ads optimize`** — Scale winning ads theo plan đã định
2. **`/agent-ad-creative [platform] [count]`** — Build creative mới refresh winning angles
3. **`/agent-anomaly-check`** — Verify no anomalies trước khi scale 20%/ngày

→ **Full workflow chain**: `/agent-clarity` → **`/agent-weekly-review`** → `/agent-fb-ads optimize` → `/agent-ad-creative` → `/agent-anomaly-check`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-weekly-review` là **weekly orchestrator command** — Orchestrator Agent aggregates data từ all sources (FB Ads, TikTok, GA4, Clarity, SePay) → propose decisions → execute via specialist agents → send report.

Đây là command quan trọng nhất tuần — thay vì manually check 5 dashboards, agent làm hết.

Orchestrator sẽ:
- **Aggregate 7-day data** (ads spend, conversions, revenue, traffic)
- **Identify top 25% / bottom 25%** performers across channels
- **Cross-reference Clarity insights** với ads data
- **Generate prioritized decisions** (scale/kill/refresh/test)
- **Batch approval loop** (1 yes/no cho multiple changes)
- **Execute approved actions** via specialist agents
- **Generate creative briefs** cho tuần tiếp theo
- **Send Telegram report** + save file

### ⏱️ Thời gian

**45-90 phút** (90% time anh chị review + approve, 10% là agent work)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Sunday 8 PM (data complete cuối tuần, plan Monday)
- Cuối tháng cho monthly strategic review
- Sau major launch để adjust course
- Anh chị bị overwhelm — agent tổng hợp giúp

❌ **KHÔNG dùng khi:**
- < 7 ngày data (chạy `/agent-daily-report` thay vì)
- Mới setup pixel tuần này (data chưa stable)
- Đang trong launch week (chờ post-launch review)

### 🚀 Step-by-step walkthrough

**Bước 1: Sunday 8 PM, mở Claude Code**

Recommend ngồi 90 phút dedicated — không multitask.

**Bước 2: Run command**

```
/agent-weekly-review
```

→ Orchestrator sẽ:
1. Hỏi data sources có sẵn (FB CSV / TikTok CSV / GA4 / SePay)
2. Hỏi anh chị paste data
3. Hỏi business goal tuần này (scale? launch? maintain?)

**Bước 3: Provide data**

```
🤖 Orchestrator: Em sẽ cần 4 inputs:
   1. FB Ads CSV last 7 days
   2. TikTok Ads CSV last 7 days
   3. GA4 weekly data (paste hoặc skip)
   4. SePay revenue last 7 days
   
   Anh chị paste từng cái khi sẵn sàng. Skip nếu không có.
```

Paste tuần tự — agent parse automatically.

**Bước 4: Đọc weekly report**

```
📊 WEEKLY OPTIMIZATION — Week 21/2026 (15-21/05)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💰 REVENUE: 47.2M VND (+22% WoW) ✅
🛒 ORDERS: 32 (+18% WoW)
📊 AOV: 1.475M (stable)
📈 ROAS: 4.2x (target > 3x) ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🔍 KEY INSIGHTS (cross-channel)

#1. FB Ads winning Pain Hook (5.8x ROAS)
    + TikTok winning trend ride (4.9x ROAS)
    + Clarity: bouncers drop ở pricing section
    → Pattern: Strong top-funnel, weak mid-funnel

#2. Mobile = 71% traffic, conversion rate 2.1%
    Desktop = 29% traffic, conversion rate 3.8%
    → Mobile UX issue costing ~8 sales/tuần

#3. Saturday spike (8 sales, 4x avg day)
    → Family decision pattern — push budget weekend

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 PROPOSED DECISIONS (anh chị approve batch)

✅ SCALE
[A1] FB Ads "Pain Hook" budget 200K → 400K/ngày
[A2] TikTok "Tell me" trend → duplicate audience LAL 2-5%
[A3] Saturday budget boost +50% Fri-Sun

🛑 KILL
[K1] FB Ads "Generic CTA" (ROAS 1.8x, spent 800K, only 2 sales)
[K2] TikTok polished ad #3 (VTR 24%, way below benchmark)

🧪 TEST
[T1] Mobile redesign A/B test (vs current — 50/50 split)
[T2] Move money-back guarantee ABOVE pricing
[T3] New creative variations 3x cho FB (refresh fatigue)

📝 CREATIVE BRIEFS (Monday's task)
[C1] FB: 3 variations Pain Hook (different angles)
[C2] TikTok: 2 variations trend ride
[C3] 1 founder video story 60s

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📋 APPROVAL BATCH:
- Approve A1-A3 (scale)? [Y/N]
- Approve K1-K2 (kill)? [Y/N]
- Approve T1-T3 (test)? [Y/N]
- Approve C1-C3 (creative)? [Y/N]
```

**Bước 5: Approve / modify / reject từng batch**

Anh chị có thể:
- `Y` → execute hết
- `Y trừ K2` → execute trừ kill TikTok #3
- `N` → discard, agent ask reason để adjust

**Bước 6: Agent execute via specialist agents**

- Scale/Kill → Ads Agent applies
- Test → Tracking Agent setup A/B
- Creative briefs → Saved cho Monday handoff

**Bước 7: Telegram report + file saved**

```
✅ Weekly Report Sent (Telegram)
📁 Saved: outputs/weekly-reports/2026-W21.md
```

### 💡 Real-world example

```
Anh chị: /agent-weekly-review

🤖 Orchestrator: Sunday 8 PM, em sẵn sàng review tuần 21.
   Business goal tuần này là gì?
   a) Scale (winners đang work, push budget)
   b) Launch (sản phẩm mới)
   c) Maintain (giữ stable, fix friction)
   d) Pivot (đổi angle, đổi audience)

Anh chị: a) Scale — đang có 2 ads winning, muốn scale

🤖 Orchestrator: Em focus weekly report cho SCALE strategy.
   Em pull 7-day data. Anh chị paste:
   1. FB Ads CSV (last 7 days)
   2. TikTok Ads CSV
   3. SePay revenue
   [agent process...]

   📊 SCALE READINESS REPORT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   
   ✅ Green light scale 2 ads
   ⚠️ Caution: Frequency 2.8 → near saturation
   🚫 Don't scale: Audience saturated, refresh creative TRƯỚC scale
   
   Recommendation: Refresh tuần này → scale tuần sau
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip weekly review | Mất tracking, không scale được | Lock-in Sunday 8 PM, treat như sacred time |
| Approve hết without reading | Sai decision, lỗ tiền | Min 30 phút review decisions trước approve |
| Không document changes | Tuần sau không biết đã thay đổi gì | Save report file, reference back |
| Apply decisions without specialist agent | Manual + sai format | Let Orchestrator handoff cho Ads Agent / Tracking Agent |
| Scale 100% trong 1 tuần | Algo shock, performance crash | Max scale 40% per week, step-by-step |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Data sources thiếu (vd: GA4 chưa setup) | Provide gì có — agent adjust analysis với available data |
| Decisions không match goal | Re-prompt với clearer goal: "Focus chỉ profit, ignore growth" |
| Approval batch quá lớn | Ask agent split: "Decision 1 by 1, không batch" |
| Telegram report không gửi được | Check `/agent-notification` setup — bot token valid? |

### 🎓 Pro tips

- **Sunday 8 PM lock-in** — data complete, plan Monday actions, weekly rhythm
- **Save reports vô folder `weekly-reports/`** — quarterly review compares trends
- **Auto-rules pre-approved actions** — `/agent-weekly-review setup` define rules 1 lần, execute weekly
- **Batch approval saves time** — 1 yes/no thay vì 15 micro-decisions
- **Always include "next week forecast"** — anh chị plan ahead, không react

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-fb-ads optimize`** | Daily check giữa tuần — nhỏ hơn weekly |
| **`/agent-ad-creative`** | Generate creative briefs cho tuần tiếp |
| **`/agent-anomaly-check`** | Verify no anomaly trước khi scale 20%+ |
| **`/agent-daily-report`** | Daily report (lite version) trong tuần |
| **`/agent-clarity`** | Deep-dive UX insights khi report flag friction |

### 📐 Workflow integration

```
Weekly Rhythm:
  Mon-Sat: /agent-daily-report (5 phút/ngày)
       ↓
  Sat: Save winning ads vô bank
       ↓
  Sunday 7 PM: Export data từ FB, TikTok, GA4, SePay
       ↓
  Sunday 8 PM: /agent-weekly-review  ← anh chị đang ở đây
       ↓
  Review 90 phút + approve batches
       ↓
  Sunday 10 PM: Telegram report sent
       ↓
  Monday: Execute creative briefs from report
       ↓
  Repeat cycle
```

---

<a id="weekly-review-md"></a>

## 📋 /agent-weekly-review

---
description: Weekly optimization — 7-day analysis, scale/kill decisions, creative briefs for next week
argument-hint: [scope: all / ads / funnel / content]
---
Weekly orchestration: analyze 7-day data, propose decisions, execute with approval.

<args>$ARGUMENTS</args>

## Actions
- `all` — Comprehensive review (default)
- `ads` — Only FB + TikTok ad optimization
- `funnel` — Only landing page / conversion path
- `content` — Only content performance
- `setup` — Configure auto-rules (pre-approved actions)

## Process
1. Activate Orchestrator Agent
2. Use `weekly-optimization` skill
3. Aggregate 7-day data from all sources
4. Identify top 25% / bottom 25% performers
5. Cross-reference Clarity for friction insights
6. Generate decisions (scale / kill / refresh / test)
7. Approval loop for each major decision
8. Execute approved actions via specialist agents
9. Generate creative briefs for next week
10. Send weekly report via Telegram + save file

## Examples
- `/agent-weekly-review` — Full review (Sunday 8 PM ideal)
- `/agent-weekly-review ads` — Just ad optimization
- `/agent-weekly-review setup` — Configure auto-rules

## Auto-schedule
Sunday 8 PM ideal time (data complete, plan Monday actions).

## Tips
- Approval batched (1 yes/no for multiple changes)
- Auto-rules reduce friction (define once, execute weekly)
- Always include next-week forecast
- Save reports for trend analysis
- Use insights to refine offer/agent-funnel/agent-content quarterly

## ✅ Next Step

After weekly review:
1. **`/agent-fb-ads optimize`** — Execute scale plan cho winning ads
2. **`/agent-optimize`** — Apply offer/agent-funnel/agent-content changes cho tuần sau
3. **`/agent-anomaly-check`** — Investigate week-over-week anomalies

→ **Full workflow chain**: `/agent-daily-report` → **`/agent-weekly-review`** → `/agent-fb-ads optimize` → `/agent-optimize` → `/agent-anomaly-check`

---

## 📖 HƯỚNG DẪN CHI TIẾT

### 🎯 Mục đích

`/agent-weekly-review` giúp anh chị **tối ưu chiến dịch FB Ads + funnel + content** mỗi cuối tuần — aggregate 7 ngày data, identify top/bottom performers, ra quyết định scale/kill/refresh/test cho tuần tới.

Orchestrator Agent sẽ:
- **Aggregate 7-day data** từ tất cả sources (Ads, GA4, Clarity, SePay)
- **Rank performers** (top 25% scale, bottom 25% kill)
- **Cross-reference Clarity** tìm friction (heatmap, rage clicks, dead clicks)
- **Generate decisions** với approval loop (scale/kill/refresh/test)
- **Execute approved actions** qua specialist agents (FB Ads, TikTok, Content)
- **Draft creative briefs** cho tuần sau

### ⏱️ Thời gian

**45-60 phút** mỗi tuần (Sunday 8 PM ideal — data complete, plan Monday actions)

### 📋 Khi nào dùng

✅ **Dùng khi:**
- Cuối tuần (CN 8 PM) — chuẩn bị plan tuần sau
- Sau khi chạy ads ≥ 7 ngày (đủ data để decide scale/kill)
- Trước khi launch campaign mới — review tuần cũ trước
- Khi muốn refresh creative batch (mỗi 2 tuần)

❌ **KHÔNG dùng khi:**
- Ads chạy < 5 ngày (chưa đủ data — false signal)
- Có anomaly active đang investigate (fix `/agent-anomaly-check` trước)
- Daily issues (dùng `/agent-daily-report` cho monitoring hàng ngày)

### 🚀 Step-by-step walkthrough

**Bước 1: Chuẩn bị data context (5 phút)**

Đảm bảo:
- GA4 + FB Ads + TikTok Ads + Clarity đã tracking 7 ngày
- SePay webhook hoạt động (revenue data)
- Telegram bot live (để nhận approval prompts)

**Bước 2: Trigger weekly review**

```
/agent-weekly-review all
```

Hoặc scope hẹp:
```
/agent-weekly-review ads      # Chỉ ad optimization
/agent-weekly-review funnel   # Chỉ landing page CR
/agent-weekly-review content  # Chỉ content performance
```

**Bước 3: Agent aggregate + rank (5-10 phút)**

Agent output dạng:
```
📊 WEEKLY REVIEW — Week 21 (16-22/05/2026)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💰 Total Revenue: 58.2M (▲ 18% WoW)
📈 Avg ROAS: 4.5x (target 3x ✅)
🎯 Total Orders: 84 (AOV 692K)

🏆 TOP 25% PERFORMERS:
1. FB Ad "Da-mua-nhieu-khoa-hoc" — ROAS 30x ⭐
2. TikTok Reel #042 — 12K views, 8% CR
3. Landing /v3-headline-pain — 4.8% CR (vs avg 3.2%)

❌ BOTTOM 25%:
1. FB Ad "Generic-benefit-list" — ROAS 0.8x (kill)
2. TikTok Reel #038 — 1.2K views, 0.5% CR (kill)
3. Landing /v1-original — 1.8% CR (replace with /v3)

🎬 Clarity Insights:
- Dead-click rate ▲ 25% trên CTA "Add to cart"
- Rage clicks tăng ở section FAQ (UX issue)
- Scroll depth chỉ 45% (hook đoạn dưới chưa work)
```

**Bước 4: Approval loop — duyệt từng decision**

Agent ask:
```
🤖 Orchestrator: Em đề xuất 4 decisions sau cho tuần 22:

1. SCALE: FB Ad "Da-mua-nhieu-khoa-hoc" budget +50% (5M → 7.5M)
2. KILL: FB Ad "Generic-benefit-list" + TikTok Reel #038
3. REFRESH: Landing /v1 → switch traffic sang /v3
4. TEST: 3 creative concepts mới cho tuần 22

Approve all? [yes/no/edit]
```

→ Reply `yes` để execute hết, hoặc edit từng cái.

**Bước 5: Execute + creative briefs cho tuần sau**

Agent tự:
- Push budget changes qua Meta API (nếu pre-approved auto-rule)
- Generate 3 creative briefs (script + hook + CTA) cho tuần sau
- Save weekly report vào `plans/reports/weekly-week21.md`
- Send Telegram notification

### 💡 Real-world example

**Input:**
```
/agent-weekly-review ads
```

**Output highlight:**
```
🏆 ad winner: "Da-mua-nhieu-khoa-hoc" ROAS 30x

Đề xuất:
- Scale budget từ 5M → 7.5M/day (+50%)
- Duplicate vào 2 ad set với audience mới (LAL 1% + LAL 3%)
- Lưu ý: Tuần trước duplicate FAIL — lần này test slow scale (+20% mỗi 2 ngày)
- CBO recommended thay vì ABO

Approve plan? [yes/edit]
```

### ⚠️ Common mistakes

| Lỗi | Hậu quả | Cách fix |
|-----|---------|----------|
| Skip approval, để auto-execute hết | Mất control, agent có thể kill ad đang ramp-up | Always review từng decision tuần đầu, sau 1 tháng mới enable auto-rules |
| Run weekly khi ads mới chạy 3-4 ngày | Decide kill ad chưa đủ data → bỏ lỡ winner | Đợi đủ 7 ngày + minimum 50 conversions |
| Ignore Clarity insights | Tối ưu ads mà không fix landing → ROAS plateau | Cross-reference Clarity trước khi scale traffic |
| Không refresh creative đều đặn | Ad fatigue → CTR drop sau 14 ngày | Schedule creative refresh mỗi 2 tuần |
| Scale quá mạnh 1 lần (+200% budget) | FB algorithm reset learning phase → ROAS crash | Slow scale: +20-50% mỗi 2-3 ngày |

### 🔧 Troubleshoot

| Vấn đề | Cách fix |
|--------|----------|
| Agent show "Not enough data" | Verify FB Ads Manager có ≥ 50 conversions/ad trong 7 ngày |
| ROAS calculation sai vs FB Ads UI | SePay vs FB attribution model khác — agent dùng SePay (source of truth) |
| Approval loop bị stuck | Reply explicit: `yes 1`, `no 2`, `edit 3` thay vì `yes all` |
| Creative brief quá generic | Re-run với context: `/agent-weekly-review ads --niche IELTS --tone urgency` |
| Auto-rules execute sai action | Disable: `/agent-weekly-review setup --auto-rules off` |

### 🎓 Pro tips

- **Sunday 8 PM golden hour** — Sat/Sun data clean (low ad spend day), plan Monday actions
- **Batch approval** — Review hết 4-5 decisions cùng lúc, đừng 1-by-1 (mất 2x thời gian)
- **Track WoW trend** — Single-week noisy, 3-week trend mới actionable
- **Save creative brief** vào Notion — designer/editor có template ready
- **Pre-approve auto-rules** sau 4 tuần stable — agent tự scale/kill rules đơn giản

### 🔗 Related commands

| Command | Khi nào dùng tiếp |
|---------|-------------------|
| **`/agent-fb-ads optimize`** | Execute scale plan cho winning ads sau weekly review |
| **`/agent-optimize [area]`** | Apply offer/agent-funnel/agent-content changes cho tuần sau |
| **`/agent-content [platform]`** | Generate creative cho 3 briefs đã approve |
| **`/agent-anomaly-check`** | Nếu weekly review show metric WoW drop > 30% |
| **`/agent-daily-report`** | Resume daily monitoring routine cho tuần mới |

### 📐 Workflow integration

```
Weekly Optimization Routine (Sunday 8 PM):
  [7 days of /agent-daily-report aggregated]
       ↓
  /agent-weekly-review all  ← anh chị đang ở đây
       ↓
  [Approve decisions: scale/kill/refresh/test]
       ↓
  /agent-fb-ads optimize  (execute scale)
       ↓
  /agent-content [3 new creative briefs]
       ↓
  [Monday morning — new week starts]
       ↓
  /agent-daily-report  (resume daily ops)
```

