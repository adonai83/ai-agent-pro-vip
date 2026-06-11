---
description: 🎬 Tạo 6 ad creative variations theo winning pattern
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
