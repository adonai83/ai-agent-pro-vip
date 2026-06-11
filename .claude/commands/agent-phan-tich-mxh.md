---
description: 📊 Phân tích social analytics 4 nền tảng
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
